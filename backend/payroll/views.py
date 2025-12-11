from rest_framework import viewsets, status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import AllowanceType, DeductionRule, Payslip, OvertimeRate
from .serializers import AllowanceTypeSerializer, DeductionRuleSerializer, PayslipSerializer
from decimal import Decimal, ROUND_HALF_UP

class AllowanceTypeViewSet(viewsets.ModelViewSet):
    queryset = AllowanceType.objects.all()
    serializer_class = AllowanceTypeSerializer


class DeductionRuleViewSet(viewsets.ModelViewSet):
    queryset = DeductionRule.objects.all()
    serializer_class = DeductionRuleSerializer


class PayslipViewSet(viewsets.ModelViewSet):
    queryset = Payslip.objects.all().order_by('-created_at')
    serializer_class = PayslipSerializer

    def perform_calculation(self, base_salary, allowances_input, deductions_input):
        base = Decimal(str(base_salary))
        total_allowances = Decimal('0.00')
        allowances_breakdown = {}

        for k, v in (allowances_input or {}).items():
            try:
                amt = Decimal(str(v))
            except Exception:
                amt = Decimal('0.00')
            allowances_breakdown[str(k)] = float(amt.quantize(Decimal('0.01'), rounding=ROUND_HALF_UP))
            total_allowances += amt

        total_deductions = Decimal('0.00')
        deductions_breakdown = {}
        for k, v in (deductions_input or {}).items():
            try:
                amt = Decimal(str(v))
            except Exception:
                amt = Decimal('0.00')
            deductions_breakdown[str(k)] = float(amt.quantize(Decimal('0.01'), rounding=ROUND_HALF_UP))
            total_deductions += amt

        gross = (base).quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)

        tax_rate = Decimal('0.12')
        tax = (gross * tax_rate).quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)

        net = (gross - tax).quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)

        taxes = {'income_tax': float(tax), 'tax_rate': float(tax_rate)}
        return {
            'gross': gross,
            'net': net,
            'allowances_breakdown': allowances_breakdown,
            'deductions_breakdown': deductions_breakdown,
            'taxes': taxes,
        }

    def create(self, request, *args, **kwargs):
        data = request.data.copy()
        base_salary = data.get('base_salary', '0')
        allowances = data.get('allowances', {}) or {}
        deductions = data.get('deductions', {}) or {}

        calc = self.perform_calculation(base_salary, allowances, deductions)

        save_kwargs = {
            'gross': calc['gross'],
            'net': calc['net'],
            'taxes': calc['taxes'],
            'allowances': calc['allowances_breakdown'],
            'deductions': calc['deductions_breakdown'],
            'user': request.user if request.user.is_authenticated else None,
        }

        serializer = self.get_serializer(data={
            'base_salary': base_salary,
            'notes': data.get('notes', ''),
        })
        serializer.is_valid(raise_exception=True)

        instance = serializer.save(**save_kwargs)

        headers = self.get_success_headers(serializer.data)
        return Response(self.get_serializer(instance).data, status=status.HTTP_201_CREATED, headers=headers)


# --- Overtime viewsets added by assistant ---

from rest_framework.decorators import action
from rest_framework import permissions
from .models import OvertimeRate, OvertimeRequest
from .serializers import OvertimeRateSerializer, OvertimeRequestSerializer

class OvertimeRateViewSet(viewsets.ModelViewSet):
    queryset = OvertimeRate.objects.all()
    serializer_class = OvertimeRateSerializer

class OvertimeRequestViewSet(viewsets.ModelViewSet):
    queryset = OvertimeRequest.objects.all()
    serializer_class = OvertimeRequestSerializer

    def get_queryset(self):
        user = self.request.user
        if user.is_staff:
            return OvertimeRequest.objects.all().order_by('-created_at')
        return OvertimeRequest.objects.filter(user=user).order_by('-created_at')

    def perform_create(self, serializer):
        hours = serializer.validated_data.get('hours') or 0
        rate_field = serializer.validated_data.get('rate_type')

        gross = Decimal('0.00')

        if rate_field is not None:
            try:
                if hasattr(rate_field, 'multiplier'):
                    rate = rate_field
                else:
                    from .models import OvertimeRate
                    rate = get_object_or_404(OvertimeRate, pk=rate_field)

                multiplier = Decimal(str(getattr(rate, 'multiplier', 1)))
                base_amount = Decimal(str(getattr(rate, 'base_amount', 0)))
                gross = Decimal(str(hours)) * multiplier * base_amount
            except Exception as exc:
                import logging
                logging.exception("Błąd przy liczeniu gross_amount dla OvertimeRequest: %s", exc)
                gross = Decimal('0.00')

        instance = serializer.save(user=self.request.user, gross_amount=gross)

        return instance

    @action(detail=True, methods=['post'], permission_classes=[permissions.IsAuthenticated])
    def approve(self, request, pk=None):
        obj = self.get_object()
        if not request.user.is_staff:
            return Response({'detail':'No permission'}, status=403)
        # optional: base_hourly can be provided in request.data to compute amounts
        base_hourly = request.data.get('base_hourly', None)
        obj.approve(request.user, base_hourly=base_hourly)
        return Response(self.get_serializer(obj).data)

@api_view(['POST'])
def calculate_overtime_value(request):
    """
    Oblicza wartość nadgodzin na podstawie:
    - rate_id (stawka)
    - hours (liczba godzin)
    """
    try:
        rate_id = request.data.get('rate_id')
        hours = request.data.get('hours')

        if rate_id is None or hours is None:
            return Response({"error": "Brak wymaganych danych"}, status=400)

        rate = OvertimeRate.objects.get(id=rate_id)

        # Wyliczenie wartości
        value = float(hours) * float(rate.multiplier) * float(rate.base_amount)

        return Response({"value": round(value, 2)})
    
    except OvertimeRate.DoesNotExist:
        return Response({"error": "Stawka nie istnieje"}, status=status.HTTP_404_NOT_FOUND)
    except Exception as e:
        return Response({"error": str(e)}, status=500)
