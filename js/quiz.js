const welcomeScreen = document.getElementById("welcome-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const playerNameInput = document.getElementById("player-name");
const startButton = document.getElementById("start-button");
const nextButton = document.getElementById("next-button");
const backButton = document.getElementById("back-button");
const retryButton = document.getElementById("retry-button");
const shareButton = document.getElementById("share-button");

let playerName = "Programador/a";
let currentQuestion = 0;
let selectedAnswers = Array(questions.length).fill(null);

function showScreen(screen) {
  [welcomeScreen, quizScreen, resultScreen].forEach(item => item.classList.add("hidden"));
  screen.classList.remove("hidden");
  window.scrollTo({top:0,behavior:"smooth"});
}

function startQuiz() {
  playerName = playerNameInput.value.trim() || "Programador/a";
  currentQuestion = 0;
  selectedAnswers = Array(questions.length).fill(null);
  showScreen(quizScreen);
  renderQuestion();
}

function renderQuestion() {
  const question = questions[currentQuestion];
  const number = currentQuestion + 1;
  document.getElementById("current-number").textContent = String(number).padStart(2,"0");
  document.getElementById("progress-percent").textContent = `${Math.round(number / questions.length * 100)}%`;
  document.getElementById("progress-fill").style.width = `${number / questions.length * 100}%`;
  document.getElementById("question-category").textContent = question.category;
  document.getElementById("question-text").textContent = question.text;

  const answersContainer = document.getElementById("answers-container");
  answersContainer.innerHTML = "";
  question.answers.forEach((answer,index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-option";
    if (selectedAnswers[currentQuestion] === index) button.classList.add("selected");
    const letter = document.createElement("span");
    letter.className = "option-letter";
    letter.textContent = String.fromCharCode(65 + index);
    const label = document.createElement("span");
    label.textContent = answer.text;
    button.append(letter,label);
    button.addEventListener("click", () => {
      selectedAnswers[currentQuestion] = index;
      renderQuestion();
    });
    answersContainer.appendChild(button);
  });

  backButton.disabled = currentQuestion === 0;
  nextButton.disabled = selectedAnswers[currentQuestion] === null;
  nextButton.innerHTML = currentQuestion === questions.length - 1
    ? 'Ver mi resultado <span>✦</span>'
    : 'Siguiente <span>→</span>';
}

function calculateResult() {
  const totals = Object.fromEntries(Object.keys(profiles).map(key => [key,0]));
  selectedAnswers.forEach((answerIndex,questionIndex) => {
    const scores = questions[questionIndex].answers[answerIndex].scores;
    Object.entries(scores).forEach(([profile,points]) => totals[profile] += points);
  });
  const maxScore = Math.max(...Object.values(totals));
  const winners = Object.keys(totals).filter(key => totals[key] === maxScore);
  // Desempate reproducible: gana el perfil con mayor puntuación en la última respuesta vinculada.
  if (winners.length > 1) {
    for (let i = selectedAnswers.length - 1; i >= 0; i--) {
      const lastScores = questions[i].answers[selectedAnswers[i]].scores;
      const ranked = winners.slice().sort((a,b) => (lastScores[b] || 0) - (lastScores[a] || 0));
      if ((lastScores[ranked[0]] || 0) !== (lastScores[ranked[1]] || 0)) return ranked[0];
    }
  }
  return winners[0];
}

function showResult() {
  const profile = profiles[calculateResult()];
  document.getElementById("result-greeting").textContent = `¡${playerName}, este es tu perfil!`;
  document.getElementById("result-symbol").textContent = profile.symbol;
  document.getElementById("result-title").textContent = profile.title;
  document.getElementById("result-description").textContent = profile.description;
  document.getElementById("result-strengths").textContent = profile.strengths;
  document.getElementById("result-quote").textContent = profile.quote;
  document.getElementById("share-feedback").textContent = "";
  showScreen(resultScreen);
}

startButton.addEventListener("click", startQuiz);
playerNameInput.addEventListener("keydown", event => {
  if (event.key === "Enter") startQuiz();
});
nextButton.addEventListener("click", () => {
  if (selectedAnswers[currentQuestion] === null) return;
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    renderQuestion();
  } else {
    showResult();
  }
});
backButton.addEventListener("click", () => {
  if (currentQuestion > 0) {
    currentQuestion--;
    renderQuestion();
  }
});
retryButton.addEventListener("click", () => {
  playerNameInput.value = playerName === "Programador/a" ? "" : playerName;
  startQuiz();
});
shareButton.addEventListener("click", async () => {
  const profile = profiles[calculateResult()];
  const shareText = `¡Soy ${profile.title}! ¿Qué tipo de programador sos? Jugá a este test: ${window.location.href}`;
  try {
    if (navigator.share) {
      await navigator.share({title:"¿Qué tipo de programador sos?",text:shareText,url:window.location.href});
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(shareText);
      document.getElementById("share-feedback").textContent = "¡Texto copiado! Ya podés compartirlo.";
    } else {
      document.getElementById("share-feedback").textContent = "Copiá el nombre de tu perfil y compartilo con tus amigos.";
    }
  } catch (error) {
    if (error.name !== "AbortError") document.getElementById("share-feedback").textContent = "No se pudo compartir en este momento.";
  }
});
