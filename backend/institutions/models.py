from django.db import models


class Institution(models.Model):
    TYPE_CHOICES = [
        ("ODN", "Ośrodek Doskonalenia Nauczycieli"),
        ("KO", "Kuratorium Oświaty"),
    ]

    name = models.CharField(max_length=255)
    city = models.CharField(max_length=120, blank=True)
    type = models.CharField(max_length=10, choices=TYPE_CHOICES, default="ODN")

    address = models.CharField(max_length=255, blank=True)
    phone = models.CharField(max_length=60, blank=True)
    email = models.EmailField(blank=True)
    website = models.URLField(blank=True)

    def __str__(self):
        return self.name

