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
from decimal import Decimal, InvalidOperation, ROUND_HALF_UP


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


@api_view(['POST'])
def calculate_zfss(request):
    data = request.data or {}

    typ_swiadczenia = data.get('typ_swiadczenia')
    dochod_raw = data.get('dochod_miesieczny_netto')
    osoby_raw = data.get('liczba_osob')

    if not typ_swiadczenia:
        return Response({"error": "Pole 'typ_swiadczenia' jest wymagane."}, status=status.HTTP_400_BAD_REQUEST)
    if dochod_raw is None or osoby_raw is None:
        return Response({"error": "Pola 'dochod_miesieczny_netto' i 'liczba_osob' są wymagane."},
                        status=status.HTTP_400_BAD_REQUEST)

    try:
        dochod = Decimal(str(dochod_raw))
        if dochod < 0:
            return Response({"error": "Dochód nie może być ujemny."}, status=status.HTTP_400_BAD_REQUEST)
    except (InvalidOperation, ValueError, TypeError):
        return Response({"error": "Nieprawidłowa wartość dochodu."}, status=status.HTTP_400_BAD_REQUEST)

    try:
        osoby = int(osoby_raw)
        if osoby <= 0:
            return Response({"error": "Liczba osób musi być większa od zera."}, status=status.HTTP_400_BAD_REQUEST)
    except (ValueError, TypeError):
        return Response({"error": "Nieprawidłowa liczba osób."}, status=status.HTTP_400_BAD_REQUEST)

    LIMITY = {
        "dofinansowanie_wypoczynku": Decimal("2000.00"),
        "dzialalnosc_sportowo_rekreacyjna": Decimal("1000.00"),
        "dzialalnosc_kulturalno_oswiatowa": Decimal("800.00"),
        "pomoc_rzeczowa_lub_finansowa": Decimal("3500.00"),
    }

    if typ_swiadczenia not in LIMITY:
        return Response({"error": "Nieznany typ świadczenia."}, status=status.HTTP_400_BAD_REQUEST)

    PROGI = [
        {"max": Decimal("2500.00"), "percent": Decimal("0.80"), "label": "Bardzo niski dochód"},
        {"max": Decimal("3500.00"), "percent": Decimal("0.60"), "label": "Niski dochód"},
        {"max": Decimal("5000.00"), "percent": Decimal("0.40"), "label": "Średni dochód"},
        {"max": None, "percent": Decimal("0.20"), "label": "Wysoki dochód"},
    ]

    dochod_na_osobe = (dochod / Decimal(osoby)).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)

    wybrany_prog = PROGI[-1]
    for prog in PROGI:
        if prog["max"] is None:
            wybrany_prog = prog
            break
        if dochod_na_osobe <= prog["max"]:
            wybrany_prog = prog
            break

    limit = LIMITY[typ_swiadczenia]
    procent = wybrany_prog["percent"]
    max_kwota = (limit * procent).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)

    progi_ui = [
        {"label": "Do 2500 zł", "percent": 80},
        {"label": "Do 3500 zł", "percent": 60},
        {"label": "Do 5000 zł", "percent": 40},
        {"label": "Powyżej 5000 zł", "percent": 20},
    ]

    return Response(
        {
            "typ_swiadczenia": typ_swiadczenia,
            "limit": str(limit),
            "dochod_na_osobe": str(dochod_na_osobe),
            "prog_label": wybrany_prog["label"],
            "procent_dofinansowania": int((procent * 100).to_integral_value(rounding=ROUND_HALF_UP)),
            "maksymalna_kwota_dofinansowania": str(max_kwota),
            "progi": progi_ui,
        },
        status=status.HTTP_200_OK
    )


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
