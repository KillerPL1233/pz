# Register your models here.
from django.contrib import admin
from .models import NotificationCategory, UserCategoryPreference

@admin.register(NotificationCategory)
class NotificationCategoryAdmin(admin.ModelAdmin):
    list_display = ("id", "key", "name")
    search_fields = ("key", "name")

@admin.register(UserCategoryPreference)
class UserCategoryPreferenceAdmin(admin.ModelAdmin):
    list_display = ("id", "user", "category", "enabled")
    list_filter = ("enabled", "category")
    search_fields = ("user__username", "category__name")
