const quizData = [
  { question: "Which HTML tag is used for the largest heading?", options: ["<h6>", "<h1>", "<head>", "<title>"], correct: 1 },
  { question: "Which keyword declares a variable?", options: ["var", "int", "string", "float"], correct: 0 },
  { question: "Which language styles web pages?", options: ["HTML", "CSS", "Java", "Python"], correct: 1 },
  { question: "Which language adds interactivity?", options: ["HTML", "CSS", "JavaScript", "SQL"], correct: 2 },
  { question: "Which CSS unit is relative to viewport width?", options: ["px", "em", "%", "vw"], correct: 3 },
  { question: "Which tag creates hyperlinks?", options: ["<a>", "<link>", "<href>", "<url>"], correct: 0 },
  { question: "Which event runs on click?", options: ["onload", "onclick", "hover", "press"], correct: 1 },
  { question: "Which symbol is used for JS comments?", options: ["//", "<!-- -->", "#", "**"], correct: 0 },
  { question: "Which CSS property changes text color?", options: ["font", "color", "style", "background"], correct: 1 },
  { question: "Which JS method logs output?", options: ["print()", "console.log()", "log()", "write()"], correct: 1 }
];

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

let current = 0;
let score = 0;
let answers = [];
let time = 10;
let timer;
let userName = "";

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const countEl = document.getElementById("question-count");
const timeEl = document.getElementById("time");
const progressEl = document.getElementById("progress");
const themeToggle = document.getElementById("theme-toggle");

const nameScreen = document.getElementById("name-screen");
const quizBox = document.querySelector(".quiz-container");
const startBtn = document.getElementById("start-btn");
const usernameInput = document.getElementById("username");

startBtn.onclick = () => {
  if (!usernameInput.value.trim()) {
    alert("Enter your name");
    return;
  }
  userName = usernameInput.value;
  shuffle(quizData);
  nameScreen.classList.add("hidden");
  quizBox.classList.remove("hidden");
  loadQuestion();
};

function loadQuestion() {
  clearInterval(timer);
  time = 10;
  timeEl.textContent = time;
  timer = setInterval(() => {
    time--;
    timeEl.textContent = time;
    if (time === 0) {
      answers.push(null);
      next();
    }
  }, 1000);

  countEl.textContent = `Question ${current + 1} of ${quizData.length}`;
  questionEl.textContent = quizData[current].question;
  optionsEl.innerHTML = "";

  progressEl.style.width = `${(current / quizData.length) * 100}%`;

  quizData[current].options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => select(btn, i);
    optionsEl.appendChild(btn);
  });
}

function select(btn, i) {
  clearInterval(timer);
  document.querySelectorAll(".options button").forEach(b => b.disabled = true);
  answers.push(i);
  if (i === quizData[current].correct) {
    btn.classList.add("correct");
    score++;
  } else {
    btn.classList.add("wrong");
    optionsEl.children[quizData[current].correct].classList.add("correct");
  }
}

nextBtn.onclick = next;

function next() {
  current++;
  current < quizData.length ? loadQuestion() : showResults();
}

function showResults() {
  quizBox.classList.add("hidden");
  document.querySelector(".result-container").classList.remove("hidden");

  const percent = Math.round((score / quizData.length) * 100);
  const grade =
    percent >= 80 ? "A 🎉" :
    percent >= 60 ? "B 👍" :
    percent >= 40 ? "C 😐" :
    "Fail ❌";

  document.getElementById("score").textContent =
    `${userName}, your score is ${score}/${quizData.length} (${percent}%)`;
  document.getElementById("grade").textContent = `Grade: ${grade}`;

  const summary = document.getElementById("summary");
  summary.innerHTML = "";

  quizData.forEach((q, i) => {
    const div = document.createElement("div");
    div.innerHTML = `
      <strong>Q${i + 1}:</strong> ${q.question}<br>
      ✔ Correct Answer: ${q.options[q.correct]}
    `;
    summary.appendChild(div);
  });
}

function restartQuiz() {
  current = 0;
  score = 0;
  answers = [];
  shuffle(quizData);
  document.querySelector(".result-container").classList.add("hidden");
  nameScreen.classList.remove("hidden");
  quizBox.classList.add("hidden");
  progressEl.style.width = "0%";
  usernameInput.value = "";
}

themeToggle.onclick = () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent =
    document.body.classList.contains("dark") ? "☀️ Light Mode" : "🌙 Dark Mode";
};



