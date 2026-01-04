from django.contrib import admin
from .models import Ad, AdImage


@admin.register(Ad)
class AdAdmin(admin.ModelAdmin):
    list_display = ("id", "title", "author", "price", "created_at")
    list_filter = ("created_at",)
    search_fields = ("title", "description")


@admin.register(AdImage)
class AdImageAdmin(admin.ModelAdmin):
    list_display = ("id", "ad", "uploaded_at")

