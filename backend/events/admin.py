from django.contrib import admin
from .models import Event


@admin.register(Event)
class EventAdmin(admin.ModelAdmin):
    list_display = ("title", "start", "category", "source")
    list_filter = ("category", "source")
    search_fields = ("title", "description")
