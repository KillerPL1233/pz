from django.contrib import admin
from .models import DelegationType, TransportRate, Delegation

@admin.register(DelegationType)
class DelegationTypeAdmin(admin.ModelAdmin):
    list_display = ('name', 'daily_allowance', 'accommodation_allowance', 'active')
    list_filter = ('active',)
    search_fields = ('name',)

@admin.register(TransportRate)
class TransportRateAdmin(admin.ModelAdmin):
    list_display = ('name', 'rate_per_km', 'active')
    list_filter = ('active',)
    search_fields = ('name',)

@admin.register(Delegation)
class DelegationAdmin(admin.ModelAdmin):
    list_display = ('id', 'user', 'created_at', 'days_count', 'total')
    list_filter = ('created_at', 'delegation_type')
    search_fields = ('user__username', 'user__email')
    readonly_fields = ('created_at', 'total', 'total_allowance', 'total_transport', 'breakdown')
