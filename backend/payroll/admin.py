from django.contrib import admin
from .models import AllowanceType, DeductionRule, Payslip

@admin.register(AllowanceType)
class AllowanceTypeAdmin(admin.ModelAdmin):
    list_display = ('name','is_percent','value')

@admin.register(DeductionRule)
class DeductionRuleAdmin(admin.ModelAdmin):
    list_display = ('name','is_percent','value','active')

@admin.register(Payslip)
class PayslipAdmin(admin.ModelAdmin):
    list_display = ('id','user','created_at','gross','net')
    readonly_fields = ('created_at',)
