from rest_framework import viewsets
from rest_framework.decorators import api_view
from .models import Wniosek
from django.http import HttpResponse
from .serializers import WniosekSerializer
import csv

class WniosekViewSet(viewsets.ModelViewSet):
    queryset = Wniosek.objects.all()
    serializer_class = WniosekSerializer

@api_view(['GET'])
def export_wnioski_csv(request):
    # przygotowanie odpowiedzi jako plik CSV
    response = HttpResponse(content_type='text/csv')
    response['Content-Disposition'] = 'attachment; filename="wnioski.csv"'

    writer = csv.writer(response)
    writer.writerow(['ID', 'Pracownik', 'Typ świadczenia', 'Kwota', 'Data decyzji', 'Status'])

    for w in Wniosek.objects.all():
        writer.writerow([
            w.id,
            w.pracownik,
            w.typ_swiadczenia,
            w.kwota,
            w.data_decyzji,
            w.status
        ])

    return response