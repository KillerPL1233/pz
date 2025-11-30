# notifications/management/commands/generate_board_pdfs.py
from django.core.management.base import BaseCommand

from notifications.models import BoardCommunication
from notifications.board_pdf import generate_board_pdf


class Command(BaseCommand):
    help = "Generuje pliki PDF dla wszystkich komunikatów tablicowych, które jeszcze ich nie mają."

    def handle(self, *args, **options):
        qs = BoardCommunication.objects.all()
        total = qs.count()
        self.stdout.write(f"Znaleziono {total} komunikatów.")

        generated = 0

        for comm in qs:
            if not comm.pdf_file:
                self.stdout.write(f"- Generuję PDF dla ID={comm.id} ({comm.title[:40]}...)")
                generate_board_pdf(comm)
                generated += 1
            else:
                self.stdout.write(f"- Pomijam ID={comm.id}, PDF już istnieje.")

        self.stdout.write(self.style.SUCCESS(f"Gotowe. Wygenerowano {generated} nowych PDF-ów."))
