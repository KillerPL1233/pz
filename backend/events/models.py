from django.db import models


class Event(models.Model):
    CATEGORY_CHOICES = [
        ("egzaminy", "Egzaminy"),
        ("place", "Płace"),
        ("awanse", "Awans"),
    ]

    SOURCE_CHOICES = [
        ("szkolne", "Szkolne"),
        ("ministerialne", "Ministerialne"),
    ]

    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    start = models.DateTimeField()
    end = models.DateTimeField()
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES)
    source = models.CharField(max_length=20, choices=SOURCE_CHOICES)

    def __str__(self) -> str:
        return self.title

class FeedMessage(models.Model):
    title = models.CharField(max_length=500)
    content = models.TextField()
    source = models.CharField(max_length=200)
    url = models.URLField(unique=True)
    published_at = models.DateTimeField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-published_at"]

    def __str__(self) -> str:
        return self.title
