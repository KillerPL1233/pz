from django.contrib import admin
from .models import UrgentMessage, Communication

from django.utils import timezone

from .models import BoardCommunication
from .board_pdf import generate_board_pdf


@admin.register(BoardCommunication)
class BoardCommunicationAdmin(admin.ModelAdmin):
    list_display = ("title", "is_pinned", "pinned_at", "pinned_by")
    list_filter = ("is_pinned",)
    search_fields = ("title", "content", "source_url")
    readonly_fields = ("pinned_at", "pinned_by", "created_at", "updated_at", "pdf_file")

    actions = ("pin_notices", "unpin_notices")

@admin.register(UrgentMessage)
class UrgentMessageAdmin(admin.ModelAdmin):
    list_display = ("title", "urgent", "created_at")


@admin.register(Communication)
class CommunicationAdmin(admin.ModelAdmin):
    list_display = ("title", "status", "created_at", "created_by")
    list_filter = ("status",)
    search_fields = ("title", "content", "tags")
    def pin_notices(self, request, queryset):
        count = 0
        for comm in queryset:
            comm.is_pinned = True
            comm.pinned_at = timezone.now()
            comm.pinned_by = request.user
            comm.save(update_fields=["is_pinned", "pinned_at", "pinned_by"])

            if not comm.pdf_file:
                generate_board_pdf(comm)

            count += 1

        self.message_user(request, f"Przypięto {count} komunikat(ów) do tablicy.")

    pin_notices.short_description = "Przypnij do tablicy (wygeneruj PDF, jeśli brak)"

    def unpin_notices(self, request, queryset):
        count = queryset.update(is_pinned=False, pinned_at=None)
        self.message_user(request, f"Odpięto {count} komunikat(ów) z tablicy.")

    unpin_notices.short_description = "Odepnij z tablicy"

