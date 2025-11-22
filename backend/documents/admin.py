# document/admin.py
from django.contrib import admin
from .models import Document

@admin.register(Document)
class DocumentAdmin(admin.ModelAdmin):
    list_display = ('title', 'created_at', 'file_link')
    list_filter = ('created_at',)
    search_fields = ('title', 'content')
    ordering = ('-created_at',)

    def file_link(self, obj):
        if obj.file:
            return f'<a href="{obj.file.url}" target="_blank">Pobierz</a>'
        return '-'
    file_link.allow_tags = True
    file_link.short_description = 'Plik'

