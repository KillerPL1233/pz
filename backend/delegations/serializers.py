from rest_framework import serializers
from .models import DelegationType, TransportRate, Delegation

class DelegationTypeSerializer(serializers.ModelSerializer):
    class Meta:
        model = DelegationType
        fields = ['id', 'name', 'daily_allowance', 'accommodation_allowance', 'active']

class TransportRateSerializer(serializers.ModelSerializer):
    class Meta:
        model = TransportRate
        fields = ['id', 'name', 'rate_per_km', 'active']

class DelegationSerializer(serializers.ModelSerializer):
    delegation_type = serializers.PrimaryKeyRelatedField(
        queryset=DelegationType.objects.all(),
        required=False,
        allow_null=True
    )
    transport_type = serializers.PrimaryKeyRelatedField(
        queryset=TransportRate.objects.all(),
        required=False,
        allow_null=True
    )
    days_count = serializers.IntegerField(required=False, default=0)
    distance_km = serializers.DecimalField(max_digits=10, decimal_places=2, required=False, default=0)
    notes = serializers.CharField(required=False, allow_blank=True, default='')

    class Meta:
        model = Delegation
        fields = ['id', 'created_at', 'delegation_type', 'days_count', 'transport_type', 'distance_km', 'total_allowance', 'total_transport', 'total', 'breakdown', 'notes']
        read_only_fields = ['id', 'created_at', 'total_allowance', 'total_transport', 'total', 'breakdown']
