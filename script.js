const questions = [
    {
        question: "What is the capital of France?",
        options: ["Paris", "London", "Berlin", "Madrid"],
        correctAnswer: "Paris"
    },
    {
        question: "What is 2 + 2?",
        options: ["3", "4", "5", "6"],
        correctAnswer: "4"
    },
    {
        question: "What is the largest planet in our solar system?",
        options: ["Earth", "Mars", "Jupiter", "Saturn"],
        correctAnswer: "Jupiter"
    },
    {
        question: "Who wrote 'Hamlet'?",
        options: ["Charles Dickens", "J.K. Rowling", "William Shakespeare", "Mark Twain"],
        correctAnswer: "William Shakespeare"
    },
    {
        question: "Who wrote 'Hamlet'?",
        options: ["Charles Dickens", "J.K. Rowling", "William Shakespeare", "Mark Twain"],
        correctAnswer: "William Shakespeare"
    }
    
];

let currentQuestionIndex = 0;
let score = 0;
let selectedAnswers = new Array(questions.length).fill(null);

function loadQuestion() {
    const questionElement = document.getElementById("question");
    const options = document.querySelectorAll(".option");
    const feedback = document.getElementById("feedback");
    const nextButton = document.getElementById("next-button");
    const prevButton = document.getElementById("prev-button");

    if (currentQuestionIndex < questions.length) {
        const currentQuestion = questions[currentQuestionIndex];
        questionElement.textContent = currentQuestion.question;

        options.forEach((option, index) => {
            option.textContent = currentQuestion.options[index];
            option.style.pointerEvents = "auto";
            option.style.backgroundColor = "#3498db";
        });

        feedback.textContent = "";
        nextButton.style.display = "inline-block";
        prevButton.style.display = currentQuestionIndex === 0 ? "none" : "inline-block";

        if (selectedAnswers[currentQuestionIndex] !== null) {
            options.forEach((option) => {
                if (option.textContent === selectedAnswers[currentQuestionIndex]) {
                    option.style.backgroundColor = option.textContent === currentQuestion.correctAnswer ? "#27ae60" : "#c0392b";
                }
                option.style.pointerEvents = "none";
            });
        }
    } else {
        questionElement.textContent = "Test Complete";
        options.forEach((option) => {
            option.style.display = "none";
        });
        feedback.textContent = `Your score: ${score}/${questions.length}`;
        nextButton.style.display = "none";
        prevButton.style.display = "none";
    }
}

function selectAnswer(option) {
    const currentQuestion = questions[currentQuestionIndex];
    const selectedAnswer = option.textContent;

    selectedAnswers[currentQuestionIndex] = selectedAnswer;

    if (selectedAnswer === currentQuestion.correctAnswer) {
        document.getElementById("feedback").textContent = "Correct!";
        option.style.backgroundColor = "#27ae60";
        score++;
    } else {
        document.getElementById("feedback").textContent = "Incorrect!";
        option.style.backgroundColor = "#c0392b";
    }

    const options = document.querySelectorAll(".option");
    options.forEach((opt) => {
        opt.style.pointerEvents = "none";
        if (opt.textContent === currentQuestion.correctAnswer) {
            opt.style.backgroundColor = "#27ae60";
        }
    });

    const nextButton = document.getElementById("next-button");
    nextButton.style.display = "inline-block";
}

function nextQuestion() {
    currentQuestionIndex++;
    loadQuestion();
}

function prevQuestion() {
    currentQuestionIndex--;
    loadQuestion();
}

loadQuestion();
