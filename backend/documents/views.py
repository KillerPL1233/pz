from rest_framework import generics
from .models import Document, Category, Favorite
from django.db.models import Value, BooleanField, Exists, OuterRef
from rest_framework.views import APIView
from rest_framework.response import Response
from .serializers import *
from rest_framework.generics import ListAPIView

from rest_framework import status
import difflib
from django.utils.html import escape

class DocumentListAPI(generics.ListAPIView):
    serializer_class = DocumentSerializer
    
    def get_queryset(self):
        qs = Document.objects.select_related('category').all()
        category_slug = self.request.query_params.get('category')
        
        if category_slug:
            qs = qs.filter(category__slug=category_slug)

        user = self.request.user
        if user.is_authenticated:
            qs = qs.annotate(
                is_favorite=Exists(
                    Favorite.objects.filter(user=user, document=OuterRef('pk'))
                )
            )
        else:
            qs = qs.annotate(
                is_favorite=Value(False, output_field=BooleanField())
            )

        return qs.order_by('-is_favorite', '-created_at')
    

class DocumentDetailAPI(generics.RetrieveAPIView):
    queryset = Document.objects.select_related('category').all()
    serializer_class = DocumentDetailSerializer
    lookup_field = 'slug'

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


class DocumentVersionsAPI(APIView):
    """
    GET: /api/documents/<slug>/versions/
    Zwraca listę wersji powiązanych z danym dokumentem (np. po polu 'number' lub tytule).
    Używa DocumentSerializer (zdefiniowanego wyżej) do serializacji.
    """
    def get(self, request, slug):
        try:
            base = Document.objects.get(slug=slug)
        except Document.DoesNotExist:
            return Response({"detail": "Nie znaleziono dokumentu."}, status=status.HTTP_404_NOT_FOUND)

        # jeżeli dokument ma numer (np. numer rozporządzenia) - wybierz po number, w przeciwnym wypadku po tytule
        if base.number:
            versions_qs = Document.objects.filter(number=base.number)
        else:
            versions_qs = Document.objects.filter(title=base.title)

        # posortuj: najpierw po dacie obowiązywania (jeśli są), potem po created_at
        versions = versions_qs.order_by('-effective_date', '-created_at')

        # dołącz informację is_favorite dla zalogowanych użytkowników tak jak w DocumentListAPI
        user = request.user
        if user.is_authenticated:
            versions = versions.annotate(
                is_favorite=Exists(
                    Favorite.objects.filter(user=user, document=OuterRef('pk'))
                )
            )
        else:
            versions = versions.annotate(
                is_favorite=Value(False, output_field=BooleanField())
            )

        serializer = DocumentSerializer(versions, many=True, context={"request": request})
        return Response(serializer.data)


class CompareDocumentsAPI(APIView):
    """
    POST: /api/documents/compare/
    body JSON: { "left_id": int, "right_id": int }
    Response: {
      left: { id, title, version, effective_date, content, ... },
      right: { ... },
      html_diff: "<table>...</table>",  # sanitized jeśli biblioteka bleach dostępna
      unified_diff: "......"           # tekstowy unified diff
    }
    """
    def post(self, request):
        left_id = request.data.get("left_id")
        right_id = request.data.get("right_id")

        if not left_id or not right_id:
            return Response({"detail": "Podaj left_id i right_id."}, status=status.HTTP_400_BAD_REQUEST)

        try:
            left = Document.objects.get(id=left_id)
            right = Document.objects.get(id=right_id)
        except Document.DoesNotExist:
            return Response({"detail": "Nie znaleziono jednej z wersji."}, status=status.HTTP_404_NOT_FOUND)

        # Bezpiecznie podziel na linie (difflib pracuje na listach linii)
        left_lines = (left.content or "").splitlines()
        right_lines = (right.content or "").splitlines()

        # Generuj strukturyzowane dane zmian
        differ = difflib.Differ()
        diff_lines = list(differ.compare(left_lines, right_lines))
        
        changes = []
        left_idx = 1
        right_idx = 1
        
        for line in diff_lines:
            if line.startswith('  '):  # bez zmian (context)
                changes.append({
                    "type": "context",
                    "left_line": left_idx,
                    "right_line": right_idx,
                    "content": line[2:]
                })
                left_idx += 1
                right_idx += 1
            elif line.startswith('- '):  # usuniete
                changes.append({
                    "type": "deleted",
                    "line": left_idx,
                    "content": line[2:]
                })
                left_idx += 1
            elif line.startswith('+ '):  # dodane
                changes.append({
                    "type": "added",
                    "line": right_idx,
                    "content": line[2:]
                })
                right_idx += 1

        # użyj DocumentDetailSerializer żeby zwrócić pełniejsze info (zdefiniowany wyżej)
        left_ser = DocumentDetailSerializer(left, context={"request": request}).data
        right_ser = DocumentDetailSerializer(right, context={"request": request}).data

        payload = {
            "left": left_ser,
            "right": right_ser,
            "changes": changes,
        }

        return Response(payload)
