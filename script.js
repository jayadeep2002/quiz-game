// Game configuration
const gameConfig = {
    levels: [
        {
            name: "Easy (CS Basics)",
            numQuestions: 10,
            required: 7,
            timeLimit: 20,
            questions: [
                { question: "What is the brain of the computer?", options: ["Monitor", "CPU", "Keyboard", "Mouse"], correct: 1, explanation: "The CPU (Central Processing Unit) performs most of the processing." },
                { question: "Which of these is not a programming language?", options: ["Python", "HTML", "Java", "C++"], correct: 1, explanation: "HTML is a markup language, not a programming language." },
                { question: "What does 'RAM' stand for?", options: ["Random Access Memory", "Readily Available Memory", "Random Available Memory", "Readily Accessible Memory"], correct: 0, explanation: "RAM stands for Random Access Memory." },
                { question: "Which of these is an example of an operating system?", options: ["Microsoft Word", "Photoshop", "Windows", "Chrome"], correct: 2, explanation: "Windows is an operating system." },
                { question: "What is the binary equivalent of decimal 10?", options: ["1010", "1100", "1001", "1110"], correct: 0, explanation: "The binary equivalent of decimal 10 is 1010." },
                { question: "Which of these is a high-level programming language?", options: ["Assembly", "Machine Code", "Python", "Binary"], correct: 2, explanation: "Python is a high-level programming language." },
                { question: "What does 'URL' stand for?", options: ["Uniform Resource Locator", "Universal Resource Locator", "Uniform Reference Locator", "Universal Reference Locator"], correct: 0, explanation: "URL stands for Uniform Resource Locator." },
                { question: "What is the main function of a compiler?", options: ["To execute the program", "To translate high-level code to machine code", "To debug the program", "To design the user interface"], correct: 1, explanation: "A compiler translates high-level programming code into machine code." },
                { question: "Which of these is an example of an input device?", options: ["Monitor", "Printer", "Speaker", "Keyboard"], correct: 3, explanation: "A keyboard is an input device." },
                { question: "What is the standard header file for input/output in C?", options: ["<math.h>", "<stdio.h>", "<stdlib.h>", "<string.h>"], correct: 1, explanation: "<stdio.h> contains the standard input/output functions like printf and scanf." }
            ]
        },
        {
            name: "Medium (CS & C Basics)",
            numQuestions: 5,
            required: 4,
            timeLimit: 25,
            questions: [
                { question: "What does 'OOP' stand for?", options: ["Object-Oriented Programming", "Object-Oriented Process", "Objective-Oriented Programming", "Objective-Oriented Process"], correct: 0, explanation: "OOP stands for Object-Oriented Programming." },
                { question: "What is the time complexity of a binary search algorithm?", options: ["O(n)", "O(n log n)", "O(log n)", "O(1)"], correct: 2, explanation: "Binary search has a time complexity of O(log n)." },
                { question: "Which data structure uses LIFO (Last In, First Out) principle?", options: ["Queue", "Stack", "Array", "Linked List"], correct: 1, explanation: "A Stack follows the LIFO principle." },
                { question: "What does 'SQL' stand for?", options: ["Structured Query Language", "Simple Query Language", "Standard Query Language", "Sequential Query Language"], correct: 0, explanation: "SQL stands for Structured Query Language." },
                { question: "Which C keyword is used to allocate memory dynamically?", options: ["new", "malloc", "alloc", "create"], correct: 1, explanation: "The C standard library function malloc() is used for dynamic memory allocation." }
            ]
        },
        {
            name: "Hard (C Programming)",
            numQuestions: 3,
            required: 3, // Must get all 3 correct
            timeLimit: 30,
            questions: [
                { question: "What is the time complexity of quicksort in the worst case?", options: ["O(n log n)", "O(n²)", "O(n)", "O(log n)"], correct: 1, explanation: "Quicksort has a worst-case time complexity of O(n²)." },
                { question: "In C, what is the size of an integer (int) typically?", options: ["1 byte", "2 bytes", "4 bytes", "8 bytes"], correct: 2, explanation: "While standard dependent, 'int' is typically 4 bytes on most modern systems (32-bit or 64-bit)." },
                { question: "What is the purpose of the 'break' statement in a 'switch' case in C?", options: ["To exit the loop", "To skip the current iteration", "To exit the 'switch' block", "To continue to the next 'case'"], correct: 2, explanation: "The 'break' statement terminates the execution of the nearest enclosing 'switch' statement." }
            ]
        }
    ]
};

