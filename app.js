let questions = [
    {
        
            prompt: `EASY LEVEL`,
            options: [
                "Click here to go furthur",
            
            ],
            answer: "Click here to go furthur",
        },
      {  prompt: `1-How many seconds make one hour?`,
        options: [
            "6000",
            "3600",
            "5000",
            "3000",
        ],
        answer: "3600",
      },

    {
        prompt: `2-Who designed the National Flag of India?`,
        options: [
            "Rabindra Nath Tagore ",
            "Mahatma Gandhi",
            "Pingali Venkavya",
            "Bhagat Singh ",
        ],
        answer: "Pingali Venkavya",
    },

    {
        prompt: `3-What is the longest river on earth?`,
        options: [
            "Amazon",
            "Orinoco",
            "Parana",
            "Nile",
        ],
        answer: "Nile",
    },

    {
        prompt: `4-Which ancient civilization was locatede in Indus Valley?`,
        options: ["Mohanjodaro",
             "Harappaapn Civilization",
              "Mauryan Empire",
               "Gupta Empire"],
        answer: "Harappaapn Civilization",
    },

    {
        prompt: `5-In what year did the second world war end?`,
        options: [
            "1945",
            "1919",
            "1947",
            "1950",
        ],
        answer: "1945",
    },
    {
        prompt: `6-Which country is considered the birthplace of the Olympic Games?`,
        options: [
            "Greece",
            "Rome",
            "Egypt",
            "China",
        ],
        answer: "Greece",
    },

    {
        prompt: `7-In which year did the Titanic sink?`,
        options: [
            "1910",
            "1982",
            "1912",
            "1950",
        ],
        answer: "1912",
    },

    {
        prompt: ` 8-Who was the first woman to win a Nobel Prize?`,
        options: [
            "Indra Gandhi",
            "Jennifer Lawrence",
            "Sarojini Naidu",
            "Marie Curie",
        ],
        answer: "Marie Curie",
    },
    
    {
        prompt: `9-Which is the largest mammal on the earth ?`,
        options: [
            "Elephant",
            "Giraffe",
            "Dinosaur",
            "Blue Whale",
        ],
        answer: "Blue Whale",
    },
    {
        prompt: `10-what is the symbol of the element 'Gold'?`,
        options: [
            "Ag",
            "Au",
            "Sn",
            "Pt",
        ],
        answer: "Au",
    },
    {
        prompt: `MEDIUM LEVEL`,
        options: [
            "Click here to go furthur",

        ],
        answer: "Click here to go furthur",
    },

    {
        prompt: `11-What is the group of lions called?`,
        options: [
            "Pod",
            "Herd",
            "Pride",
            "Sleuth",
        ],
        answer: "Pride",
    },

    {
        prompt: `12-How many bones are present in human skull ?`,
        options: [
            "24",
            "26",
            "30",
            "40",
        ],
        answer: "26",
    },

    {
        prompt: `13-What is the largest country in the world by land area ?`,
        options: [
            "Russia",
            "India",
            "Japan ",
            "China"],
        answer: "Russia",
    },

    {
        prompt: `14-What is the height of world largest statue?`,
        options: [
            "180 metres(590ft)",
            "182 metres(597ft)",
            "185 metres(606ft)",
            "170 metres(557ft)",
        ],
        answer: "182 metres(597ft)",
    },
    {
        prompt: `15-Which is the only bird that can swim but can't fly?`,
        options: [
            "Swan",
            "Duck",
            "Eagle",
            "Penguin",
        ],
        answer: "Penguin",
    },

    {
        prompt: `16-The word 'Satyameva Jayate'is taken from?`,
        options: [
            "Yajur Veda",
            "katha Upanishad",
            "Mundaka Upanishad",
            "Sam Veda",
        ],
        answer: "Mundaka Upanishad",
    },
    {
        prompt: `HARD LEVEL`,
        options: [
            "Click here to go furthur",

        ],
        answer: "Click here to go furthur",
    },
    {
        prompt: ` 17-Which of thwe following living creature known for the loudest sound?`,
        options: [
            "Humpback Whales",
            "Donkey",
            "Elephant",
            "Howler Monkey",
        ],
        answer: "Humpback Whales",
    },
    
    {
        prompt: `18-What is the estimated age of the earth?`,
        options: [
            "5.4 billion years",
            "3.2 billion years",
            "8.5 billion years",
            " 4.5 billion years",
        ],
        answer: "4.5 billion years",
    },
    {
        prompt: `19-What is the real colour of sun?`,
        options: [
            "Orange",
            "White",
            "Yellow",
            "Red",
        ],
        answer: "White",
    },
    {
        prompt: ` 20-Where was the India's first national museum opened?`,
        options: [
            "Delhi",
            "Hyderabad",
            "Lucknow",
            "Mumbai",
        ],
        answer: "Mumbai",
    },
    
    {
        prompt: `21-The world's nation 5G mobile network was launched by which country?`,
        options: [
            "Japan",
            "China",
            "South Korea",
            "USA",
        ],
        answer: "South Korea",
    },
    {
        prompt: `22- What is the capital of India before New Delhi?`,
        options: [
            "Bengaluru",
            "Calcutta",
            "Madras",
            "Bombay",
        ],
        answer: "Calcutta",
    },
];

