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
