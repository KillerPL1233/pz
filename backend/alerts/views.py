from rest_framework import generics, permissions
from .models import Alert
from .serializers import AlertSerializer

class AlertListView(generics.ListAPIView):
    serializer_class = AlertSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Alert.objects.filter(user=self.request.user, is_read=False)

class MarkAlertReadView(generics.UpdateAPIView):
    serializer_class = AlertSerializer
    permission_classes = [permissions.IsAuthenticated]
    queryset = Alert.objects.all()

    def perform_update(self, serializer):
        serializer.save(is_read=True)