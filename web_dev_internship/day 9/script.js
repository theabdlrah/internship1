
const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Transfer Markup Language",
            "Home Tool Markup Language"
        ],
        answer: 0
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["Java", "CSS", "Python", "C++"],
        answer: 1
    },
    {
        question: "Which method selects an element by ID?",
        options: [
            "querySelectorAll()",
            "getElementByClass()",
            "getElementById()",
            "createElement()"
        ],
        answer: 2
    },
    {
        question: "Which method adds an event listener?",
        options: [
            "addEventListener()",
            "addElement()",
            "createEvent()",
            "appendChild()"
        ],
        answer: 0
    },
    {
        question: "Which keyword declares a constant in JavaScript?",
        options: ["var", "let", "static", "const"],
        answer: 3
    }
];

let currentQuestion = 0;
let score = 0;

const questionElement = document.getElementById("question");
const numberElement = document.getElementById("question-number");
const optionsElement = document.getElementById("options");
const feedbackElement = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");
const resultElement = document.getElementById("result");
const restartBtn = document.getElementById("restartBtn");

function showQuestion() {
    const q = questions[currentQuestion];

    numberElement.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    questionElement.textContent = q.question;

    optionsElement.innerHTML = "";
    feedbackElement.textContent = "";
    nextBtn.disabled = true;

    q.options.forEach((option, index) => {
        const btn = document.createElement("button");

        btn.textContent = option;
        btn.classList.add("option");

        btn.addEventListener("click", () => {
            checkAnswer(index, btn);
        });

        optionsElement.appendChild(btn);
    });
}

function checkAnswer(selected, selectedBtn) {
    const correct = questions[currentQuestion].answer;
    const allButtons = document.querySelectorAll(".option");

    allButtons.forEach((btn, index) => {
        btn.disabled = true;

        if (index === correct) {
            btn.classList.add("correct");
        }
    });

    if (selected === correct) {
        score++;
        feedbackElement.textContent = "Correct Answer!";
        feedbackElement.style.color = "green";
    } else {
        selectedBtn.classList.add("wrong");
        feedbackElement.textContent = "Wrong Answer!";
        feedbackElement.style.color = "red";
    }

    nextBtn.disabled = false;
}

nextBtn.addEventListener("click", () => {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    questionElement.textContent = "Quiz Completed!";
    numberElement.textContent = "";
    optionsElement.innerHTML = "";
    feedbackElement.textContent = "";
    nextBtn.hidden = true;

    resultElement.textContent =
        `Your Score: ${score} / ${questions.length}`;

    restartBtn.hidden = false;
}

restartBtn.addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;

    resultElement.textContent = "";
    nextBtn.hidden = false;
    restartBtn.hidden = true;

    showQuestion();
});

showQuestion();