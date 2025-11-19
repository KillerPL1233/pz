from django.db import models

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