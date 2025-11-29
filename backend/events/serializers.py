from rest_framework import serializers
from .models import Event
from .models import FeedMessage

class EventSerializer(serializers.ModelSerializer):
    class Meta:
        model = Event
        fields = ["id", "title", "description", "start", "end", "category", "source"]


class FeedMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = FeedMessage
        fields = [
            "id",
            "title",
            "content",
            "source",
            "url",
            "published_at",
            "created_at",
        ]

