// QUESTIONS + ANSWERS + LETTERS
const questions = [
{
text: "What is your name?",
type: "text",
answers: ["arsen", "arsen ", "toji", "toji "],
letter: "F"
},
{
text: "Is it your birthday?",
type: "buttons",
answers: ["yes"],
letter: "O"
},
{
text: "How old are you turning?",
type: "text",
answers: ["18"],
letter: "S"
},
{
text: "Who sent you this?",
type: "text",
answers: ["chloe", "taiga"],
letter: "S"
},
{
text: "Are you officially a fossil now?",
type: "buttons",
answers: ["yes"],
letter: "I"
},
{
text: "What is the date today?",
type: "date",
answers: [
"26/11/2025","26/11/25",
"11/26/2025","11/26/25"
],
letter: "L"
}
];

let currentQuestion = 0;

// HTML elements
const questionText = document.getElementById("question-text");
const answerInput = document.getElementById("answer-input");
const submitBtn = document.getElementById("submit-btn");

const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");
const buttonOptions = document.getElementById("button-options");

const dateInputs = document.getElementById("date-inputs");
const daySelect = document.getElementById("day");
const monthSelect = document.getElementById("month");
const yearSelect = document.getElementById("year");
const submitDate = document.getElementById("submit-date");

// Show first question
loadQuestion();

function loadQuestion() {
const q = questions[currentQuestion];
questionText.textContent = q.text;

// Hide all inputs first
answerInput.classList.add("hidden");
submitBtn.classList.add("hidden");
buttonOptions.classList.add("hidden");
dateInputs.classList.add("hidden");

if (q.type === "text") {
answerInput.classList.remove("hidden");
submitBtn.classList.remove("hidden");
answerInput.value = "";
}

if (q.type === "buttons") {
buttonOptions.classList.remove("hidden");
}

if (q.type === "date") {
dateInputs.classList.remove("hidden");
loadDateDropdowns();
}
}

// Fill dropdowns
function loadDateDropdowns() {
daySelect.innerHTML = "";
monthSelect.innerHTML = "";
yearSelect.innerHTML = "";

for (let d=1; d<=31; d++) {
let opt = document.createElement("option");
opt.value = d;
opt.textContent = d;
daySelect.appendChild(opt);
}
for (let m=1; m<=12; m++) {
let opt = document.createElement("option");
opt.value = m;
opt.textContent = m;
monthSelect.appendChild(opt);
}
for (let y=2023; y<=2030; y++) {
let opt = document.createElement("option");
opt.value = y;
opt.textContent = y;
yearSelect.appendChild(opt);
}
}

// Text submit
submitBtn.addEventListener("click", () => {
checkAnswer(answerInput.value.trim().toLowerCase());
});

// Yes/No buttons
yesBtn.addEventListener("click", () => checkAnswer("yes"));
noBtn.addEventListener("click", () => checkAnswer("no"));

// Date submit
submitDate.addEventListener("click", () => {
let d = daySelect.value.padStart(2, "0");
let m = monthSelect.value.padStart(2, "0");
let y = yearSelect.value;
let formatted1 = `${d}/${m}/${y}`;
let formatted2 = `${m}/${d}/${y}`;

checkAnswer(formatted1);
checkAnswer(formatted2);
});

function checkAnswer(userAnswer) {
const q = questions[currentQuestion];

if (q.answers.includes(userAnswer)) {
// correct
document.getElementById("L" + (currentQuestion + 1)).textContent = q.letter;
nextQuestion();
} else {
questionText.textContent = "Try again!";
setTimeout(() => loadQuestion(), 800);
}
}

function nextQuestion() {
currentQuestion++;
if (currentQuestion >= questions.length) {
showFinalMessage();
} else {
loadQuestion();
}
}

function showFinalMessage() {
document.querySelector(".container").classList.add("hidden");
document.getElementById("final-message").classList.remove("hidden");
}