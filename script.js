const showMessageBox = (message) => {
  const existingMessageBox = document.querySelector('.message-box');
  if (existingMessageBox) existingMessageBox.remove();
  
  const messageBoxOverlay = document.createElement('div');
  messageBoxOverlay.className = 'message-box-overlay';
  
  const messageBox = document.createElement('div');
  messageBox.className = 'message-box';
  
  const messageParagraph = document.createElement('p');
  messageParagraph.textContent = message;
  messageParagraph.className = 'mb-4 text-lg text-gray-700';
  
  const closeButton = document.createElement('button');
  closeButton.textContent = 'OK';
  closeButton.className = 'bg-blue-500 text-white hover:bg-blue-600 px-6 py-2 rounded-full font-bold transition-transform transform hover:scale-105';
  
  closeButton.onclick = () => {
    messageBox.remove();
    messageBoxOverlay.remove();
  };
  
  messageBox.appendChild(messageParagraph);
  messageBox.appendChild(closeButton);
  document.body.appendChild(messageBoxOverlay);
  document.body.appendChild(messageBox);
};

const quizDB = [
  // --- Basic Level ---
  {
    question: "Q.1 What does HTML stand for?",
    a: "Hyper Text Markup Language",
    b: "Hyperlinks and Text Markup Language",
    c: "Home Tool Markup Language",
    d: "Hyper Tool Markup Language",
    ans: "ans1",
  },
  {
    question: "Q.2 Which of the following is used to create a function in JavaScript?",
    a: "function myFunction()",
    b: "function:myFunction()",
    c: "function = myFunction()",
    d: "function - myFunction()",
    ans: "ans1",
  },
  {
    question: "Q.3 Which event occurs when the user clicks on an HTML element?",
    a: "onchange",
    b: "onclick",
    c: "onmouseclick",
    d: "onmouseover",
    ans: "ans2",
  },
  {
    question: "Q.4 What does CSS stand for?",
    a: "Colorful Style Sheets",
    b: "Computer Style Sheets",
    c: "Cascading Style Sheets",
    d: "Creative Style Sheets",
    ans: "ans3",
  },
  {
    question: "Q.5 Which property is used to change the background color?",
    a: "bgcolor",
    b: "background-color",
    c: "color",
    d: "bg-color",
    ans: "ans2",
  },

  // --- Medium / Advanced Level ---
  {
    question: "Q.6 In HTML5, which attribute is used to specify that an input field must be filled out?",
    a: "validate",
    b: "required",
    c: "mandatory",
    d: "placeholder",
    ans: "ans2",
  },
  {
    question: "Q.7 Which CSS property is used to control the stacking order of elements?",
    a: "position",
    b: "z-index",
    c: "display",
    d: "overflow",
    ans: "ans2",
  },
  {
    question: "Q.8 In JavaScript, which method is used to convert a JSON string into an object?",
    a: "JSON.stringify()",
    b: "JSON.parse()",
    c: "JSON.objectify()",
    d: "JSON.convert()",
    ans: "ans2",
  },
  {
    question: "Q.9 Which of the following is NOT a valid value for the CSS 'position' property?",
    a: "static",
    b: "absolute",
    c: "relative",
    d: "center",
    ans: "ans4",
  },
  {
    question: "Q.10 In JavaScript, what is the output of `typeof NaN`?",
    a: "NaN",
    b: "undefined",
    c: "number",
    d: "object",
    ans: "ans3",
  },
  {
    question: "Q.11 Which HTML element is used to embed JavaScript code?",
    a: "<javascript>",
    b: "<script>",
    c: "<js>",
    d: "<code>",
    ans: "ans2",
  },
  {
    question: "Q.12 Which of the following CSS units is relative to the root element font size?",
    a: "em",
    b: "rem",
    c: "%",
    d: "vh",
    ans: "ans2",
  },
  {
    question: "Q.13 What will be the output of: console.log([] + []);",
    a: "0",
    b: "[]",
    c: "undefined",
    d: "\"\" (empty string)",
    ans: "ans4",
  },
  {
    question: "Q.14 Which HTML5 element is used for drawing graphics on the fly via JavaScript?",
    a: "<canvas>",
    b: "<svg>",
    c: "<graphic>",
    d: "<draw>",
    ans: "ans1",
  },
  {
    question: "Q.15 In CSS Grid, which property defines the size of rows?",
    a: "grid-template-columns",
    b: "grid-template-rows",
    c: "row-size",
    d: "grid-rows",
    ans: "ans2",
  }
];

const userDetailsForm = document.getElementById("user-details-form");
const quizContent = document.getElementById("quiz-content");
const questionElement = document.getElementById("question");
const options = [
  document.getElementById("option1"),
  document.getElementById("option2"),
  document.getElementById("option3"),
  document.getElementById("option4")
];
const answers = document.querySelectorAll(".answer");
const nextButton = document.getElementById("next-button");
const scoreContainer = document.getElementById("score-container");
const scoreText = document.getElementById("score-text");
const playAgainButton = document.getElementById("play-again-button");
const userNameInput = document.getElementById("name");

let queCount = 0;
let score = 0;

const loadQuestion = () => {
  deselectAll();
  const currentQuizData = quizDB[queCount];
  questionElement.textContent = currentQuizData.question;
  options[0].textContent = currentQuizData.a;
  options[1].textContent = currentQuizData.b;
  options[2].textContent = currentQuizData.c;
  options[3].textContent = currentQuizData.d;
};

const getCheckedAnswer = () => {
  let answerId;
  answers.forEach(answer => {
    if (answer.checked) {
      answerId = answer.id;
    }
  });
  return answerId;
};

const deselectAll = () => {
  answers.forEach(answer => (answer.checked = false));
};

const startQuiz = () => {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const companyName = document.getElementById("companyName").value.trim();

  if (!name || !email || !companyName) {
    showMessageBox("Please fill in all the required fields.");
    return;
  }

  userDetailsForm.classList.add('hidden');
  quizContent.classList.remove('hidden');
  loadQuestion();
};

userDetailsForm.addEventListener("submit", (e) => {
  e.preventDefault();
  startQuiz();
});

nextButton.addEventListener("click", () => {
  const checkedAnswer = getCheckedAnswer();

  if (!checkedAnswer) {
    showMessageBox("Please select an answer before proceeding.");
    return;
  }

  if (checkedAnswer === quizDB[queCount].ans) {
    score++;
  }

  queCount++;
  if (queCount < quizDB.length) {
    loadQuestion();
  } else {
    quizContent.classList.add('hidden');
    scoreContainer.classList.remove('hidden');
    scoreText.textContent = `Congratulations, ${userNameInput.value}! You scored ${score}/${quizDB.length} points.`;
  }
});

playAgainButton.addEventListener("click", () => {
  location.reload();
});
