from django.db import models
from django.conf import settings
from message_categories.models import TeacherMessageCategory


class UrgentMessage(models.Model):
    title = models.CharField(max_length=255)
    body = models.TextField()
    urgent = models.BooleanField(default=False)
    link = models.URLField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        status = "URGENT" if self.urgent else "NORMAL"
        return f"[{status}] {self.title}"


class Communication(models.Model):
    STATUS_CHOICES = [
        ("PENDING", "Pending"),
        ("APPROVED", "Approved"),
        ("REJECTED", "Rejected"),
    ]

    SENDER_CHOICES = [
        ("MEIN", "MEiN"),
        ("KO", "Kuratorium Oświaty"),
        ("SCHOOL", "Szkoła"),
    ]

    title = models.CharField(max_length=255)
    content = models.TextField()
    sender_type = models.CharField(max_length=10, choices=SENDER_CHOICES, default="SCHOOL")
    category = models.ForeignKey(TeacherMessageCategory, on_delete=models.SET_NULL, null=True, blank=True)
    tags = models.CharField(max_length=255, blank=True)
    source_url = models.URLField(blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="PENDING")
    is_muted = models.BooleanField(default=False)
    requires_confirmation = models.BooleanField(default=False)
    confirmed_at = models.DateTimeField(null=True, blank=True)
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

    def __str__(self):
        return self.title


class CommunicationReadReceipt(models.Model):
    communication = models.ForeignKey(
        Communication,
        on_delete=models.CASCADE,
        related_name="read_receipts",
    )
    teacher = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="communication_read_receipts",
    )
    read_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ("communication", "teacher")
        ordering = ["-read_at"]

    def __str__(self):
        return f"{self.teacher} -> {self.communication} @ {self.read_at}"

