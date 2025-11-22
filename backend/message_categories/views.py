from django.shortcuts import render
from rest_framework import generics, permissions
from .models import TeacherMessageCategory, UserMessageCategoryPreference
from .serializers import (
    TeacherMessageCategorySerializer,
    UserMessageCategoryPreferenceSerializer
)

# lista dostępnych kategorii (publiczna)
class TeacherMessageCategoryListView(generics.ListAPIView):
    queryset = TeacherMessageCategory.objects.all().order_by("name")
    serializer_class = TeacherMessageCategorySerializer
    permission_classes = [permissions.AllowAny]


# preferencje aktualnego usera: GET lista, POST dodanie preferencji
class UserMessageCategoryPreferencesView(generics.ListCreateAPIView):
    serializer_class = UserMessageCategoryPreferenceSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return (
            UserMessageCategoryPreference.objects
            .filter(user=self.request.user)
            .select_related("category")
        )

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


# update pojedynczej preferencji (PATCH enabled)
class UserMessageCategoryPreferenceDetailView(generics.UpdateAPIView):
    serializer_class = UserMessageCategoryPreferenceSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return UserMessageCategoryPreference.objects.filter(user=self.request.user)
