
document.addEventListener("DOMContentLoaded", function () {
    // OPEN INVITATION
    const openButton = document.getElementById("openInvitation");
    const invitationContent = document.getElementById("invitationContent");

    if (openButton && invitationContent) {

        if (!invitationContent.classList.contains("hidden")) {
            openButton.textContent = "INVITATION OPENED";
            openButton.disabled = true;
        }

        openButton.addEventListener("click", async function () {
            invitationContent.classList.remove("hidden");
            openButton.textContent = "INVITATION OPENED";
            openButton.disabled = true;

            // Start wedding music
            const music = document.getElementById("weddingMusic");

            if (music) {
                try {
                    await music.play();
                } catch (error) {
                    console.log("Music could not start:", error);
                }
            }

            invitationContent.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        });
    }
    else {
        console.error("Open invitation button or invitation content was not found.");
    }

    // WEDDING COUNTDOWN
    const weddingDate = new Date("2026-12-24T10:00:00+05:30").getTime();

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");

    if (daysElement && hoursElement && minutesElement && secondsElement) {
        function updateCountdown() {
            const distance = weddingDate - Date.now();

            if (distance <= 0) {
                daysElement.textContent = "00";
                hoursElement.textContent = "00";
                minutesElement.textContent = "00";
                secondsElement.textContent = "00";
                return;
            }

            const days = Math.floor(distance / 86400000);
            const hours = Math.floor((distance % 86400000) / 3600000);
            const minutes = Math.floor((distance % 3600000) / 60000);
            const seconds = Math.floor((distance % 60000) / 1000);

            daysElement.textContent = String(days).padStart(2, "0");
            hoursElement.textContent = String(hours).padStart(2, "0");
            minutesElement.textContent = String(minutes).padStart(2, "0");
            secondsElement.textContent = String(seconds).padStart(2, "0");
        }

        updateCountdown();
        setInterval(updateCountdown, 1000);
    } else {
        console.error("One or more countdown elements are missing.");
    }

    // RSVP GUEST COUNT
    const attendanceOptions = document.querySelectorAll(
        'input[name="attendance"]'
    );
    const guestCount = document.getElementById("guestCount");

    function updateGuestCount() {
        if (!guestCount) return;

        const selected = document.querySelector(
            'input[name="attendance"]:checked'
        );

        if (selected && selected.value === "no") {
            guestCount.value = "1";
            guestCount.disabled = true;
        } else {
            guestCount.disabled = false;
        }
    }

    attendanceOptions.forEach(function (option) {
        option.addEventListener("change", updateGuestCount);
    });

    updateGuestCount();
});
