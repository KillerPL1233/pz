from rest_framework import generics, permissions
from .models import Alert
from .serializers import AlertSerializer
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .models import UserNotificationSettings
from django.utils.decorators import method_decorator
from django.views.decorators.csrf import csrf_exempt
from rest_framework.authentication import SessionAuthentication

class CsrfExemptSessionAuthentication(SessionAuthentication):
    def enforce_csrf(self, request):
        return
    
@method_decorator(csrf_exempt, name="dispatch")
class AlertListView(generics.ListAPIView):
    serializer_class = AlertSerializer
    permission_classes = [permissions.IsAuthenticated]
    authentication_classes = [CsrfExemptSessionAuthentication]

    def get_queryset(self):
        settings = UserNotificationSettings.objects.filter(user=self.request.user).first()
        if settings and settings.notifications_muted:
            return Alert.objects.none()

        return Alert.objects.filter(user=self.request.user, is_read=False)

@method_decorator(csrf_exempt, name="dispatch")
class MarkAlertReadView(generics.UpdateAPIView):
    serializer_class = AlertSerializer
    permission_classes = [permissions.IsAuthenticated]
    authentication_classes = [CsrfExemptSessionAuthentication]

    def get_queryset(self):
        return Alert.objects.filter(user=self.request.user)

    def perform_update(self, serializer):
        serializer.save(is_read=True)

        
@method_decorator(csrf_exempt, name="dispatch")  
class ToggleGlobalMuteView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    authentication_classes = [CsrfExemptSessionAuthentication]

    def post(self, request):
        settings, _ = UserNotificationSettings.objects.get_or_create(user=request.user)
        settings.notifications_muted = not settings.notifications_muted
        settings.save(update_fields=["notifications_muted"])

        return Response(
            {"notifications_muted": settings.notifications_muted},
            status=status.HTTP_200_OK
        )
