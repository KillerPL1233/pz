from rest_framework import viewsets, status
from rest_framework.response import Response
from .models import AllowanceType, DeductionRule, Payslip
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
