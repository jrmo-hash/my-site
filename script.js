const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});

const editJobBtn = document.getElementById("editJobBtn");
const jobTitle = document.getElementById("jobTitle");

editJobBtn.addEventListener("click", () => {
    const newJobTitle = prompt("Enter your new job title:", jobTitle.textContent);
    if (newJobTitle) {
        jobTitle.textContent = newJobTitle;
    }
});

const toggleSkillsBtn = document.getElementById("toggleSkillsBtn");
const skillsSection = document.getElementById("skillsSection");

toggleSkillsBtn.addEventListener("click", () => {
    if (skillsSection.style.display === "none") {
        skillsSection.style.display = "block";
        toggleSkillsBtn.textContent = "Hide Skills";
    } else {
        skillsSection.style.display = "none";
        toggleSkillsBtn.textContent = "Show Skills";
    }
});

const msgBox = document.getElementById("msgBox");
const counter = document.getElementById("counter");

msgBox.addEventListener("keyup", () => {
    const remaining = 200 - msgBox.value.length;
    counter.textContent = remaining;
});

function validateForm() {
    const name = document.getElementById("nameField").value.trim();
    const email = document.getElementById("emailField").value.trim();

    if (name === "" || email === "") {
        alert("Please fill out BOTH name and email.");
        return false;
    }

    return true;
}

const dateDisplay = document.getElementById("dateDisplay");
dateDisplay.textContent = "Today's date: " + new Date().toLocaleDateString();

const quoteBtn = document.getElementById("quoteBtn");
const quoteText = document.getElementById("quoteText");

const quotes = [
    "Keep going — you're doing amazing!",
    "Believe in yourself!",
    "Every day is a new opportunity.",
    "Success begins with a single step.",
    "You are capable of great things!"
];

quoteBtn.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    quoteText.textContent = quotes[randomIndex];
});
