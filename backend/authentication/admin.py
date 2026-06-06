from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from .models import User


@admin.register(User)
class CustomUserAdmin(UserAdmin):
    fieldsets = UserAdmin.fieldsets + (
        ("Vendor Management", {"fields": ("phone", "role", "country", "avatar")}),
    )
    add_fieldsets = UserAdmin.add_fieldsets + (
        ("Vendor Management", {"fields": ("email", "first_name", "last_name", "phone", "role", "country")}),
    )
    list_display = ("username", "email", "first_name", "last_name", "role", "is_staff")
    list_filter = UserAdmin.list_filter + ("role",)
    search_fields = ("username", "email", "first_name", "last_name", "phone")
