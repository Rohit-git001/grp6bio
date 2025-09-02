const quizData = [
    {
        question: "Which phase of mitosis comes first?",
        options: ["Prophase", "Metaphase", "Anaphase", "Telophase"],
        answer: "Prophase"
    },
    {
        question: "How many daughter cells are produced in meiosis?",
        options: ["2", "3", "4", "1"],
        answer: "4"
    },
    {
        question: "Which phase involves chromosome alignment in meiosis?",
        options: ["Prophase I", "Metaphase I", "Anaphase II", "Telophase II"],
        answer: "Metaphase I"
    },
    {
        question: "What is the purpose of meiosis?",
        options: [
            "Growth & Repair",
            "Energy Production",
            "Gamete Formation",
            "Protein Synthesis"
        ],
        answer: "Gamete Formation"
    }
];

const quiz = document.getElementById("quiz");
const nextBtn = document.getElementById("next-btn");
const resultBox = document.getElementById("result");
const retryBtn = document.getElementById("retry-btn");
const scoreText = document.getElementById("score-text");
const scoreFill = document.getElementById("score-fill");
const summaryBtn = document.getElementById("view-summary-btn");

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
    quiz.innerHTML = "";
    nextBtn.classList.add("hidden");

    const data = quizData[currentQuestion];

    const questionElem = document.createElement("h2");
    questionElem.classList.add("question");
    questionElem.textContent = data.question;
    quiz.appendChild(questionElem);

    const optionsElem = document.createElement("div");
    optionsElem.classList.add("options");

    data.options.forEach(option => {
        const btn = document.createElement("div");
        btn.classList.add("option");
        btn.textContent = option;

        btn.addEventListener("click", () => handleAnswer(btn, option));
        optionsElem.appendChild(btn);
    });

    quiz.appendChild(optionsElem);
}

function handleAnswer(button, selectedOption) {
    const data = quizData[currentQuestion];
    const options = document.querySelectorAll(".option");

    options.forEach(opt => opt.style.pointerEvents = "none");

    if (selectedOption === data.answer) {
        button.classList.add("correct");
        score++;
    } else {
        button.classList.add("wrong");
        options.forEach(opt => {
            if (opt.textContent === data.answer) opt.classList.add("correct");
        });
    }

    updateScore();
    nextBtn.classList.remove("hidden");
}

function updateScore() {
    scoreText.textContent = `Score: ${score} / ${quizData.length}`;
    scoreFill.style.width = `${(score / quizData.length) * 100}%`;
}

nextBtn.addEventListener("click", () => {
    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

retryBtn.addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;
    resultBox.classList.add("hidden");
    retryBtn.classList.add("hidden");
    summaryBtn.classList.add("hidden");
    nextBtn.classList.remove("hidden");
    updateScore();
    loadQuestion();
});

function showResult() {
    quiz.innerHTML = "";
    resultBox.textContent = `🎉 You scored ${score} / ${quizData.length}!`;
    resultBox.classList.remove("hidden");
    nextBtn.classList.add("hidden");
    retryBtn.classList.remove("hidden");
    summaryBtn.classList.remove("hidden"); // Show the button now
}

// Redirect to conclusion page
summaryBtn.addEventListener("click", () => {
    window.location.href = "../conclusion/conclusion.html";
});

updateScore();
loadQuestion();
