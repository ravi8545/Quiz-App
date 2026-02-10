const questions = [
  {
    question: "What is JavaScript?",
    answers: [
      { text: "Programming language", correct: true },
      { text: "Database", correct: false },
      { text: "Browser", correct: false },
      { text: "Operating system", correct: false },
    ],
  },
  {
    question: "Which tag is used for JavaScript?",
    answers: [
      { text: "<script>", correct: true },
      { text: "<js>", correct: false },
      { text: "<javascript>", correct: false },
      { text: "<code>", correct: false },
    ],
  },
  {
    question: "How to declare a variable?",
    answers: [
      { text: "var x", correct: true },
      { text: "int x", correct: false },
      { text: "let x()", correct: false },
      { text: "define x", correct: false },
    ],
  },
  {
    question: "Print output in console?",
    answers: [
      { text: "console.log()", correct: true },
      { text: "print()", correct: false },
      { text: "echo()", correct: false },
      { text: "log.console()", correct: false },
    ],
  },
  {
    question: "JavaScript file extension?",
    answers: [
      { text: ".js", correct: true },
      { text: ".java", correct: false },
      { text: ".html", correct: false },
      { text: ".css", correct: false },
    ],
  },
];

const questionElement = document.getElementById("question");
const answerButton = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Next";
  showQuestion();
}
function showQuestion(){
    let curentQuestion =  questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex+1;
    questionElement.innerHTML=questionNo +"."+currentQuestionIndex               
}
