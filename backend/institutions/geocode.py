import requests
from django.core.cache import cache

NOMINATIM_URL = "https://nominatim.openstreetmap.org/search"

def geocode_city(city: str):
    city = (city or "").strip()
    if not city:
        return None

    key = f"city_geocode_v1:{city.lower()}"
    cached = cache.get(key)
    if cached:
        return cached

    params = {"format": "json", "q": f"{city}, Polska", "limit": 1}
    headers = {
        "User-Agent": "pz2025edu/1.0 (kontakt: 87176@student.pb.edu.pl)",
        "Accept": "application/json",
        "Accept-Language": "pl",
    }
    r = requests.get(NOMINATIM_URL, params=params, headers=headers, timeout=20)
    r.raise_for_status()
    data = r.json()
    if not data:
        return None

    lat, lon = float(data[0]["lat"]), float(data[0]["lon"])
    cache.set(key, (lat, lon), 60 * 60 * 24 * 30)
    return (lat, lon)
