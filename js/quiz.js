const $ = id => document.getElementById(id);

let playerName = "Programador/a";
let currentQuestion = 0;
let selectedAnswers = [];

function showScreen(id) {
  ["welcome-screen", "quiz-screen", "result-screen"].forEach(screen =>
    $(screen).classList.toggle("hidden", screen !== id));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startQuiz() {
  playerName = $("player-name").value.trim() || "Programador/a";
  currentQuestion = 0;
  selectedAnswers = Array(questions.length).fill(null);
  showScreen("quiz-screen");
  renderQuestion();
}

function renderQuestion() {
  const question = questions[currentQuestion];
  const number = currentQuestion + 1;
  const percent = Math.round(number / questions.length * 100);
  $("current-number").textContent = String(number).padStart(2, "0");
  $("progress-percent").textContent = `${percent}%`;
  $("progress-fill").style.width = `${percent}%`;
  $("question-category").textContent = question.category;
  $("question-text").textContent = question.text;
  $("question-joke").textContent = question.chiste || "";

  $("answers-container").innerHTML = "";
  question.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-option";
    button.classList.toggle("selected", selectedAnswers[currentQuestion] === index);
    const letter = document.createElement("span");
    letter.className = "option-letter";
    letter.textContent = "ABCD"[index];
    button.append(letter, answer.text);
    button.addEventListener("click", () => {
      selectedAnswers[currentQuestion] = index;
      renderQuestion();
    });
    $("answers-container").append(button);
  });

  $("back-button").disabled = currentQuestion === 0;
  $("next-button").disabled = selectedAnswers[currentQuestion] === null;
  $("next-button").textContent = number === questions.length ? "Ver mi resultado ✦" : "Siguiente →";
}

function calculateResult() {
  const totals = Object.fromEntries(Object.keys(profiles).map(key => [key, 0]));
  const chosen = selectedAnswers.map((answer, i) => questions[i].answers[answer].scores);
  chosen.forEach(scores =>
    Object.entries(scores).forEach(([profile, points]) => totals[profile] += points));

  const max = Math.max(...Object.values(totals));
  const winners = Object.keys(totals).filter(key => totals[key] === max);

  // Desempate: se mira desde la última respuesta hacia atrás
  for (const scores of chosen.reverse()) {
    const [first, second] = [...winners].sort((a, b) => (scores[b] || 0) - (scores[a] || 0));
    if (!second || (scores[first] || 0) !== (scores[second] || 0)) return first;
  }
  return winners[0];
}

function showResult() {
  const key = calculateResult();
  const profile = profiles[key];
  $("result-greeting").textContent = `¡${playerName}, este es tu perfil!`;
  ["symbol", "title", "description", "strengths", "quote"].forEach(field =>
    $(`result-${field}`).textContent = profile[field]);
  $("share-feedback").textContent = "";
  showScreen("result-screen");
  guardarResultado(playerName, key);
}

async function shareResult() {
  const title = "¿Qué tipo de programador sos?";
  const url = window.location.href;
  const text = `¡Soy ${profiles[calculateResult()].title}! ${title} Jugá a este test:`;
  try {
    if (navigator.share) {
      await navigator.share({ title, text, url });
    } else {
      await navigator.clipboard.writeText(`${text} ${url}`);
      $("share-feedback").textContent = "¡Texto copiado! Ya podés compartirlo.";
    }
  } catch (error) {
    if (error.name !== "AbortError") $("share-feedback").textContent = "No se pudo compartir en este momento.";
  }
}

$("start-form").addEventListener("submit", event => {
  event.preventDefault();
  startQuiz();
});
$("next-button").addEventListener("click", () => {
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    renderQuestion();
  } else {
    showResult();
  }
});
$("back-button").addEventListener("click", () => {
  currentQuestion--;
  renderQuestion();
});
$("retry-button").addEventListener("click", startQuiz);
$("share-button").addEventListener("click", shareResult);