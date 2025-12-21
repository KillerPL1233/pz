from django.conf import settings
from django.db import models


class TeacherMessageCategory(models.Model):
    key = models.SlugField(max_length=50, unique=True)
    name = models.CharField(max_length=100)

    def __str__(self):
        return self.name


class UserMessageCategoryPreference(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    category = models.ForeignKey(TeacherMessageCategory, on_delete=models.CASCADE)
    enabled = models.BooleanField(default=True)

    class Meta:
        unique_together = ("user", "category")

    def __str__(self):
        return f"{self.user} - {self.category} ({'on' if self.enabled else 'off'})"

