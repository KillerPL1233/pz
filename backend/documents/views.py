# documents/views.py
from difflib import ndiff
import csv
import os
import difflib

from django.conf import settings
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from django.db.models import Value, BooleanField, Exists, OuterRef
from django.http import HttpResponse

from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import cm

from rest_framework import generics, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.generics import ListAPIView

from django.utils.html import escape

from .models import Document, Category, Favorite
from .serializers import (
    DocumentSerializer,
    DocumentDetailSerializer,
    CategorySerializer,
)

# Nazwa, której będziemy używać w PDF
PDF_FONT_NAME = "DejaVuSans"

# Ścieżka: obok views.py → documents/fonts/DejaVuSans.ttf
FONT_PATH = os.path.join(
    os.path.dirname(__file__),
    "fonts",
    "DejaVuSans.ttf",
)

if os.path.exists(FONT_PATH):
    pdfmetrics.registerFont(TTFont(PDF_FONT_NAME, FONT_PATH))
else:
    print(f"[PDF] UWAGA: nie znaleziono czcionki pod {FONT_PATH}")


class DocumentListAPI(generics.ListAPIView):
    serializer_class = DocumentSerializer

    def get_queryset(self):
        qs = Document.objects.select_related("category").all()
        category_slug = self.request.query_params.get("category")

        if category_slug:
            qs = qs.filter(category__slug=category_slug)

        user = self.request.user
        if user.is_authenticated:
            qs = qs.annotate(
                is_favorite=Exists(
                    Favorite.objects.filter(user=user, document=OuterRef("pk"))
                )
            )
        else:
            qs = qs.annotate(
                is_favorite=Value(False, output_field=BooleanField())
            )

        return qs.order_by("-is_favorite", "-created_at")


class DocumentDetailAPI(generics.RetrieveAPIView):
    queryset = Document.objects.select_related("category").all()
    serializer_class = DocumentDetailSerializer
    lookup_field = "slug"


