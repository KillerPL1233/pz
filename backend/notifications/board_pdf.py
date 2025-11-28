# notifications/board_pdf.py
from pathlib import Path

from django.conf import settings
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas

from .models import BoardCommunication


def generate_board_pdf(instance: BoardCommunication) -> None:
    """
    Generuje prosty PDF z tytułem, treścią i linkiem źródłowym
    dla danego komunikatu tablicowego.
    """
    media_root = Path(settings.MEDIA_ROOT)
    pdf_dir = media_root / "board_pdfs"
    pdf_dir.mkdir(parents=True, exist_ok=True)

    filename = f"board_notice_{instance.id}.pdf"
    pdf_path = pdf_dir / filename

    c = canvas.Canvas(str(pdf_path), pagesize=A4)
    width, height = A4

    y = height - 50

    # Tytuł
    c.setFont("Helvetica-Bold", 16)
    c.drawString(50, y, instance.title[:100])
    y -= 40

    # Treść – bardzo prymitywne łamanie linii
    c.setFont("Helvetica", 11)
    text_obj = c.beginText(50, y)
    text_obj.setLeading(14)

    def wrap(text: str, max_len: int = 90):
        line = ""
        for word in text.split():
            if len(line) + len(word) + 1 > max_len:
                yield line
                line = word
            else:
                line = (line + " " + word).strip()
        if line:
            yield line

    for line in wrap(instance.content):
        text_obj.textLine(line)

    c.drawText(text_obj)

    # Stopka z linkiem źródłowym
    c.setFont("Helvetica-Oblique", 10)
    c.drawString(50, 40, f"Źródło: {instance.source_url}")

    c.showPage()
    c.save()

    # Zapisz ścieżkę względną w polu FileField
    instance.pdf_file.name = f"board_pdfs/{filename}"
    instance.save(update_fields=["pdf_file"])
