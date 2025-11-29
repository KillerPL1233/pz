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





class BoardCommunication(models.Model):
    """
    Komunikat do tablicy w pokoju nauczycielskim (niezależny od reszty systemu).
    """

    title = models.CharField(max_length=255)
    content = models.TextField()
    source_url = models.URLField(max_length=500)

    is_pinned = models.BooleanField(default=False)
    pinned_at = models.DateTimeField(null=True, blank=True)

    # Kto przypiął (dyrektor/admin) – przydatne na zaliczeniu, a mało roboty:
    pinned_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="board_communications_pinned",
    )

    # Żebyś mógł zapisać wygenerowany PDF:
    pdf_file = models.FileField(
        upload_to="board_pdfs/",
        null=True,
        blank=True,
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-is_pinned", "-pinned_at", "-created_at"]

    def __str__(self) -> str:
        return self.title
