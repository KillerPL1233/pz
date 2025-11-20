from django.db import models
from django.conf import settings  # ← TEGO BRAKOWAŁO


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


class NotificationCategory(models.Model):
    """Lista dostępnych kategorii powiadomień."""
    key = models.SlugField(unique=True)  # np. 'prawo', 'finanse'
    name = models.CharField(max_length=100)

    def __str__(self):
        return self.name


class UserCategoryPreference(models.Model):
    """Preferencje użytkownika: które kategorie ma włączone/wyłączone."""
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    category = models.ForeignKey(NotificationCategory, on_delete=models.CASCADE)
    enabled = models.BooleanField(default=True)

    class Meta:
        unique_together = ('user', 'category')

    def __str__(self):
        return f"{self.user} - {self.category.name}: {'ON' if self.enabled else 'OFF'}"
