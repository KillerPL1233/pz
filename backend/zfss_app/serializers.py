from rest_framework import serializers
from .models import Wniosek

class WniosekSerializer(serializers.ModelSerializer):
    class Meta:
        model = Wniosek
        fields = '__all__'
        read_only_fields = ('data_utworzenia', 'data_decyzji', 'status')