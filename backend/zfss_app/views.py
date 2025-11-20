from rest_framework import viewsets
from .models import Wniosek
from .serializers import WniosekSerializer

class WniosekViewSet(viewsets.ModelViewSet):
    queryset = Wniosek.objects.all()
    serializer_class = WniosekSerializer