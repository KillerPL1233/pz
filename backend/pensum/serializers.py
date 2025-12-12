from rest_framework import serializers
from .models import Teacher, Position, Subject,PensumRule,MergedClass


class TeacherSerializer(serializers.ModelSerializer):
    class Meta:
        model = Teacher
        fields = '__all__'

class PositionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Position
        fields = '__all__'

class SubjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Subject
        fields = '__all__'

class PensumRuleSerializer(serializers.ModelSerializer):
    class Meta:
        model = PensumRule
        fields = "__all__"
class MergedClassSerializer(serializers.ModelSerializer):
    class Meta:
        model = MergedClass
        fields = "__all__"
