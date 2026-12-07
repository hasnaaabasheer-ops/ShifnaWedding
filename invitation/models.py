
from django.db import models


class RSVP(models.Model):

    ATTENDANCE_CHOICES = [
        ('yes', 'Joyfully Accept'),
        ('no', 'Regretfully Decline'),
    ]

    name = models.CharField(max_length=150)

    attendance = models.CharField(
        max_length=10,
        choices=ATTENDANCE_CHOICES
    )

    number_of_guests = models.PositiveIntegerField(default=1)

    message = models.TextField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

    class Meta:
        ordering = ['-created_at']
