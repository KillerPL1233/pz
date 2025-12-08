# documents/admin.py
from django.contrib import admin
from django.utils.html import format_html

from .models import Document, Category


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ("name", "slug")
    search_fields = ("name",)
    prepopulated_fields = {"slug": ("name",)}


@admin.register(Document)
class DocumentAdmin(admin.ModelAdmin):
    list_display = ("title", "category", "created_at", "file_link")
    list_filter = ("category", "created_at", "status", "is_new", "is_updated")
    search_fields = ("title", "content", "source", "number")
    ordering = ("-created_at",)
    readonly_fields = ("slug",)

    def file_link(self, obj):
        if obj.file:
            return format_html(
                '<a href="{}" target="_blank">Pobierz</a>',
                obj.file.url,
            )
        return "-"

    file_link.short_description = "Plik"
