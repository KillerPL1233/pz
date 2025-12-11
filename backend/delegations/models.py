from django.db import models
from django.contrib.auth import get_user_model

User = get_user_model()

class DelegationType(models.Model):
    name = models.CharField(max_length=128)
    daily_allowance = models.DecimalField(max_digits=10, decimal_places=2, help_text="Dieta dzienna w PLN")
    accommodation_allowance = models.DecimalField(max_digits=10, decimal_places=2, default=0, help_text="Dieta noclegowa w PLN")
    active = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.name} (dieta: {self.daily_allowance} PLN/dzień)"


class TransportRate(models.Model):
    name = models.CharField(max_length=128)
    rate_per_km = models.DecimalField(max_digits=5, decimal_places=2, help_text="Stawka za km w PLN")
    active = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.name} ({self.rate_per_km} PLN/km)"


class Delegation(models.Model):
    user = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    delegation_type = models.ForeignKey(DelegationType, on_delete=models.SET_NULL, null=True, blank=True)
    days_count = models.IntegerField(default=0, help_text="Liczba dni delegacji")
    
    transport_type = models.ForeignKey(TransportRate, on_delete=models.SET_NULL, null=True, blank=True)
    distance_km = models.DecimalField(max_digits=10, decimal_places=2, default=0, help_text="Dystans w km")

    total_allowance = models.DecimalField(max_digits=14, decimal_places=2)
    total_transport = models.DecimalField(max_digits=14, decimal_places=2)
    total = models.DecimalField(max_digits=14, decimal_places=2)

    breakdown = models.JSONField(default=dict, help_text="Szczegółowy rozkład")
    notes = models.TextField(blank=True)

    def __str__(self):
        return f"Delegacja #{self.id} — {self.user} — {self.created_at.date()}"
