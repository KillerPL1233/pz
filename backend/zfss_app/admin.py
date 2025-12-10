from django.contrib import admin
from .models import Wniosek

@admin.register(Wniosek)
class WniosekAdmin(admin.ModelAdmin):
    list_display = ('id', 'pracownik', 'typ_swiadczenia', 'kwota', 'status', 'data_utworzenia', 'data_decyzji')
    list_filter = ('typ_swiadczenia', 'status', 'data_utworzenia')
    search_fields = ('pracownik',)
