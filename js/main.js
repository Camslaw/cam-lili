/* ========================================
   CAM & LILY - MAIN JAVASCRIPT
======================================== */

// Replace with your official anniversary date.
const relationshipStartDate = new Date("2023-08-20T00:00:00");

function updateDaysTogether() {
    const today = new Date();

    const start = new Date(
        relationshipStartDate.getFullYear(),
        relationshipStartDate.getMonth(),
        relationshipStartDate.getDate()
    );

    const current = new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
    );

    const millisecondsPerDay = 1000 * 60 * 60 * 24;

    const daysTogether = Math.floor(
        (current - start) / millisecondsPerDay
    ) + 1;

    const counter = document.getElementById("days-together");

    if (counter) {
        if (daysTogether < 1) {
            counter.textContent = "♡";
            return;
        }

        counter.textContent = daysTogether.toLocaleString();
    }
}

updateDaysTogether();
