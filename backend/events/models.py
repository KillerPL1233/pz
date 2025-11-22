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