// Game state
let currentLevelIndex = 0;
let currentQuestionIndex = 0;
let levelScore = 0;
let totalScore = 0;
let timer;
let timeLeft;

// DOM Elements
const welcomeScreen = document.getElementById('welcome-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const questionElement = document.getElementById('question');
const optionsContainer = document.getElementById('options-container');
const feedbackElement = document.getElementById('feedback');
const levelDisplay = document.getElementById('current-level');
const levelScoreDisplay = document.getElementById('level-score');
const levelRequiredDisplay = document.getElementById('level-required');
const questionNumDisplay = document.getElementById('question-num');
const totalQuestionsDisplay = document.getElementById('total-questions');
const resultTitle = document.getElementById('result-title');
const resultDetails = document.getElementById('result-details');
const timerDisplay = document.getElementById('timer'); // Get the timer element from the HTML

// Event Listeners
startBtn.addEventListener('click', startGame);
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartGame);

// Initialize the game: Shuffle and select the required number of questions
function init() {
    gameConfig.levels.forEach(level => {
        // Shuffles the array and ensures we only use the specified number of questions
        level.questions = shuffleArray([...level.questions]).slice(0, level.numQuestions);
    });
}

// Start the game
function startGame() {
    welcomeScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    currentLevelIndex = 0;
    currentQuestionIndex = 0;
    levelScore = 0;
    totalScore = 0;
    showLevel();
}

// Show current level details and start question display
function showLevel() {
    const level = gameConfig.levels[currentLevelIndex];
    
    // Reset score for the new level
    levelScore = 0;
    
    levelDisplay.textContent = `${currentLevelIndex + 1} (${level.name})`;
    totalQuestionsDisplay.textContent = level.numQuestions;
    levelRequiredDisplay.textContent = level.required;
    
    showQuestion();
}

// Show current question
function showQuestion() {
    const level = gameConfig.levels[currentLevelIndex];
    const question = level.questions[currentQuestionIndex];
    
    // Update UI
    questionElement.textContent = question.question;
    questionNumDisplay.textContent = currentQuestionIndex + 1;
    levelScoreDisplay.textContent = levelScore;
    
    // Clear previous options
    optionsContainer.innerHTML = '';
    
    // Add new options
    question.options.forEach((option, index) => {
        const button = document.createElement('div');
        button.className = 'option';
        button.textContent = option;
        button.addEventListener('click', () => selectAnswer(index));
        optionsContainer.appendChild(button);
    });
    
    // Hide next button and clear feedback
    nextBtn.classList.add('hidden');
    feedbackElement.textContent = '';
    feedbackElement.className = 'feedback';
    
    // Start timer
    startTimer(level.timeLimit);
}

// Handle answer selection
function selectAnswer(selectedIndex) {
    // Stop the timer immediately upon selection
    clearInterval(timer);
    
    const level = gameConfig.levels[currentLevelIndex];
    const question = level.questions[currentQuestionIndex];
    
    // Disable all options
    const options = document.querySelectorAll('.option');
    options.forEach(option => {
        option.style.pointerEvents = 'none';
        option.classList.remove('hover'); // Remove hover effect after selection
    });
    
    // Check answer
    const isCorrect = selectedIndex === question.correct;
    if (isCorrect) {
        levelScore++;
        totalScore++;
        levelScoreDisplay.textContent = levelScore;
        options[selectedIndex].classList.add('correct');
        feedbackElement.textContent = '✅ Correct! ';
        feedbackElement.classList.add('correct');
    } else {
        options[selectedIndex].classList.add('incorrect');
        options[question.correct].classList.add('correct'); // Highlight the correct one
        feedbackElement.textContent = `❌ Incorrect! ${question.explanation}`;
        feedbackElement.classList.add('incorrect');
    }
    
    // Show next button
    nextBtn.classList.remove('hidden');
}