class CategoryListAPI(generics.ListAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer


class ToggleFavoriteAPI(APIView):
    def post(self, request, slug):
        document = Document.objects.get(slug=slug)
        favorite, created = Favorite.objects.get_or_create(
            user=request.user, document=document
        )
        if not created:
            favorite.delete()
            return Response({"favorited": False})
        return Response({"favorited": True})


# --------------------------
# MÓJ KOD – ENDPOINT DO FILTROWANIA
# --------------------------
class FilterDocumentsBySubjectAPI(ListAPIView):
    serializer_class = DocumentSerializer

    def get_queryset(self):
        subject = self.request.query_params.get("subject")
        qs = Document.objects.all()

        if subject:
            qs = qs.filter(category__slug=subject)

        return qs


# === POMOCNICZE FUNKCJE DO PORÓWNANIA I EKSPORTU ===
def build_changes(old_text: str, new_text: str):
    """
    Bardzo prosty diff linia-po-linii.
    Zwraca listę słowników:
    {
        "change_type": "DODANO" / "USUNIĘTO",
        "old": "...",
        "new": "..."
    }
    """
    old_lines = (old_text or "").splitlines()
    new_lines = (new_text or "").splitlines()

    changes = []
    diff = ndiff(old_lines, new_lines)

    for line in diff:
        code = line[:2]  # np. "- ", "+ ", "  "
        text = line[2:]

        if code == "  ":
            # Bez zmian – ignorujemy w zestawieniu
            continue
        elif code == "- ":
            changes.append(
                {
                    "change_type": "USUNIĘTO",
                    "old": text,
                    "new": "",
                }
            )
        elif code == "+ ":
            changes.append(
                {
                    "change_type": "DODANO",
                    "old": "",
                    "new": text,
                }
            )

    return changes


def export_changes_csv(doc_base: Document, doc_old: Document, doc_new: Document, changes):
    """
    Zwraca HttpResponse z plikiem CSV.
    """
    filename = f"zmiany_{doc_base.slug}_{doc_old.version}_vs_{doc_new.version}.csv"

    response = HttpResponse(content_type="text/csv")
    response["Content-Disposition"] = f'attachment; filename="{filename}"'

    writer = csv.writer(response, delimiter=";")
    writer.writerow(
        [
            "Typ zmiany",
            "Tekst w wersji starej",
            "Tekst w wersji nowej",
        ]
    )

    for ch in changes:
        writer.writerow(
            [
                ch["change_type"],
                ch["old"],
                ch["new"],
            ]
        )

    return response


def wrap_text(text: str, max_chars: int = 90):
    """
    Bardzo proste zawijanie tekstu po max_chars znaków
    (nieidealne, ale wystarczające na zaliczenie).
    """
    lines = []
    current = ""
    for word in text.split():
        if len(current) + len(word) + 1 > max_chars:
            lines.append(current)
            current = word
        else:
            if current:
                current += " " + word
            else:
                current = word
    if current:
        lines.append(current)
    return lines


def export_changes_pdf(doc_base: Document, doc_old: Document, doc_new: Document, changes):
    filename = f"zmiany_{doc_base.slug}_{doc_old.version}_vs_{doc_new.version}.pdf"

    response = HttpResponse(content_type="application/pdf")
    response["Content-Disposition"] = f'inline; filename="{filename}"'

    p = canvas.Canvas(response, pagesize=A4)
    width, height = A4

    y = height - 2 * cm

    # Używamy naszej czcionki z ogonkami
    header_font = PDF_FONT_NAME
    normal_font = PDF_FONT_NAME

    # Nagłówek
    p.setFont(header_font, 14)
    p.drawString(2 * cm, y, "Zestawienie zmian w dokumencie")
    y -= 1 * cm

    p.setFont(normal_font, 11)
    p.drawString(2 * cm, y, f"Tytuł: {doc_base.title}")
    y -= 0.6 * cm
    p.drawString(2 * cm, y, f"Numer: {doc_base.number or '-'}")
    y -= 0.6 * cm
    p.drawString(2 * cm, y, f"Wersje: {doc_old.version} → {doc_new.version}")
    y -= 1 * cm

    p.setFont(header_font, 11)
    p.drawString(2 * cm, y, "Zmiany:")
    y -= 0.8 * cm

    p.setFont(normal_font, 9)

    for ch in changes:
        line_header = f"[{ch['change_type']}]"
        for line in wrap_text(
                f"{line_header} STARA: {ch['old']} NOWA: {ch['new']}",
                max_chars=100,
        ):
            if y < 2 * cm:
                p.showPage()
                y = height - 2 * cm
                p.setFont(normal_font, 9)
            p.drawString(2 * cm, y, line)
            y -= 0.4 * cm

        y -= 0.2 * cm

    p.showPage()
    p.save()

    return response


class DocumentCompareExportAPI(APIView):
    """
    GET /api/documents/compare-export/?slug=...&from_version=2.0&to_version=2.1&export_format=pdf|csv

    - slug: bieżący dokument (np. najnowsza wersja)
    - from_version: np. "2.0"
    - to_version: np. "2.1"
    - export_format: "pdf" (domyślnie) lub "csv"

    Uwaga: dla zgodności wstecznej nadal obsługujemy także stare ?format=pdf|csv
    """

    def get(self, request):
        slug = request.query_params.get("slug")
        from_version = request.query_params.get("from_version")
        to_version = request.query_params.get("to_version")

        # Najpierw nowy parametr, potem (opcjonalnie) stary format=...
        export_format = (
                request.query_params.get("export_format")
                or request.query_params.get("format")
                or "pdf"
        ).lower()

        if not slug or not from_version or not to_version:
            return Response(
                {"detail": "Wymagane parametry: slug, from_version, to_version."},
                status=400,
            )

        try:
            # Bierzemy dokument bazowy po slug,
            # żeby poznać jego numer (group key)
            doc_base = Document.objects.get(slug=slug)
        except Document.DoesNotExist:
            return Response(
                {"detail": "Nie znaleziono dokumentu o podanym slug."},
                status=404,
            )

        # Szukamy dwóch wersji po numerze + version
        try:
            doc_old = Document.objects.get(
                number=doc_base.number, version=from_version
            )
            doc_new = Document.objects.get(
                number=doc_base.number, version=to_version
            )
        except Document.DoesNotExist:
            return Response(
                {
                    "detail": "Nie znaleziono jednej z wersji dokumentu (sprawdź numer i wersje)."
                },
                status=404,
            )

        changes = build_changes(doc_old.content or "", doc_new.content or "")

        if export_format == "csv":
            return export_changes_csv(doc_base, doc_old, doc_new, changes)
        elif export_format == "pdf":
            return export_changes_pdf(doc_base, doc_old, doc_new, changes)
        else:
            return Response(
                {"detail": "Nieobsługiwany format. Użyj 'pdf' lub 'csv'."},
                status=400,
            )


class DocumentVersionsAPI(APIView):
    """
    GET: /api/documents/<slug>/versions/
    Zwraca listę wersji powiązanych z danym dokumentem (np. po polu 'number'
    lub tytule). Używa DocumentSerializer do serializacji.
    """

    def get(self, request, slug):
        try:
            base = Document.objects.get(slug=slug)
        except Document.DoesNotExist:
            return Response(
                {"detail": "Nie znaleziono dokumentu."},
                status=status.HTTP_404_NOT_FOUND,
            )

        # jeżeli dokument ma numer (np. numer rozporządzenia) - wybierz po number,
        # w przeciwnym wypadku po tytule
        if base.number:
            versions_qs = Document.objects.filter(number=base.number)
        else:
            versions_qs = Document.objects.filter(title=base.title)

        # posortuj: najpierw po dacie obowiązywania (jeśli są), potem po created_at
        versions = versions_qs.order_by("-effective_date", "-created_at")

        # dołącz informację is_favorite dla zalogowanych użytkowników
        user = request.user
        if user.is_authenticated:
            versions = versions.annotate(
                is_favorite=Exists(
                    Favorite.objects.filter(user=user, document=OuterRef("pk"))
                )
            )
        else:
            versions = versions.annotate(
                is_favorite=Value(False, output_field=BooleanField())
            )

        serializer = DocumentSerializer(
            versions, many=True, context={"request": request}
        )
        return Response(serializer.data)


class CompareDocumentsAPI(APIView):
    """
    POST: /api/documents/compare/
    body JSON: { "left_id": int, "right_id": int }
    Response: {
      left: { id, title, version, effective_date, content, ... },
      right: { ... },
      changes: [...]
    }
    """

    def post(self, request):
        left_id = request.data.get("left_id")
        right_id = request.data.get("right_id")

        if not left_id or not right_id:
            return Response(
                {"detail": "Podaj left_id i right_id."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            left = Document.objects.get(id=left_id)
            right = Document.objects.get(id=right_id)
        except Document.DoesNotExist:
            return Response(
                {"detail": "Nie znaleziono jednej z wersji."},
                status=status.HTTP_404_NOT_FOUND,
            )

        # Bezpiecznie podziel na linie (difflib pracuje na listach linii)
        left_lines = (left.content or "").splitlines()
        right_lines = (right.content or "").splitlines()

        differ = difflib.Differ()
        diff_lines = list(differ.compare(left_lines, right_lines))

        changes = []
        left_idx = 1
        right_idx = 1

        for line in diff_lines:
            if line.startswith("  "):  # bez zmian (context)
                changes.append(
                    {
                        "type": "context",
                        "left_line": left_idx,
                        "right_line": right_idx,
                        "content": line[2:],
                    }
                )
                left_idx += 1
                right_idx += 1
            elif line.startswith("- "):  # usunięte
                changes.append(
                    {
                        "type": "deleted",
                        "line": left_idx,
                        "content": line[2:],
                    }
                )
                left_idx += 1
            elif line.startswith("+ "):  # dodane
                changes.append(
                    {
                        "type": "added",
                        "line": right_idx,
                        "content": line[2:],
                    }
                )
                right_idx += 1

        left_ser = DocumentDetailSerializer(
            left, context={"request": request}
        ).data
        right_ser = DocumentDetailSerializer(
            right, context={"request": request}
        ).data

        payload = {
            "left": left_ser,
            "right": right_ser,
            "changes": changes,
        }

        return Response(payload)