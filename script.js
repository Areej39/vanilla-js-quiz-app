// script.js - quiz-app
const questionCounter = document.getElementById('question-counter');
const scoreDisplay = document.getElementById('score');
const nextBtn = document.getElementById('nextBtn');
const restartBtn = document.getElementById('restartBtn');

const optionButtons = document.querySelectorAll('.option-btn');
const questionElement = document.getElementById('question');

const resultContainer = document.querySelector('.result-container');
const finalScore = document.getElementById("finalScore");

const quizHeader = document.querySelector('.quiz-header');
const questionContainer = document.querySelector('.question-container');
const optionsContainer = document.querySelector('.options-container');
const controls = document.querySelector('.controls');

const questions = [
    {
        question:  "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Home Tool Markup Language",
            "Hyper Transfer Markup Language"
        ],
        answer: "Hyper Text Markup Language"
    },
    {
        question: "Which language is used to make web pages interactive?",
        options: [
            "CSS",
            "HTML",
            "JavaScript",
            "SQL"
        ],
        answer: "JavaScript"
    },
    {
        question: "Which HTML tag is used for the largest heading?",
        options: [
            "<h6>",
            "<heading>",
            "<h1>",
            "<head>"
        ],
        answer: "<h1>"
    },
    {
        question: "Which company developed JavaScript?",
        options: [
            "Microsoft",
            "Netscape",
            "Google",
            "Apple"
        ],
        answer: "Netscape"
    }
];
let currentIndex = 0;
let score = 0;
let answerSelected = false;

function loadQuestion() {
    const currentQuestion = questions[currentIndex];
    questionElement.textContent = currentQuestion.question;
    questionCounter.textContent = `Question ${currentIndex + 1} of ${questions.length}`;
    optionButtons.forEach((button, index) => {
        button.textContent = currentQuestion.options[index];
        button.disabled = false;
        button.style.backgroundColor = "";
        button.style.color = "";
    });
    answerSelected = false;
    nextBtn.disabled = true;
}

function selectAnswer(e) {
    if(answerSelected) return;

    answerSelected = true;
    const selectedButton = e.target;
    const correctAnswer = questions[currentIndex].answer;

    optionButtons.forEach(button => {
        button.disabled = true;
        if(button.textContent === correctAnswer){
            button.style.backgroundColor = "green";
            button.style.color = "white";
        }
    });

    if(selectedButton.textContent === correctAnswer) {
        score++;
        scoreDisplay.textContent = `Score: ${score}`;
    } else {
        selectedButton.style.backgroundColor = "red";
        selectedButton.style.color = "white"; 
    }
    nextBtn.disabled = false;
}

function showResult() {
    quizHeader.classList.add('hidden');
    questionContainer.classList.add('hidden');
    optionsContainer.classList.add('hidden');
    controls.classList.add('hidden');

    resultContainer.classList.remove('hidden');

    finalScore.textContent = `${score} / ${questions.length}`;
}

optionButtons.forEach(button => {
    button.addEventListener('click', selectAnswer);
});

nextBtn.addEventListener('click', () => {
    currentIndex++;

    if(currentIndex < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

restartBtn.addEventListener('click', () => {
    currentIndex = 0;
    score = 0;
    scoreDisplay.textContent = "Score: 0";

    quizHeader.classList.remove('hidden');
    questionContainer.classList.remove('hidden');
    optionsContainer.classList.remove('hidden');
    controls.classList.remove('hidden');

    resultContainer.classList.add('hidden');
    loadQuestion();
})

loadQuestion();