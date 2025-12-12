from rest_framework import viewsets, status
from rest_framework.response import Response
from .models import DelegationType, TransportRate, Delegation
from .serializers import DelegationTypeSerializer, TransportRateSerializer, DelegationSerializer
from decimal import Decimal, ROUND_HALF_UP

class DelegationTypeViewSet(viewsets.ModelViewSet):
    queryset = DelegationType.objects.filter(active=True)
    serializer_class = DelegationTypeSerializer

class TransportRateViewSet(viewsets.ModelViewSet):
    queryset = TransportRate.objects.filter(active=True)
    serializer_class = TransportRateSerializer

class DelegationViewSet(viewsets.ModelViewSet):
    queryset = Delegation.objects.all().order_by('-created_at')
    serializer_class = DelegationSerializer

    def perform_calculation(self, delegation_type_id, days_count, transport_type_id, distance_km):
        try:
            days_count = int(days_count) if days_count else 0
        except (ValueError, TypeError):
            days_count = 0
        
        try:
            distance_km = Decimal(str(distance_km)) if distance_km else Decimal('0')
        except:
            distance_km = Decimal('0')

        daily_allowance = Decimal('0.00')
        accommodation_allowance = Decimal('0.00')
        
        if delegation_type_id:
            try:
                delegation_type = DelegationType.objects.get(id=delegation_type_id)
                daily_allowance = Decimal(str(delegation_type.daily_allowance))
                accommodation_allowance = Decimal(str(delegation_type.accommodation_allowance))
            except (DelegationType.DoesNotExist, ValueError, TypeError):
                pass

        rate_per_km = Decimal('0.00')
        if transport_type_id:
            try:
                transport_type = TransportRate.objects.get(id=transport_type_id)
                rate_per_km = Decimal(str(transport_type.rate_per_km))
            except (TransportRate.DoesNotExist, ValueError, TypeError):
                pass

        # Wyliczanie diet
        total_daily = (daily_allowance * Decimal(days_count)).quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)
        total_accommodation = (accommodation_allowance * Decimal(days_count)).quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)
        total_allowance = (total_daily + total_accommodation).quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)

        # Wyliczanie transportu
        total_transport = (distance_km * rate_per_km).quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)

        # Suma
        total = (total_allowance + total_transport).quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)

        breakdown = {
            'Dieta dzienna (PLN)': float(total_daily),
            'Dieta noclegowa (PLN)': float(total_accommodation),
            'Suma diet (PLN)': float(total_allowance),
            'Dystans (km)': float(distance_km),
            'Koszt transportu (PLN)': float(total_transport),
            'Stawka za km (PLN)': float(rate_per_km),
        }

        return {
            'total_allowance': total_allowance,
            'total_transport': total_transport,
            'total': total,
            'breakdown': breakdown,
        }

    def create(self, request, *args, **kwargs):
        data = request.data.copy()
        delegation_type_id = data.get('delegation_type')
        days_count = data.get('days_count', 0)
        transport_type_id = data.get('transport_type')
        distance_km = data.get('distance_km', '0')

        calc = self.perform_calculation(delegation_type_id, days_count, transport_type_id, distance_km)

        serializer = self.get_serializer(data={
            'delegation_type': delegation_type_id,
            'days_count': days_count,
            'transport_type': transport_type_id,
            'distance_km': distance_km,
            'notes': data.get('notes', ''),
        })
        serializer.is_valid(raise_exception=True)

        instance = serializer.save(
            total_allowance=calc['total_allowance'],
            total_transport=calc['total_transport'],
            total=calc['total'],
            breakdown=calc['breakdown'],
            user=request.user if request.user.is_authenticated else None,
        )

        headers = self.get_success_headers(serializer.data)
        return Response(self.get_serializer(instance).data, status=status.HTTP_201_CREATED, headers=headers)
