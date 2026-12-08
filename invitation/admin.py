
from django.contrib import admin
from .models import RSVP


@admin.register(RSVP)
class RSVPAdmin(admin.ModelAdmin):

    list_display = (
        'name',
        'attendance',
        'number_of_guests',
        'message',
        'created_at',
    )

    list_filter = ('attendance', 'created_at')

    search_fields = ('name', 'message')

    readonly_fields = ('created_at',)

    fields = (
        'name',
        'attendance',
        'number_of_guests',
        'message',
        'created_at',
    )
