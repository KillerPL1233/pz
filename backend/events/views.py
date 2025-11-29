from django.utils.dateparse import parse_date
from rest_framework.generics import ListAPIView

from .models import Event
from .serializers import EventSerializer

from rest_framework import viewsets, permissions
from .models import FeedMessage
from .serializers import FeedMessageSerializer


class EventListView(ListAPIView):
    serializer_class = EventSerializer

    def get_queryset(self):
        qs = Event.objects.all().order_by("start")

        from_param = self.request.query_params.get("from")
        to_param = self.request.query_params.get("to")

        if from_param:
            d = parse_date(from_param)
            if d:
                qs = qs.filter(start__date__gte=d)

        if to_param:
            d = parse_date(to_param)
            if d:
                qs = qs.filter(start__date__lte=d)

        return qs


class FeedMessageViewSet(viewsets.ReadOnlyModelViewSet):
    
    queryset = FeedMessage.objects.all()
    serializer_class = FeedMessageSerializer
    permission_classes = [permissions.AllowAny]  
