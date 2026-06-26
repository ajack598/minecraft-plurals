const GAME_SECONDS = 90;
const BASE_POINTS = 10;
const STREAK_STEP = 3;
const MAX_STREAK_BONUS = 30;
const SCORE_KEY = "plural_craft_scores_v1";

let playerName = "";
let score = 0;
let streak = 0;
let bestStreak = 0;
let correctCount = 0;
let answeredCount = 0;
let questionNumber = 0;
let timeLeft = GAME_SECONDS;
let timerId = null;
let queue = [];
let current = null;
let locked = false;

const els = {
  screens: document.querySelectorAll(".screen"),
  start: document.getElementById("screen-start"),
  game: document.getElementById("screen-game"),
  results: document.getElementById("screen-results"),
  scores: document.getElementById("screen-scores"),
  playerName: document.getElementById("player-name"),
  startBtn: document.getElementById("start-btn"),
  timeLeft: document.getElementById("time-left"),
  score: document.getElementById("score"),
  streak: document.getElementById("streak"),
  correctCount: document.getElementById("correct-count"),
  xpFill: document.getElementById("xp-fill"),
  categoryChip: document.getElementById("category-chip"),
  questionNumber: document.getElementById("question-number"),
  singularWord: document.getElementById("singular-word"),
  answerForm: document.getElementById("answer-form"),
  answerInput: document.getElementById("answer-input"),
  submitBtn: document.getElementById("submit-btn"),
  feedback: document.getElementById("feedback"),
  ruleNote: document.getElementById("rule-note"),
  finalScore: document.getElementById("final-score"),
  finalSummary: document.getElementById("final-summary"),
  resultCorrect: document.getElementById("result-correct"),
  resultAnswered: document.getElementById("result-answered"),
  resultStreak: document.getElementById("result-streak"),
  playAgainBtn: document.getElementById("play-again-btn"),
  showScoresBtn: document.getElementById("show-scores-btn"),
  scoresBody: document.getElementById("scores-body"),
  clearScoresBtn: document.getElementById("clear-scores-btn"),
  scoresPlayBtn: document.getElementById("scores-play-btn"),
  scoresBackBtn: document.getElementById("scores-back-btn")
};

