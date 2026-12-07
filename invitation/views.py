
from django.shortcuts import render, redirect
from django.contrib import messages
from .models import RSVP


def home(request):

    if request.method == "POST":
        name = request.POST.get("name", "").strip()
        attendance = request.POST.get("attendance", "")
        message = request.POST.get("message", "").strip()

        try:
            guests = int(request.POST.get("number_of_guests", "1"))
        except (ValueError, TypeError):
            guests = 0

        if not name or attendance not in ["yes", "no"]:
            messages.error(request, "Please enter your name and select your attendance.")
            return redirect("/?opened=1#rsvp")

        if attendance == "yes" and not 1 <= guests <= 20:
            messages.error(request, "Please select a valid number of guests.")
            return redirect("/?opened=1#rsvp")

        if attendance == "no":
            guests = 0

        RSVP.objects.create(
            name=name,
            attendance=attendance,
            number_of_guests=guests,
            message=message,
        )

        return redirect("/?submitted=1#rsvp")

    submitted = request.GET.get("submitted") == "1"
    opened = request.GET.get("opened") == "1" or submitted

    return render(request, "invitation/index.html", {
        "open_invitation": opened,
        "submitted": submitted,
    })
