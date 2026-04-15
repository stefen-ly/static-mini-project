let currentIndex = 0;
let score = 0;
let timer;
let timeLeft = 10;

const questionEl = document.getElementById("question");
const options = document.querySelectorAll(".option");
const timerEl = document.getElementById("timer");
const progressEl = document.getElementById("progress");

const feedback = document.getElementById("feedback");

function getCategory() {
  const params = new URLSearchParams(window.location.search);
  return params.get("cat");
}

function startQuiz() {
  const cat = getCategory();
  const filtered = questions.filter(q => q.category === cat);

  window.quizData = filtered;

  currentIndex = 0;
  score = 0;

  loadQuestion();
}

function loadQuestion() {
  clearInterval(timer);

  if (currentIndex >= quizData.length) {
    localStorage.setItem("lastScore", score);
    window.location.href = "results.html";
    return;
  }

  const q = quizData[currentIndex];

  questionEl.innerText = q.question;

  options.forEach((btn, i) => {
    btn.innerText = q.options[i];
    btn.onclick = () => selectAnswer(i);
  });

  timeLeft = q.time;
  startTimer(q.time);

  updateProgress();
}

function startTimer(duration) {
  timeLeft = duration;

  timerEl.innerText = `⏱ ${timeLeft}s`;

  timer = setInterval(() => {
    timeLeft--;
    timerEl.innerText = `⏱ ${timeLeft}s`;

    if (timeLeft <= 0) {
      clearInterval(timer);
      nextQuestion();
    }
  }, 1000);
}

function selectAnswer(index) {
  const q = quizData[currentIndex];

  if (index === q.answer) {
    score += 10;
    showFeedback("Correct!");
  } else {
    showFeedback("Wrong!");
  }

  setTimeout(nextQuestion, 600);
}

function nextQuestion() {
  currentIndex++;
  loadQuestion();
}

function showFeedback(msg) {
  feedback.classList.remove("hidden");
  feedback.innerText = msg;

  setTimeout(() => {
    feedback.classList.add("hidden");
  }, 500);
}

function updateProgress() {
  const percent = (currentIndex / quizData.length) * 100;
  progressEl.style.width = percent + "%";
}