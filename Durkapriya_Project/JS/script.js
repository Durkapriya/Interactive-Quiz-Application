const startbtn=document.getElementById("startbtn");
const stscreen=document.getElementById("st-screen");
const quizscreen=document.getElementById("q-screen");
startbtn.addEventListener("click",function(){
    stscreen.hidden=true;
    quizscreen.hidden=false;
    showQuestion();
    startTimer();
});
//question array
const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlink Text Language",
            "Home Tool Markup Language"
        ],
        correctAnswer: "Hyper Text Markup Language"
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "CSS", "Python", "Java"],
        correctAnswer: "CSS"
    },
    {
        question: "Which language makes a webpage interactive?",
        options: ["HTML", "CSS", "JavaScript", "SQL"],
        correctAnswer: "JavaScript"
    },
    {
        question: "Which tag creates a heading in HTML?",
        options: ["<h1>", "<p>", "<br>", "<img>"],
        correctAnswer: "<h1>"
    },
    {
        question: "Which symbol is used for an ID selector in CSS?",
        options: [".", "#", "*", "&"],
        correctAnswer: "#"
    },
    {
        question: "Which keyword declares a variable in JavaScript?",
        options: ["let", "print", "display", "style"],
        correctAnswer: "let"
    },
    {
        question: "Which HTML tag creates a hyperlink?",
        options: ["<p>", "<a>", "<h1>", "<div>"],
        correctAnswer: "<a>"
    },
    {
        question: "Which CSS property changes text color?",
        options: ["background", "font-size", "color", "margin"],
        correctAnswer: "color"
    },
    {
        question: "Which method displays a message in the console?",
        options: [
            "console.log()",
            "alert.log()",
            "print()",
            "show()"
        ],
        correctAnswer: "console.log()"
    },
    {
        question: "Which HTML tag adds an image?",
        options: ["<image>", "<picture>", "<img>", "<src>"],
        correctAnswer: "<img>"
    }
];
let currentQuestionIndex = 0;
let selectedAnswers = Array(questions.length).fill(null);
const questionNumber = document.getElementById("questions-no");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options");
const progressBar = document.getElementById("progress-bar");
const timerDisplay = document.getElementById("timer");
const submitBtn = document.getElementById("submit");
const restartBtn = document.getElementById("restart");
let timeLeft = 600;
let timerInterval;
function showQuestion() {
    let currentQuestion = questions[currentQuestionIndex];
    questionNumber.innerText =
        "Question " + (currentQuestionIndex + 1) + " of " + questions.length;
    progressBar.style.width =
    ((currentQuestionIndex + 1) / questions.length) * 100 + "%";
    questionText.innerText = currentQuestion.question;
    optionsContainer.innerHTML = "";
    currentQuestion.options.forEach(function(option) {
        let optionButton = document.createElement("button");
        optionButton.type="button";
        optionButton.innerText = option;
         if (selectedAnswers[currentQuestionIndex] === option) {
            optionButton.classList.add("selected");
        }
        optionButton.addEventListener("click", function() {
            selectedAnswers[currentQuestionIndex] = option;
            showQuestion();
        });
        optionsContainer.appendChild(optionButton);
    });
    previousBtn.disabled = currentQuestionIndex === 0;
    nextBtn.disabled = currentQuestionIndex === questions.length - 1;
}
const previousBtn = document.getElementById("previous");
const nextBtn = document.getElementById("next");
nextBtn.addEventListener("click", function() {
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        showQuestion();
    }
});
previousBtn.addEventListener("click", function() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        showQuestion();
    }
});
function startTimer() {
    clearInterval(timerInterval);
    timerInterval = setInterval(function() {
        let minutes = Math.floor(timeLeft / 60);
        let seconds = timeLeft % 60;
        timerDisplay.innerText =
            "Time: " + minutes + ":" +
            (seconds < 10 ? "0" : "") + seconds;
        if (timeLeft <= 60) {
            timerDisplay.classList.add("warning");
        }
        if (timeLeft ==0) {
            clearInterval(timerInterval);
            submitQuiz();
        }else{
            timeLeft--;
        }
    }, 1000);
}
function submitQuiz() {
    clearInterval(timerInterval);
    let score = 0;
    for (let i = 0; i < questions.length; i++) {
        if (selectedAnswers[i] === questions[i].correctAnswer) {
            score++;
        }
    }
    let percentage = (score / questions.length) * 100;
    quizscreen.hidden = true;
    const resultScreen = document.getElementById("result-screen");
    resultScreen.hidden = false;
    const summary = document.getElementById("R-summary");
    summary.innerHTML = 
        "<h3>Your Score: "+score+" / "+questions.length+"</h3>"+
        "<h3>Percentage: "+percentage+" %</h3>"; 
let resultText = "";
for (let i = 0; i < questions.length; i++) {
    resultText += "Question " + (i + 1) + ": ";
    resultText += questions[i].question + "\n";
    resultText += "Your Answer: ";
    if (selectedAnswers[i] == null) {
        resultText += "Not Answered";
    } else {
        resultText += selectedAnswers[i];
    }
    resultText += "\n";
    resultText += "Correct Answer: ";
    resultText += questions[i].correctAnswer + "\n";
    if (selectedAnswers[i] === questions[i].correctAnswer) {
        resultText += "Correct!";
    } else {
        resultText += "Wrong!";
    }
    resultText += "\n\n";
}
document.getElementById("final-score").innerText =
    "Your Score: " + score + " / " + questions.length;
document.getElementById("percentage").innerText =
    "Percentage: " + percentage + "%";
if (percentage >= 50) {
    document.getElementById("pass-fail").innerText = "Passed!";
} else {
    document.getElementById("pass-fail").innerText = "Failed!";
} 
summary.innerText = resultText;
}
submitBtn.addEventListener("click", function() {
    submitQuiz();
});
restartBtn.addEventListener("click", function() {
    currentQuestionIndex = 0;
    selectedAnswers = Array(questions.length).fill(null);
    clearInterval(timerInterval);
    timeLeft = 600;
    timerDisplay.innerText = "Time: 10:00";
    timerDisplay.classList.remove("warning");
    document.getElementById("result-screen").hidden = true;
    quizscreen.hidden = true;
    stscreen.hidden=false;
});