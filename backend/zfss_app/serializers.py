from rest_framework import serializers
from .models import Wniosek

class WniosekSerializer(serializers.ModelSerializer):
    class Meta:
        model = Wniosek
        fields = '__all__'
