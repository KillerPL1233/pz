import time
import requests
from django.core.management.base import BaseCommand
from institutions.models import Institution

NOMINATIM_URL = "https://nominatim.openstreetmap.org/search"


def geocode(query: str):
    params = {"format": "json", "q": query, "limit": 1}
    headers = {
        "User-Agent": "pz2025edu/1.0 (kontakt: 87176@student.pb.edu.pl)",
        "Accept": "application/json",
        "Accept-Language": "pl",
    }

    # stopniowo wydłużamy czekanie przy problemach
    backoffs = [2, 5, 10, 20, 40]

    for wait_s in backoffs:
        try:
            r = requests.get(
                NOMINATIM_URL,
                params=params,
                headers=headers,
                timeout=30,
            )

            # typowe problemy: blokada/limit/przeciążenie
            if r.status_code in (403, 429, 503):
                time.sleep(wait_s)
                continue

            r.raise_for_status()
            data = r.json()

            if not data:
                return None

            return float(data[0]["lat"]), float(data[0]["lon"])

        except (requests.exceptions.Timeout, requests.exceptions.ConnectionError):
            time.sleep(wait_s)
            continue

        except requests.exceptions.RequestException:
            # inne błędy HTTP
            time.sleep(wait_s)
            continue

    return None


class Command(BaseCommand):
    help = "Geokoduje instytucje i zapisuje latitude/longitude"

    def add_arguments(self, parser):
        parser.add_argument(
            "--force",
            action="store_true",
            help="Geokoduj nawet jeśli ma już lat/lng",
        )
        parser.add_argument(
            "--sleep",
            type=float,
            default=2.0,
            help="Przerwa między requestami (sekundy)",
        )
        parser.add_argument(
            "--city-only",
            action="store_true",
            help="Geokoduj tylko miasto (szybciej i mniej błędów niż pełny adres)",
        )

    def handle(self, *args, **opts):
        force = opts["force"]
        sleep_s = opts["sleep"]
        city_only = opts["city_only"]

        qs = Institution.objects.all().order_by("id")
        total = qs.count()
        done = 0
        skipped = 0

        self.stdout.write(self.style.NOTICE(f"Start. Rekordów: {total}"))

        for inst in qs:
            if not force and inst.latitude is not None and inst.longitude is not None:
                skipped += 1
                continue

            city = (inst.city or "").strip()
            address = (inst.address or "").strip()

            if not city and not address:
                self.stdout.write(self.style.WARNING(f"[{inst.id}] brak adresu/miasta: {inst.name}"))
                continue

            if city_only:
                parts = [city, "Polska"]
            else:
                parts = [address, city, "Polska"]

            query = ", ".join([p for p in parts if p])

            try:
                res = geocode(query)
            except Exception as e:
                self.stdout.write(self.style.ERROR(f"[{inst.id}] błąd geokodowania: {query} => {e}"))
                continue

            if not res:
                self.stdout.write(self.style.WARNING(f"[{inst.id}] nie znaleziono: {query}"))
                time.sleep(sleep_s)
                continue

            inst.latitude, inst.longitude = res
            inst.save(update_fields=["latitude", "longitude"])
            done += 1

            self.stdout.write(
                self.style.SUCCESS(
                    f"[{inst.id}] OK {inst.name} => {inst.latitude},{inst.longitude}"
                )
            )

            time.sleep(sleep_s)

        self.stdout.write(
            self.style.SUCCESS(
                f"Zrobione. Uzupełniono: {done} / {total}. Pominięto (już miało): {skipped}"
            )
        )
