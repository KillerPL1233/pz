from rest_framework import serializers
from .models import TeacherMessageCategory, UserMessageCategoryPreference

class TeacherMessageCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = TeacherMessageCategory
        fields = ["id", "key", "name"]


class UserMessageCategoryPreferenceSerializer(serializers.ModelSerializer):
    category = TeacherMessageCategorySerializer(read_only=True)
    category_id = serializers.PrimaryKeyRelatedField(
        queryset=TeacherMessageCategory.objects.all(),
        source="category",
        write_only=True
    )

    class Meta:
        model = UserMessageCategoryPreference
        fields = ["id", "category", "category_id", "enabled"]
