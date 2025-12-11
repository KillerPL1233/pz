from rest_framework import generics
from .models import Document, Category, Favorite
from django.db.models import Value, BooleanField, Exists, OuterRef
from rest_framework.views import APIView
from rest_framework.response import Response
from .serializers import *
from rest_framework.generics import ListAPIView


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
