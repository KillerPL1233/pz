from rest_framework import generics
from .models import Document
from .serializers import *

class DocumentListAPI(generics.ListAPIView):
    queryset = Document.objects.all()
    serializer_class = DocumentSerializer


class DocumentDetailAPI(generics.RetrieveAPIView):
    queryset = Document.objects.all()
    serializer_class = DocumentDetailSerializer
    lookup_field = 'slug'
