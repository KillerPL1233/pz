from rest_framework import generics
from .models import UrgentMessage
from .serializers import UrgentMessageSerializer

class UrgentMessageListView(generics.ListAPIView):
    serializer_class = UrgentMessageSerializer

    def get_queryset(self):
        return UrgentMessage.objects.filter(urgent=True).order_by('-created_at')[:20]