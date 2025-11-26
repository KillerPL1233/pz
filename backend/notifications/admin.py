from django.contrib import admin
from .models import UrgentMessage, Communication


@admin.register(UrgentMessage)
class UrgentMessageAdmin(admin.ModelAdmin):
    list_display = ("title", "urgent", "created_at")


@admin.register(Communication)
class CommunicationAdmin(admin.ModelAdmin):
    list_display = ("title", "status", "created_at", "created_by")
    list_filter = ("status",)
    search_fields = ("title", "content", "tags")
