from django.db import models
from django.conf import settings  # ✅ zamiast get_user_model()


class UrgentMessage(models.Model):
    title = models.CharField(max_length=255)
    body = models.TextField()
    urgent = models.BooleanField(default=False)
    link = models.URLField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        status = "URGENT" if self.urgent else "NORMAL"
        return f"[{status}] {self.title}"


class Communication(models.Model):
    STATUS_CHOICES = [
        ("PENDING", "Pending"),
        ("APPROVED", "Approved"),
        ("REJECTED", "Rejected"),
    ]

    title = models.CharField(max_length=255)
    content = models.TextField()
    tags = models.CharField(
        max_length=255,
        blank=True,
        help_text="Tagi rozdzielone przecinkami, np. egzamin, liceum",
    )
    source_url = models.URLField()
    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="PENDING",
    )
    created_by = models.ForeignKey(       
        settings.AUTH_USER_MODEL,
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="admin_communications",
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return self.title
