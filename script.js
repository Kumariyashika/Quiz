const questions = [
    {
        question: "Unit of brightness of stars (M)?",
        options: ["Meter", "Magnitude", "Mass", "Motion"],
        answer: 1
    },
    {
        question: "Capital of India?",
        options: ["Mumbai", "Delhi", "Kolkata", "Chennai"],
        answer: 1
    },
    {
        question: "2 + 2 = ?",
        options: ["3", "4", "5", "6"],
        answer: 1
    },
    {
        question: "Largest planet?",
        options: ["Earth", "Mars", "Jupiter", "Venus"],
        answer: 2
    },
    {
        question: "HTML stands for?",
        options: ["Hyper Trainer", "Hyper Text Markup Language", "High Text", "None"],
        answer: 1
    }
];

let current = 0;
let score = 0;

function startQuiz() {
    showScreen("quiz");
    loadQuestion();
}

function loadQuestion() {
    let q = questions[current];
    document.getElementById("question").innerText = q.question;
    document.getElementById("progress").innerText = `${current+1}/${questions.length} Questions`;

    let optionsHTML = "";
    q.options.forEach((opt, i) => {
        optionsHTML += `<button class="option" onclick="selectAnswer(this, ${i})">${opt}</button>`;
    });

    document.getElementById("options").innerHTML = optionsHTML;
}

function selectAnswer(btn, index) {
    let correct = questions[current].answer;
    let all = document.querySelectorAll(".option");

    all.forEach(b => b.disabled = true);

    if(index === correct){
        btn.classList.add("correct");
        score++;
    } else {
        btn.classList.add("wrong");
        all[correct].classList.add("correct");
    }
}

function nextQuestion() {
    current++;

    if(current < questions.length){
        loadQuestion();
    } else {
        showScreen("result");
        document.getElementById("score").innerText = `Your Score: ${score}/${questions.length}`;
    }
}

function showScreen(screen) {
    document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
    document.getElementById(screen).classList.add("active");
}

function restart() {
    current = 0;
    score = 0;
    showScreen("home");
}