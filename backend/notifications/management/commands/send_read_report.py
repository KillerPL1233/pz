from datetime import timedelta
from django.core.management.base import BaseCommand
from django.core.mail import send_mail
from django.utils import timezone
from django.conf import settings

from notifications.models import Communication, CommunicationReadReceipt


class Command(BaseCommand):
    help = "Send email report to director with list of teachers who confirmed reading communications."

    def add_arguments(self, parser):
        parser.add_argument(
            "--period",
            choices=["daily", "weekly"],
            default="daily",
            help="Report period: daily or weekly",
        )
        parser.add_argument(
            "--to",
            default=getattr(settings, "DIRECTOR_REPORT_EMAIL", ""),
            help="Recipient email. If empty uses DIRECTOR_REPORT_EMAIL from settings.",
        )

    def handle(self, *args, **options):
        period = options["period"]
        to_email = (options["to"] or "").strip()

        if not to_email:
            self.stderr.write(self.style.ERROR("Missing recipient email. Use --to or set DIRECTOR_REPORT_EMAIL in settings.py"))
            return

        now = timezone.now()
        since = now - (timedelta(days=1) if period == "daily" else timedelta(days=7))

        communications = Communication.objects.filter(created_at__gte=since).order_by("-created_at")

        lines = []
        lines.append(f"Raport potwierdzeń odczytu ({period})")
        lines.append(f"Zakres: {since:%Y-%m-%d %H:%M} – {now:%Y-%m-%d %H:%M}")
        lines.append("")

        if not communications.exists():
            lines.append("Brak komunikatów w wybranym okresie.")
        else:
            for comm in communications:
                lines.append(f"Komunikat: {comm.title} (ID: {comm.id})")

                receipts = (
                    CommunicationReadReceipt.objects
                    .filter(communication=comm)
                    .select_related("teacher")
                    .order_by("teacher__id")
                )

                if receipts.exists():
                    for r in receipts:
                        lines.append(f"  ✔ {r.teacher} – {r.read_at:%Y-%m-%d %H:%M}")
                else:
                    lines.append("  (brak potwierdzeń)")

                lines.append("")

        subject = f"Raport potwierdzeń odczytu komunikatów ({period})"
        body = "\n".join(lines)

        send_mail(
            subject=subject,
            message=body,
            from_email=getattr(settings, "DEFAULT_FROM_EMAIL", "system@edu.local"),
            recipient_list=[to_email],
            fail_silently=False,
        )

        self.stdout.write(self.style.SUCCESS(f"Report sent to {to_email} ({period})."))
