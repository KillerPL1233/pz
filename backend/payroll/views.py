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

        # allowances_input expected: {allowance_id_or_name: amount_string}
        for k, v in (allowances_input or {}).items():
            try:
                amt = Decimal(str(v))
            except Exception:
                amt = Decimal('0.00')
            allowances_breakdown[str(k)] = str(amt.quantize(Decimal('0.01'), rounding=ROUND_HALF_UP))
            total_allowances += amt

        total_deductions = Decimal('0.00')
        deductions_breakdown = {}
        for k, v in (deductions_input or {}).items():
            try:
                amt = Decimal(str(v))
            except Exception:
                amt = Decimal('0.00')
            deductions_breakdown[str(k)] = str(amt.quantize(Decimal('0.01'), rounding=ROUND_HALF_UP))
            total_deductions += amt

        gross = (base).quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)

        # Example tax: 12% income tax on gross; this is configurable in future
        tax_rate = Decimal('0.12')
        tax = (gross * tax_rate).quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)

        net = (gross - tax).quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)

        taxes = {'income_tax': str(tax), 'tax_rate': str(tax_rate)}
        return {
            'gross': str(gross),
            'net': str(net),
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

        # Uzupełniamy dane, ale zamiast wrzucać je jako input (są read_only),
        # przekażemy je bezpośrednio do serializer.save(...)
        # Przygotowujemy wartości do zapisu
        save_kwargs = {
            'gross': Decimal(str(calc['gross'])),
            'net': Decimal(str(calc['net'])),
            'taxes': calc['taxes'],
            # allowances/deductions już są w calc jako stringy; zamień na dict
            'allowances': calc.get('allowances_breakdown', {}),
            'deductions': calc.get('deductions_breakdown', {}),
        }

        # Tworzymy serializer tylko z danymi które są dozwolone przy walidacji
        # (np. base_salary, notes, user itp.). Nie ma tam gross/net bo są read_only.
        serializer = self.get_serializer(data={
            'base_salary': base_salary,
            'notes': data.get('notes', ''),
            # jeśli chcesz zapisać allowances/deductions jako pola formularza do walidacji,
            # możesz umieścić je tutaj, ale skoro są nadpisywane save_kwargs, nie jest konieczne.
        })
        serializer.is_valid(raise_exception=True)

        # Zapiszemy instancję z dodatkowymi argumentami (gross/net/taxes/allowances/deductions)
        self.perform_create(serializer.save(**save_kwargs))

        headers = self.get_success_headers(serializer.data)
        return Response(serializer.data, status=status.HTTP_201_CREATED, headers=headers)