function showScreen(id) {
  els.screens.forEach(screen => screen.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function normaliseAnswer(value) {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

function acceptedAnswers(word) {
  return [word.plural, ...(word.alternatives || [])].map(normaliseAnswer);
}

function shuffle(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function refillQueue() {
  queue = shuffle(PLURAL_WORDS);
}

function nextQuestion() {
  if (timeLeft <= 0) return;
  if (!queue.length) refillQueue();
  current = queue.pop();
  questionNumber += 1;
  locked = false;

  els.categoryChip.textContent = current.category;
  els.questionNumber.textContent = `Question ${questionNumber}`;
  els.singularWord.textContent = current.singular;
  els.answerInput.value = "";
  els.answerInput.disabled = false;
  els.submitBtn.disabled = false;
  els.feedback.className = "feedback";
  els.feedback.textContent = "";
  els.ruleNote.textContent = "";
  els.answerInput.focus();
}

function updateHud() {
  els.timeLeft.textContent = timeLeft;
  els.score.textContent = score;
  els.streak.textContent = streak;
  els.correctCount.textContent = correctCount;
  const pct = Math.min(streak, 12) / 12 * 100;
  els.xpFill.style.width = `${pct}%`;
  els.timeLeft.parentElement.classList.toggle("warning", timeLeft <= 15);
}

function pointsForCorrect() {
  const bonus = Math.min(Math.max(streak - 1, 0) * STREAK_STEP, MAX_STREAK_BONUS);
  return BASE_POINTS + bonus;
}

function handleSubmit(event) {
  event.preventDefault();
  if (locked || !current || timeLeft <= 0) return;

  const answer = normaliseAnswer(els.answerInput.value);
  if (!answer) {
    els.answerInput.focus();
    return;
  }

  locked = true;
  answeredCount += 1;
  els.answerInput.disabled = true;
  els.submitBtn.disabled = true;

  const isCorrect = acceptedAnswers(current).includes(answer);

  if (isCorrect) {
    streak += 1;
    bestStreak = Math.max(bestStreak, streak);
    correctCount += 1;
    const gained = pointsForCorrect();
    score += gained;
    els.feedback.className = "feedback show correct";
    els.feedback.innerHTML = `✅ Correct: <strong>${escapeHtml(current.plural)}</strong> +${gained} points`;
  } else {
    streak = 0;
    els.feedback.className = "feedback show wrong";
    const extras = current.alternatives?.length ? ` Accepted: ${[current.plural, ...current.alternatives].join(" or ")}.` : "";
    els.feedback.innerHTML = `❌ Not quite. The plural is <strong>${escapeHtml(current.plural)}</strong>.${escapeHtml(extras)}`;
  }

  els.ruleNote.textContent = current.note;
  updateHud();
  window.setTimeout(nextQuestion, isCorrect ? 650 : 1100);
}

function startTimer() {
  clearInterval(timerId);
  timerId = window.setInterval(() => {
    timeLeft -= 1;
    updateHud();
    if (timeLeft <= 0) finishGame();
  }, 1000);
}

function startGame() {
  const name = els.playerName.value.trim();
  if (!name) {
    els.playerName.focus();
    els.playerName.classList.add("input-error");
    return;
  }

  playerName = name;
  score = 0;
  streak = 0;
  bestStreak = 0;
  correctCount = 0;
  answeredCount = 0;
  questionNumber = 0;
  timeLeft = GAME_SECONDS;
  locked = false;
  refillQueue();
  updateHud();
  showScreen("screen-game");
  nextQuestion();
  startTimer();
}

function finishGame() {
  clearInterval(timerId);
  timerId = null;
  locked = true;
  els.answerInput.disabled = true;
  els.submitBtn.disabled = true;

  const result = {
    name: playerName,
    score,
    correct: correctCount,
    answered: answeredCount,
    bestStreak,
    date: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
    time: new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }),
    timestamp: Date.now()
  };

  saveScore(result);
  els.finalScore.textContent = score;
  els.finalSummary.textContent = `${playerName}, you crafted ${correctCount} correct plural${correctCount === 1 ? "" : "s"} in 90 seconds.`;
  els.resultCorrect.textContent = correctCount;
  els.resultAnswered.textContent = answeredCount;
  els.resultStreak.textContent = bestStreak;
  showScreen("screen-results");
}

function readScores() {
  try {
    const raw = localStorage.getItem(SCORE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveScore(result) {
  const scores = readScores();
  scores.push(result);
  scores.sort((a, b) => b.score - a.score || b.correct - a.correct || b.bestStreak - a.bestStreak || b.timestamp - a.timestamp);
  localStorage.setItem(SCORE_KEY, JSON.stringify(scores.slice(0, 25)));
}

function renderScores() {
  const scores = readScores();
  els.scoresBody.innerHTML = "";

  if (!scores.length) {
    const row = document.createElement("tr");
    row.innerHTML = `<td colspan="6" class="empty-row">No crafting records yet.</td>`;
    els.scoresBody.appendChild(row);
    return;
  }

  scores.forEach((entry, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${escapeHtml(entry.name)}</td>
      <td><strong>${entry.score}</strong></td>
      <td>${entry.correct}/${entry.answered}</td>
      <td>${entry.bestStreak}</td>
      <td>${escapeHtml(entry.date)} ${escapeHtml(entry.time)}</td>
    `;
    els.scoresBody.appendChild(row);
  });
}

function showScores() {
  renderScores();
  showScreen("screen-scores");
}

function clearScores() {
  const ok = window.confirm("Clear all Plural Craft records on this device?");
  if (!ok) return;
  localStorage.removeItem(SCORE_KEY);
  renderScores();
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

els.startBtn.addEventListener("click", startGame);
els.playerName.addEventListener("keydown", event => {
  if (event.key === "Enter") startGame();
});
els.playerName.addEventListener("input", () => els.playerName.classList.remove("input-error"));
els.answerForm.addEventListener("submit", handleSubmit);
els.playAgainBtn.addEventListener("click", startGame);
els.showScoresBtn.addEventListener("click", showScores);
els.clearScoresBtn.addEventListener("click", clearScores);
els.scoresPlayBtn.addEventListener("click", startGame);
els.scoresBackBtn.addEventListener("click", () => showScreen("screen-results"));

els.playerName.focus();
