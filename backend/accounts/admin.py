from django.contrib import admin
from django.contrib.auth import get_user_model
from .models import UserPreview

User = get_user_model()


@admin.register(UserPreview)
class UserPreviewAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "email",
        "username",
        "first_name",
        "last_name",
        "is_active",
        "is_staff",
        "date_joined",
    )
    list_filter = ("is_active", "is_staff")
    search_fields = ("email", "first_name", "last_name", "username")
    ordering = ("-date_joined",)

    # tylko podgląd – brak możliwości edycji
    readonly_fields = (
        "username",
        "email",
        "first_name",
        "last_name",
        "is_active",
        "is_staff",
        "is_superuser",
        "last_login",
        "date_joined",
    )

    def has_add_permission(self, request):
        return False

    def has_delete_permission(self, request, obj=None):
        return False