// Move to next question or level
function nextQuestion() {
    currentQuestionIndex++;
    const level = gameConfig.levels[currentLevelIndex];
    
    if (currentQuestionIndex < level.questions.length) {
        // Go to next question within the current level
        showQuestion();
    } else {
        // Level completed - Check for progression
        if (levelScore >= level.required) {
            // Qualified for the next round
            if (currentLevelIndex < gameConfig.levels.length - 1) {
                // Move to next level
                currentLevelIndex++;
                currentQuestionIndex = 0;
                showResult(true, true); // Show interim result
            } else {
                // Game Won (Completed the final hard level)
                showResult(true, false);
            }
        } else {
            // Failed to meet the minimum score
            showResult(false, false);
        }
    }
}

// Show game result
function showResult(isQualified, isInterim) {
    const level = gameConfig.levels[currentLevelIndex];
    const required = level.required;
    const total = level.numQuestions;
    
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    
    let nextActionBtn = document.createElement('button');
    nextActionBtn.className = 'btn';
    
    // Clear previous details and buttons
    resultDetails.innerHTML = '';
    restartBtn.style.display = 'block'; // Ensure restart button is visible by default
    
    if (isQualified && !isInterim) {
        // Final Win
        resultTitle.textContent = '🎉 Congratulations! You Won! 🎉';
        resultDetails.innerHTML = `
            <p>You've successfully completed all levels with a total score of ${totalScore} out of ${getTotalQuestions()}!</p>
            <p>🎖️ You're a true Computer Science expert! 🎖️</p>
        `;
    } else if (isQualified && isInterim) {
        // Level Passed - Ready for Next Level
        resultTitle.textContent = `Level ${currentLevelIndex} Complete!`;
        resultDetails.innerHTML = `
            <p>You scored ${levelScore} out of ${total} in the ${gameConfig.levels[currentLevelIndex - 1].name} level (Required: ${required}).</p>
            <p>🎉 You've qualified for Level ${currentLevelIndex + 1} (${gameConfig.levels[currentLevelIndex].name})! 🎉</p>
        `;
        
        nextActionBtn.textContent = `Start Level ${currentLevelIndex + 1}`;
        nextActionBtn.onclick = () => {
            resultScreen.classList.add('hidden');
            quizScreen.classList.remove('hidden');
            showLevel();
        };
        resultDetails.appendChild(nextActionBtn);
        restartBtn.style.display = 'none'; // Hide restart button while progressing
        
    } else {
        // Game Over (Failed to qualify)
        resultTitle.textContent = 'Game Over';
        resultDetails.innerHTML = `
            <p>You scored ${levelScore} out of ${total} in the ${level.name} level.</p>
            <p>You needed **${required}** correct answers to continue, but you only got **${levelScore}**.</p>
            <p>Better luck next time! 😊</p>
        `;
    }
}

// Restart the game
function restartGame() {
    resultScreen.classList.add('hidden');
    welcomeScreen.classList.remove('hidden');
    
    // Re-initialize to reset score, level, and re-shuffle questions
    init();
}

// Timer functions
function startTimer(duration) {
    clearInterval(timer); // Clear any existing timer
    timeLeft = duration;
    updateTimerDisplay();
    
    timer = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        
        if (timeLeft <= 0) {
            clearInterval(timer);
            timeOut();
        }
    }, 1000);
}

function updateTimerDisplay() {
    timerDisplay.textContent = `Time: ${timeLeft}s`;
    
    // Change color when time is running low
    if (timeLeft <= 5) {
        timerDisplay.style.color = 'red';
        timerDisplay.style.fontWeight = 'bold';
    } else {
        timerDisplay.style.color = '';
        timerDisplay.style.fontWeight = '';
    }
}

function timeOut() {
    selectAnswer(-1); // Use -1 as an invalid index to trigger the incorrect logic
    
    // Override feedback for timeout
    feedbackElement.textContent = '⏰ Time\'s up! The correct answer is highlighted.';
    feedbackElement.classList.add('incorrect');
    
    // Show next button to allow progression to the next stage/level
    nextBtn.classList.remove('hidden');
}

// Helper functions
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function getTotalQuestions() {
    return gameConfig.levels.reduce((total, level) => total + level.numQuestions, 0);
}

// Initialize the game when the page loads
window.addEventListener('DOMContentLoaded', init);