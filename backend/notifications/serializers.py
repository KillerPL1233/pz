from rest_framework import serializers
from .models import UrgentMessage, NotificationCategory, UserCategoryPreference

class UrgentMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = UrgentMessage
        fields = ['id', 'title', 'body', 'urgent', 'link', 'created_at']


class NotificationCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = NotificationCategory
        fields = ["id", "key", "name"]


class UserCategoryPreferenceSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserCategoryPreference
        fields = ["id", "user", "category", "enabled"]
