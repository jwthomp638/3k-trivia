// Game state
let currentIndex = 0;
let score = 0;
let answered = false;

// Grab references to elements on the screen
const categoryLabel = document.getElementById("category-label");
const scoreLabel = document.getElementById("score-label");
const progressLabel = document.getElementById("progress-label");
const questionText = document.getElementById("question-text");
const choicesContainer = document.getElementById("choices");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

function showQuestion() {
  answered = false;
  feedback.textContent = "";
  nextBtn.hidden = true;
  restartBtn.hidden = true;

  const item = TRIVIA_QUESTIONS[currentIndex];
  categoryLabel.textContent = `CATEGORY: ${item.category}`;
  scoreLabel.textContent = `SCORE: ${score}`;
  progressLabel.textContent = `Q ${currentIndex + 1} / ${TRIVIA_QUESTIONS.length}`;
  questionText.textContent = item.question;

  choicesContainer.innerHTML = "";
  const letters = ["A", "B", "C", "D"];

  item.choices.forEach((choiceText, index) => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.textContent = `${letters[index]}) ${choiceText}`;
    btn.addEventListener("click", () => handleAnswer(index, btn));
    choicesContainer.appendChild(btn);
  });
}

function handleAnswer(selectedIndex, clickedBtn) {
  if (answered) return;
  answered = true;

  const item = TRIVIA_QUESTIONS[currentIndex];
  const buttons = choicesContainer.querySelectorAll(".choice-btn");

  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === item.answerIndex) {
      btn.classList.add("correct");
    }
  });

  if (selectedIndex === item.answerIndex) {
    score += 100;
    scoreLabel.textContent = `SCORE: ${score}`;
    feedback.textContent = "CORRECT! +100 POINTS";
  } else {
    clickedBtn.classList.add("wrong");
    feedback.textContent = `INCORRECT — Correct answer: ${item.choices[item.answerIndex]}`;
  }

  if (currentIndex < TRIVIA_QUESTIONS.length - 1) {
    nextBtn.hidden = false;
  } else {
    feedback.textContent += ` | GAME OVER! Final Score: ${score} / ${TRIVIA_QUESTIONS.length * 100}`;
    restartBtn.hidden = false;
  }
}

nextBtn.addEventListener("click", () => {
  currentIndex += 1;
  showQuestion();
});

restartBtn.addEventListener("click", () => {
  currentIndex = 0;
  score = 0;
  showQuestion();
});

// Start the game
showQuestion();
