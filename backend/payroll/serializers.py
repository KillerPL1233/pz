from rest_framework import serializers
from .models import AllowanceType, DeductionRule, Payslip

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
