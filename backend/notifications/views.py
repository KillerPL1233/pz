from rest_framework import generics, viewsets, permissions
from .models import UrgentMessage, Communication
from .serializers import UrgentMessageSerializer, CommunicationSerializer

class UrgentMessageListView(generics.ListAPIView):
    serializer_class = UrgentMessageSerializer

    def get_queryset(self):
        return UrgentMessage.objects.filter(urgent=True).order_by('-created_at')[:20]
    
class IsAdminOrReadOnly(permissions.BasePermission):
    def has_permission(self, request, view):
        if request.method in permissions.SAFE_METHODS:
            return True
        return bool(request.user and request.user.is_staff)


class CommunicationViewSet(viewsets.ModelViewSet):
    
    queryset = Communication.objects.all()
    serializer_class = CommunicationSerializer
    permission_classes = [IsAdminOrReadOnly]

    def get_queryset(self):
        qs = super().get_queryset()

        status_param = self.request.query_params.get("status")

        if status_param:
            return qs.filter(status=status_param)

        return qs.filter(status="APPROVED")