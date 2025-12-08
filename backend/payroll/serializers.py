from rest_framework import serializers
from .models import AllowanceType, DeductionRule, Payslip, OvertimeRate, OvertimeRequest

class AllowanceTypeSerializer(serializers.ModelSerializer):
    class Meta:
        model = AllowanceType
        fields = '__all__'

class DeductionRuleSerializer(serializers.ModelSerializer):
    class Meta:
        model = DeductionRule
        fields = '__all__'

class PayslipSerializer(serializers.ModelSerializer):
    class Meta:
        model = Payslip
        fields = '__all__'
        read_only_fields = ('gross', 'net', 'taxes', 'created_at')


# --- Overtime serializers added by assistant ---

class OvertimeRateSerializer(serializers.ModelSerializer):
    class Meta:
        model = OvertimeRate
        fields = '__all__'

class OvertimeRequestSerializer(serializers.ModelSerializer):
    class Meta:
        model = OvertimeRequest
        fields = '__all__'
        read_only_fields = ('gross_amount','net_amount','approved_at','approved_by','created_at','updated_at')
