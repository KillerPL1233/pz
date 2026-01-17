from rest_framework import generics
from .models import Institution
from .serializers import InstitutionSerializer

class ODNListView(generics.ListAPIView):
    """
    Zwraca listę wszystkich instytucji typu ODN.
    """
    serializer_class = InstitutionSerializer

    def get_queryset(self):
        return Institution.objects.filter(type="ODN").order_by("name")

class KOListView(generics.ListAPIView):
    """
    Zwraca listę wszystkich instytucji typu KO (Kuratoria Oświaty).
    """
    serializer_class = InstitutionSerializer

    def get_queryset(self):
        return Institution.objects.filter(type="KO").order_by("name")
