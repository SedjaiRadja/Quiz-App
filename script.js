// dom elements
const firstScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const question = document.getElementById("question-text");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuetions = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const answers = document.getElementById("answers-container");
const progress = document.getElementById("progress");
const finalScore = document.getElementById("final-score");
const maxScore = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");

const quizQuestions = [
  {
    question: "What is HTML stand for?",
    answers: [
      { text: "Hyper Trainer Marking Language", correct: false },
      { text: "Hyper Text Markup Language", correct: true },
      { text: "Hyper Text Marketing Language", correct: false },
      { text: "High Text Markup Language", correct: false },
    ],
  },
  {
    question: "Which symbol is used for comments in JavaScript (single line)?",
    answers: [
      { text: "..", correct: false },
      { text: "**", correct: false },
      { text: "##", correct: false },
      { text: "//", correct: true },
    ],
  },
  {
    question: "Which operator is used to access the value at a pointer?",
    answers: [
      { text: "*", correct: true },
      { text: "&", correct: false },
      { text: "->", correct: false },
      { text: "%", correct: false },
    ],
  },
  {
    question: "Which of these is NOT a programming language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "HTML", correct: true },
      { text: "C++", correct: false },
    ],
  },
  {
    question: "which method is used to select an element by ID in JavaScript?",
    answers: [
      { text: "getElementsByName", correct: false },
      { text: "getElementsByTagName", correct: false },
      { text: "getElementsByClassName", correct: false },
      { text: "getElementById", correct: true },
    ],
  },
];
// quiz start var
let score = 0;
let currentQuestionIndex = 0;
let answersDisabled = false;
totalQuetions.textContent = quizQuestions.length;
maxScore.textContent = quizQuestions.length;
// add event listeners
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);
// function here :
function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = 0;
  firstScreen.classList.remove("active");
  quizScreen.classList.add("active");

  showQuestions();
}
function showQuestions() {
  answersDisabled = false;
  const currentQuestion = quizQuestions[currentQuestionIndex];
  currentQuestionSpan.textContent = currentQuestionIndex + 1;
  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progress.style.width = progressPercent + "%";
  question.textContent = currentQuestion.question;
  //
  answers.innerHTML = "";
  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");
    //
    button.dataset.correct = answer.correct;
    button.addEventListener("click", selectAnswer);
    answers.appendChild(button);
  });
}
function selectAnswer(event) {
  if (answersDisabled) return;
  answersDisabled = true;
  const seletedButton = event.target;
  const isCorrect = seletedButton.dataset.correct === "true";
  Array.from(answers.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else {
      button.classList.add("incorrect");
    }
  });
  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
  }
  setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestions();
    } else {
      showResult();
    }
  }, 1000);
}
function showResult() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");
  resultScreen.classList.add("container");

  finalScore.textContent = score;
  maxScore.textContent = quizQuestions.length;
  const percentage = (score / quizQuestions.length) * 100;

  if (percentage === 100) {
    resultMessage.textContent = "Perfect! You're a genius!";
  } else if (percentage >= 80) {
    resultMessage.textContent = "Great job! You know your stuff!";
  } else if (percentage >= 60) {
    resultMessage.textContent = "Good effort! Keep learning!";
  } else if (percentage >= 40) {
    resultMessage.textContent = "Not bad! Try again to improve!";
  } else {
    resultMessage.textContent = "Keep studying! You'll get better!";
  }
}
function restartQuiz() {
  resultScreen.classList.remove("active");
  firstScreen.classList.add("active");
  startQuiz();
}
