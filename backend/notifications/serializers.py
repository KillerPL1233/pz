from rest_framework import serializers
from .models import UrgentMessage

class UrgentMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = UrgentMessage
        fields = ['id', 'title', 'body', 'urgent', 'link', 'created_at']