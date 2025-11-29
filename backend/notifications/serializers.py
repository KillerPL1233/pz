from rest_framework import serializers
from .models import UrgentMessage, Communication


class UrgentMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = UrgentMessage
        fields = ['id', 'title', 'body', 'urgent', 'link', 'created_at']

class CommunicationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Communication
        fields = [
            "id",
            "title",
            "content",
            "tags",
            "source_url",
            "status",
            "created_at",
        ]
        # status i created_at nie są edytowane przez użytkownika
        read_only_fields = ["status", "created_at"]

    # Walidacja wymaganego pola linku źródłowego
    def validate_source_url(self, value):
        if not value:
            raise serializers.ValidationError("Link źródłowy jest wymagany.")
        return value

    # Przypisywanie autora (admina)
    def create(self, validated_data):
        request = self.context.get("request")
        if request and request.user.is_authenticated:
            validated_data["created_by"] = request.user
        return super().create(validated_data)