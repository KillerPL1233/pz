from rest_framework import generics
from .models import Document, Category
from .serializers import *

class DocumentListAPI(generics.ListAPIView):
    serializer_class = DocumentSerializer
    def get_queryset(self):
        qs = Document.objects.select_related('category').all()
        category_slug = self.request.query_params.get('category')
        if category_slug:
            qs = qs.filter(category__slug=category_slug)
        return qs


class DocumentDetailAPI(generics.RetrieveAPIView):
    queryset = Document.objects.select_related('category').all()
    serializer_class = DocumentDetailSerializer
    lookup_field = 'slug'

class CategoryListAPI(generics.ListAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer