from django.db.models.signals import post_save
from django.dispatch import receiver
from django.contrib.auth import get_user_model

from .models import Document
from alerts.models import Alert

User = get_user_model()

@receiver(post_save, sender=Document)
def create_document_alert(sender, instance, created, **kwargs):
    if not created:
        return

    users = User.objects.all()

    for user in users:
        Alert.objects.create(
            user=user,
            title="Dodano nowy dokument",
            message=f"Dodano dokument: {instance.title}",
            is_read=False
        )