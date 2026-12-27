
const scriptURL = "https://script.google.com/macros/s/AKfycbwMuacOoCnxoTb8xfACqn5ek8jCYh7ngGOQ1Yl0zWLpGp-fDI6JgW0HS61JpDBj6nGMSA/exec";

const surveyForm = document.getElementById("surveyForm");
const thankYou = document.getElementById("thankYou");

surveyForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const submitButton = surveyForm.querySelector(
        'button[type="submit"]'
    );

    // Prevent sending the same answers twice
    submitButton.disabled = true;
    submitButton.textContent = "SENDING...";

    // Collect all answers
    const formData = new FormData(surveyForm);
    const answers = new URLSearchParams();

    for (const [key, value] of formData.entries()) {
        answers.append(key, value);
    }

    try {

        // Send answers to Google Sheets
        await fetch(scriptURL, {
            method: "POST",
            mode: "no-cors",
            body: answers
        });

        // Show thank-you message
        surveyForm.hidden = true;
        thankYou.hidden = false;

    } catch (error) {

        alert("Something went wrong. Please try again.");

        submitButton.disabled = false;
        submitButton.textContent = "SUBMIT MY ANSWERS";

        console.error(error);
    }
});
