from django.conf import settings
from django.db.models import Sum
from rest_framework import viewsets, status
from rest_framework.decorators import api_view, action
from rest_framework.response import Response
from .models import Wniosek
from django.http import HttpResponse
from .serializers import WniosekSerializer
import csv
from datetime import date
from decimal import Decimal, InvalidOperation

class WniosekViewSet(viewsets.ModelViewSet):
    queryset = Wniosek.objects.all().order_by('-data_utworzenia')
    serializer_class = WniosekSerializer

    @action(detail=True, methods=['patch'], url_path='akceptuj')
    def akceptuj(self, request, pk=None):
        wniosek = self.get_object()
        if wniosek.status == 'zaakceptowany':
            return Response({"detail": "Wniosek już zaakceptowany."}, status=status.HTTP_400_BAD_REQUEST)
        wniosek.status = 'zaakceptowany'
        wniosek.data_decyzji = date.today()
        wniosek.save()
        return Response(self.get_serializer(wniosek).data)

    @action(detail=True, methods=['patch'], url_path='odrzuc')
    def odrzuc(self, request, pk=None):
        wniosek = self.get_object()
        if wniosek.status == 'odrzucony':
            return Response({"detail": "Wniosek już odrzucony."}, status=status.HTTP_400_BAD_REQUEST)
        wniosek.status = 'odrzucony'
        wniosek.data_decyzji = date.today()
        wniosek.save()
        return Response(self.get_serializer(wniosek).data)


@api_view(['POST'])
def zloz_wniosek(request):
    data = request.data

    pracownik = data.get('pracownik')
    typ_swiadczenia = data.get('typ_swiadczenia')
    kwota_raw = data.get('kwota')


    if not all([pracownik, typ_swiadczenia, kwota_raw]):
        return Response({"error": "Wszystkie pola są wymagane."}, status=status.HTTP_400_BAD_REQUEST)


    try:
        kwota = Decimal(str(kwota_raw))   
        if kwota <= 0:
            return Response({"error": "Kwota musi być większa od zera."}, status=status.HTTP_400_BAD_REQUEST)
    except (InvalidOperation, ValueError, TypeError):
        return Response({"error": "Nieprawidłowa kwota."}, status=status.HTTP_400_BAD_REQUEST)


    limit = Decimal(str(getattr(settings, 'ZFSS_LIMIT_WYPOCZ', '1000.0')))


    aktualny_rok = date.today().year
    suma_zuzyta = Wniosek.objects.filter(
        pracownik=pracownik,
        typ_swiadczenia=typ_swiadczenia,
        data_utworzenia__year=aktualny_rok,
        status__in=['zaakceptowany', 'oczekuje']
    ).aggregate(total=Sum('kwota'))['total'] or Decimal('0.0')

    if suma_zuzyta + kwota > limit:
        return Response({
            "error": f"Przekroczono roczny limit {limit} zł. "
                    f"Wykorzystano już: {suma_zuzyta} zł."
        }, status=status.HTTP_400_BAD_REQUEST)


    wniosek = Wniosek.objects.create(
        pracownik=pracownik,
        typ_swiadczenia=typ_swiadczenia,
        kwota=kwota,
        status='oczekuje'  
    )

    return Response({
        "detail": "Wniosek został złożony i oczekuje na akceptację.",
        "wniosek": WniosekSerializer(wniosek).data
    }, status=status.HTTP_201_CREATED)


@api_view(['GET'])
def export_wnioski_csv(request):

    response = HttpResponse(content_type='text/csv')
    response['Content-Disposition'] = 'attachment; filename="wnioski.csv"'

    writer = csv.writer(response)
    writer.writerow(['ID', 'Pracownik', 'Typ świadczenia', 'Kwota', 'Data utworzenia', 'Data decyzji', 'Status'])

    for w in Wniosek.objects.all():
        writer.writerow([
            w.id,
            w.pracownik,
            w.typ_swiadczenia,
            w.kwota,
            w.data_utworzenia,
            w.data_decyzji,
            w.status
        ])
    return response

# Eksport listy wypłat ZFŚS – tylko zaakceptowane wnioski
# Format przeznaczony do importu do systemu płacowego
@api_view(['GET'])
def export_zfss_csv(request):

    response = HttpResponse(content_type='text/csv')
    response['Content-Disposition'] = 'attachment; filename="zfss_wyplaty.csv"'

    writer = csv.writer(response)
    writer.writerow([
        'Pracownik',
        'Typ świadczenia',
        'Kwota',
        'Data decyzji'
    ])

    wnioski = Wniosek.objects.filter(status='zaakceptowany')

    for wniosek in wnioski:
        writer.writerow([
            wniosek.pracownik,
            wniosek.typ_swiadczenia,
            wniosek.kwota,
            wniosek.data_decyzji
        ])

    return response