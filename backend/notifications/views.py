from django.contrib.auth import get_user_model
from rest_framework import generics
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny

from .models import NotificationCategory, UserCategoryPreference, UrgentMessage
from .serializers import (
    NotificationCategorySerializer,
    UserCategoryPreferenceSerializer,
    UrgentMessageSerializer,
)


class CategoryListView(generics.ListAPIView):
    """
    Lista kategorii powiadomień.
    GET /api/notifications/categories/
    """
    queryset = NotificationCategory.objects.all().order_by("name")
    serializer_class = NotificationCategorySerializer
    permission_classes = [AllowAny]  # na razie dev / demo


class PreferenceListCreateUpdateView(APIView):
    """
    Preferencje użytkownika dla kategorii.

    GET /api/notifications/preferences/
        → lista preferencji użytkownika

    PUT /api/notifications/preferences/
        body: [
          { "category_id": 1, "enabled": true },
          { "category_id": 2, "enabled": false }
        ]
    """

    permission_classes = [AllowAny]  # na razie dev; później IsAuthenticated

    def get_user(self, request):
        """
        Na razie: bierzemy pierwszego użytkownika z bazy (np. superusera).
        Potem: zastąpimy to request.user, gdy dołożymy normalne logowanie.
        """
        User = get_user_model()
        user = User.objects.first()
        if not user:
            # jakby coś, to dostaniesz czytelny błąd zamiast dziwnego TypeError
            raise RuntimeError("Brak użytkowników w bazie. Utwórz superusera.")
        return user

    def get(self, request):
        user = self.get_user(request)
        prefs = UserCategoryPreference.objects.filter(user=user)
        serializer = UserCategoryPreferenceSerializer(prefs, many=True)
        return Response(serializer.data)

    def put(self, request):
        user = self.get_user(request)
        data = request.data

        if not isinstance(data, list):
            return Response(
                {"detail": "Oczekiwano listy obiektów."},
                status=400,
            )

        # Spodziewamy się listy:
        # [{ "category_id": 1, "enabled": true }, ...]
        for item in data:
            category_id = item.get("category_id")
            enabled = item.get("enabled")

            if category_id is None:
                continue

            try:
                category = NotificationCategory.objects.get(id=category_id)
            except NotificationCategory.DoesNotExist:
                continue  # pomijamy kategorię, której nie ma

            pref, _ = UserCategoryPreference.objects.get_or_create(
                user=user,
                category=category,
            )
            pref.enabled = bool(enabled)
            pref.save()

        # zwracamy aktualny stan
        prefs = UserCategoryPreference.objects.filter(user=user)
        serializer = UserCategoryPreferenceSerializer(prefs, many=True)
        return Response(serializer.data)


class UrgentMessageListView(generics.ListAPIView):
    """
    Lista pilnych komunikatów (urgent=True), max 20 najnowszych.
    GET /api/notifications/urgent-messages/  (przykładowo)
    """
    serializer_class = UrgentMessageSerializer
    permission_classes = [AllowAny]  # dev: brak wymaganego logowania

    def get_queryset(self):
        return UrgentMessage.objects.filter(urgent=True).order_by("-created_at")[:20]
