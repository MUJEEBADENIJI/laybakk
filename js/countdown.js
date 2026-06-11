// =====================================
// LAYBAK TRIBE COUNTDOWN
// =====================================

// Launch date = 13 days from now
const launchDate = new Date();
launchDate.setDate(launchDate.getDate() + 14);

function updateCountdown() {
    const now = new Date().getTime();
    const distance = launchDate.getTime() - now;

if (distance <= 0) {

    document.getElementById("days").textContent = "00";
    document.getElementById("hours").textContent = "00";
    document.getElementById("minutes").textContent = "00";
    document.getElementById("seconds").textContent = "00";

    const btn = document.querySelector(".waitlist-btn");

    if (btn) {
        btn.textContent = "DROP IS LIVE";
    }

    return;
}

const days = Math.floor(
    distance / (1000 * 60 * 60 * 24)
);

const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24))
    / (1000 * 60 * 60)
);

const minutes = Math.floor(
    (distance % (1000 * 60 * 60))
    / (1000 * 60)
);

const seconds = Math.floor(
    (distance % (1000 * 60))
    / 1000
);

document.getElementById("days").textContent =
    String(days).padStart(2, "0");

document.getElementById("hours").textContent =
    String(hours).padStart(2, "0");

document.getElementById("minutes").textContent =
    String(minutes).padStart(2, "0");

document.getElementById("seconds").textContent =
    String(seconds).padStart(2, "0");
}

// Run immediately
updateCountdown();

// Update every second
setInterval(updateCountdown, 1000);

function sanitizeEmail(value) {
    return value.trim().toLowerCase();
}

function isValidEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

const waitlistForm = document.querySelector('.waitlist-form');
const webhookUrl = 'https://hooks.zapier.com/hooks/catch/27883613/43yjduk/';

if (waitlistForm) {
    waitlistForm.addEventListener('submit', async function (e) {
        e.preventDefault();

        const emailInput = document.querySelector('.email-input');
        const email = sanitizeEmail(emailInput.value);

        if (!email || !isValidEmail(email)) {
            alert('Please enter a valid email address.');
            return;
        }

        const submitButton = waitlistForm.querySelector('.waitlist-btn');
        const originalText = submitButton.textContent;
        submitButton.disabled = true;
        submitButton.textContent = 'Sending...';

        try {
            const formData = new FormData();
            formData.append('email', email);
            formData.append('source', 'Laybak waitlist');
            formData.append('timestamp', new Date().toISOString());

            const response = await fetch(webhookUrl, {
                method: 'POST',
                body: formData,
                mode: 'cors'
            });

            if (!response.ok) {
                console.error('Zapier response status:', response.status, response.statusText);
                throw new Error('Request failed');
            }

            alert('Thanks for joining the waitlist! Check your inbox for confirmation.');
            waitlistForm.reset();
        } catch (error) {
            console.error('Zapier submit error:', error);
            alert('Sorry, we could not submit your email right now. Please try again later.');
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = originalText;
        }
    });
}