let questionsEl =
    document.querySelector(
        "#questions"
    );
let timerEl =
    document.querySelector("#timer");
let choicesEl =
    document.querySelector("#options");
let submitBtn = document.querySelector(
    "#submit-score"
);
let startBtn =
    document.querySelector("#start");
let nameEl =
    document.querySelector("#name");
let feedbackEl = document.querySelector(
    "#feedback"
);
let reStartBtn =
    document.querySelector("#restart");
let currentQuestionIndex = 0;
let time = questions.length * 10;
let timerId;
function quizStart() {
    timerId = setInterval(
        clockTick,
        1000
    );
    timerEl.textContent = time;
    let landingScreenEl =
        document.getElementById(
            "start-screen"
        );
    landingScreenEl.setAttribute(
        "class",
        "hide"
    );
    questionsEl.removeAttribute(
        "class"
    );
    getQuestion();
}
function getQuestion() {
    let currentQuestion =
        questions[currentQuestionIndex];
    let promptEl =
        document.getElementById(
            "question-words"
        );
    promptEl.textContent =
        currentQuestion.prompt;
    choicesEl.innerHTML = "";
    currentQuestion.options.forEach(
        function (choice, i) {
            let choiceBtn =
                document.createElement(
                    "button"
                );
            choiceBtn.setAttribute(
                "value",
                choice
            );
            choiceBtn.textContent =
                i + 1 + ". " + choice;
            choiceBtn.onclick =
                questionClick;
            choicesEl.appendChild(
                choiceBtn
            );
        }
    );
}
function questionClick() {
    if (
        this.value !==
        questions[currentQuestionIndex]
            .answer
    ) {
        time -= 10;
        if (time < 0) {
            time = 0;
        }
        timerEl.textContent = time;
        feedbackEl.textContent = `Wrong! The correct answer was 
        ${questions[currentQuestionIndex].answer}.`;
        feedbackEl.style.color = "red";
    } else {
        feedbackEl.textContent =
            "Correct!";
        feedbackEl.style.color =
            "green";
    }
    feedbackEl.setAttribute(
        "class",
        "feedback"
    );
    setTimeout(function () {
        feedbackEl.setAttribute(
            "class",
            "feedback hide"
        );
    }, 2000);
    currentQuestionIndex++;
    if (
        currentQuestionIndex ===
        questions.length
    ) {
        quizEnd();
    } else {
        getQuestion();
    }
}
function quizEnd() {
    clearInterval(timerId);
    let endScreenEl =
        document.getElementById(
            "quiz-end"
        );
    endScreenEl.removeAttribute(
        "class"
    );
    let finalScoreEl =
        document.getElementById(
            "score-final"
        );
    finalScoreEl.textContent = time;
    questionsEl.setAttribute(
        "class",
        "hide"
    );
}

function clockTick() {
    time--;
    timerEl.textContent = time;
    if (time <= 0) {
        quizEnd();
    }
}
function saveHighscore() {
    let name = nameEl.value.trim();
    if (name !== "") {
        let highscores =
            JSON.parse(
                window.localStorage.getItem(
                    "highscores"
                )
            ) || [];
        let newScore = {
            score: time,
            name: name,
        };
        highscores.push(newScore);
        window.localStorage.setItem(
            "highscores",
            JSON.stringify(highscores)
        );
        alert(
            "Your Score has been Submitted"
        );
    }
}
const retryButton = document.getElementById('retry-button');
retryButton.addEventListener('click',()=> {
location.reload();
})
const finalScoreDisplay=document.getElementById('final-score');
let score=0;

function updateFinalScore(){
    finalScoreDisplay.textContent=score;

function correctAnswer(){
    score+=10;
    updateFinalScore();
}}
function checkForEnter(event) {
    if (event.key === "Enter") {
        saveHighscore();
        alert(
            "Your Score has been Submitted"
        );
    }
}
nameEl.onkeyup = checkForEnter;
submitBtn.onclick = saveHighscore;
startBtn.onclick = quizStart;