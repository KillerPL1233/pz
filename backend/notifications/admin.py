from django.contrib import admin
from .models import UrgentMessage, Communication, CommunicationReadReceipt


@admin.register(UrgentMessage)
class UrgentMessageAdmin(admin.ModelAdmin):
    list_display = ("title", "urgent", "created_at")
    list_filter = ("urgent",)
    search_fields = ("title", "body")


@admin.register(Communication)
class CommunicationAdmin(admin.ModelAdmin):
    list_display = ("title", "sender_type", "status", "is_muted", "requires_confirmation", "created_at")
    list_filter = ("sender_type", "status", "is_muted", "requires_confirmation")
    search_fields = ("title", "content", "tags")


@admin.register(CommunicationReadReceipt)
class CommunicationReadReceiptAdmin(admin.ModelAdmin):
    list_display = ("communication", "teacher", "read_at")
    list_filter = ("read_at",)
    search_fields = ("communication__title",)

