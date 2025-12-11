from django.db import models
from django.contrib.auth import get_user_model

User = get_user_model()

class AllowanceType(models.Model):
    name = models.CharField(max_length=128)
    is_percent = models.BooleanField(default=False)
    value = models.DecimalField(max_digits=10, decimal_places=2)

    def __str__(self):
        return f"{self.name} ({'%' if self.is_percent else 'PLN'} {self.value})"


class DeductionRule(models.Model):
    name = models.CharField(max_length=128)
    is_percent = models.BooleanField(default=False)
    value = models.DecimalField(max_digits=10, decimal_places=2)
    active = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.name} ({'%' if self.is_percent else 'PLN'} {self.value})"


class Payslip(models.Model):
    user = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    base_salary = models.DecimalField(max_digits=12, decimal_places=2)
    allowances = models.JSONField(default=dict)  # {allowance_type_id: amount}
    deductions = models.JSONField(default=dict)  # {deduction_rule_id: amount}
    gross = models.DecimalField(max_digits=14, decimal_places=2)
    net = models.DecimalField(max_digits=14, decimal_places=2)
    taxes = models.JSONField(default=dict)

    notes = models.TextField(blank=True)

    def __str__(self):
        return f"Payslip #{self.id} — {self.user} — {self.created_at.date()}"


# --- Overtime models added by assistant ---

from django.conf import settings
from django.utils import timezone
from decimal import Decimal, ROUND_HALF_UP

class OvertimeRate(models.Model):
    name = models.CharField(max_length=128)
    multiplier = models.DecimalField(max_digits=6, decimal_places=2, default=1.0)
    base_amount = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)

    def __str__(self):
        return self.name

class OvertimeRequest(models.Model):
    STATUS_CHOICES = (('draft','Draft'),('pending','Pending'),('approved','Approved'),('rejected','Rejected'),)
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='overtime_requests')
    hours = models.DecimalField(max_digits=6, decimal_places=2)
    rate_type = models.ForeignKey(OvertimeRate, on_delete=models.SET_NULL, null=True, blank=True)
    gross_amount = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True)
    net_amount = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True)
    status = models.CharField(max_length=16, choices=STATUS_CHOICES, default='draft')
    approved_by = models.ForeignKey(settings.AUTH_USER_MODEL, null=True, blank=True, on_delete=models.SET_NULL, related_name='approved_overtimes')
    approved_at = models.DateTimeField(null=True, blank=True)
    notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def calculate_amounts(self, base_hourly=None):
        multiplier = Decimal(str(self.rate_type.multiplier)) if self.rate_type and self.rate_type.multiplier is not None else Decimal('1')
        if self.rate_type and self.rate_type.base_amount:
            hourly = Decimal(str(self.rate_type.base_amount)) * multiplier
        elif base_hourly is not None:
            hourly = Decimal(str(base_hourly)) * multiplier
        else:
            hourly = Decimal('0')

        gross = (Decimal(self.hours) * hourly).quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)
        net = gross  
        return {'gross': gross, 'net': net}

    
    def save(self, *args, **kwargs):
        try:
            if not self.gross_amount:
                amounts = self.calculate_amounts()
                self.gross_amount = amounts.get('gross', Decimal('0.00'))
                self.net_amount = amounts.get('net', Decimal('0.00'))
        except Exception:
            import logging
            logging.exception("Nie udało się automatycznie policzyć gross_amount w save()")
        super().save(*args, **kwargs)

    def approve(self, approver, base_hourly=None):
        amounts = self.calculate_amounts(base_hourly=base_hourly)
        self.gross_amount = amounts['gross']
        self.net_amount = amounts['net']
        self.status = 'approved'
        self.approved_by = approver
        self.approved_at = timezone.now()
        self.save()
