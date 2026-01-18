from django.views.generic import ListView
from .models import UrgentMessage


class UrgentMessageListView(ListView):
    model = UrgentMessage
    template_name = "notifications/urgent_messages.html"
    context_object_name = "messages"

