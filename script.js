// ==========================================================================
// 1. Subject Configuration (Timers Map in Minutes)
// ==========================================================================
const subjectConfig = {
    mathematics: 10,
    english: 15,
    islamic: 18,
    pakstudies: 20,
    currentaffairs: 20,
    gk: 20,
    nonverbal: 30,
    verbal: 30
};

// ==========================================================================
// 2. Auto-detect subject from URL 
// ==========================================================================
const urlParams = new URLSearchParams(window.location.search);
const selectedSubject = urlParams.get('subject') || 'mathematics'; 

// ہیڈنگز کو خوبصورت نام دینے کا نقشہ
const subjectNamesMapping = {
    'english': 'English Test',
    'mathematics': 'Mathematics Test',
    'islamic': 'Islamic Test',
    'pakstudies': 'Pak Studies Test',
    'currentaffairs': 'Current Affairs Test',
    'gk': 'General Knowledge Test',
    'nonverbal': 'Non Verbal Intelligence Test',
    'verbal': 'Verbal Intelligence Test'
};

// پیج لوڈ ہوتے ہی ٹائٹل بدلنے والی لاجک
const quizTitleElement = document.getElementById('subject-name');
if (quizTitleElement && subjectNamesMapping[selectedSubject]) {
    quizTitleElement.innerText = subjectNamesMapping[selectedSubject];
}

// ==========================================================================
// 3. DOM Elements Selection
// ==========================================================================
const questionText = document.getElementById('question-text') || document.querySelector('.question-box h2') || document.body;
const optionsContainer = document.getElementById('options-container') || document.querySelector('.options-box') || document.querySelector('.options');
const currentQuestionNum = document.getElementById('current-question') || document.querySelector('.question-number') || document.body;
const progressBar = document.getElementById('progress');
const nextButton = document.getElementById('next-btn') || document.querySelector('.next-btn');
const prevButton = document.getElementById('prev-btn') || document.querySelector('.prev-btn');
const homeButton = document.getElementById('home-btn') || document.querySelector('.home-btn');
const timeLeftDisplay = document.getElementById('time-left') || document.querySelector('.timer-box') || document.querySelector('.timer');

// Result Box Elements
const resultBox = document.getElementById('result-box');
const totalQElement = document.getElementById('total-q');
const correctQElement = document.getElementById('correct-q');
const wrongQElement = document.getElementById('wrong-q');
const percentageQElement = document.getElementById('percentage-q');

// Result Action Buttons
const restartButton = document.getElementById('restart-btn');
const reviewButton = document.getElementById('review-btn');
const resultHomeButton = document.getElementById('result-home-btn');

// ==========================================================================
// 4. Quiz State Variables
// ==========================================================================
let activeQuestions = []; // یہ اب متعلقہ جاوا اسکرپٹ فائل سے ڈیٹا لے گا
let currentQuestionIndex = 0;
const subjectTimerMinutes = subjectConfig[selectedSubject] || 20; // ڈیفالٹ ۲۰ منٹ
const INITIAL_TIME = subjectTimerMinutes * 60; 
let totalTime = INITIAL_TIME; 
let timerInterval;
let isReviewMode = false; 

// Array to track user choices
let userAnswers = []; 
let correctAnswersCount = 0;
let wrongAnswersCount = 0;

// ==========================================================================
// 4.5 NEW STATIC LOGIC: Load Questions Map without Server
// ==========================================================================
function loadStaticQuestions() {
    // یہ میپ خود بخود چیک کرے گا کہ کون سی فائل کا ڈیٹا موجود ہے
    const dataVariablesMap = {
        'mathematics': typeof mathematicsQuestions !== 'undefined' ? mathematicsQuestions : [],
        'english': typeof englishQuestions !== 'undefined' ? englishQuestions : [],
        'islamic': typeof islamicQuestions !== 'undefined' ? islamicQuestions : [],
        'pakstudies': typeof pakstudiesQuestions !== 'undefined' ? pakstudiesQuestions : [],
        'currentaffairs': typeof affairsQuestions !== 'undefined' ? affairsQuestions : [],
        'gk': typeof gkQuestions !== 'undefined' ? gkQuestions : [],
        'verbal': typeof verbalQuestions !== 'undefined' ? verbalQuestions : [],
        'nonverbal': typeof nonverbalQuestions !== 'undefined' ? nonverbalQuestions : []
    };

    activeQuestions = dataVariablesMap[selectedSubject] || [];

    if (activeQuestions.length === 0) {
        if(questionText) {
            questionText.innerHTML = `<h2 style='color:red;'>Questions database for '${selectedSubject}' couldn't be loaded. Please check data files.</h2>`;
        }
        return;
    }

    // سوالات لوڈ ہونے کے بعد اسٹیٹ ارے کو ری سیٹ کرنا
    userAnswers = new Array(activeQuestions.length).fill(null);
    
    // ٹائمر اور پہلا سوال اسکرین پر دکھانا
    startTimer();
    showQuestion();
}

// ==========================================================================
// 5. Countdown Timer Function
// ==========================================================================
function startTimer() {
    clearInterval(timerInterval); 
    timerInterval = setInterval(() => {
        if (totalTime <= 0) {
            clearInterval(timerInterval);
            showResults(); 
            return;
        }
        totalTime--;
        let minutes = Math.floor(totalTime / 60);
        let seconds = totalTime % 60;
        
        if(timeLeftDisplay) {
            if(timeLeftDisplay.id === "time-left" || timeLeftDisplay.tagName === "SPAN") {
                timeLeftDisplay.textContent = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
            } else {
                timeLeftDisplay.innerHTML = `⏱️ ${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
            }
        }
    }, 1000);
}

// ==========================================================================
// 6. Render Question Function
// ==========================================================================
function showQuestion() {
    if (activeQuestions.length === 0) return;
    let currentQuestion = activeQuestions[currentQuestionIndex];
    
    if(questionText) {
        if(questionText.tagName === "H2" || questionText.id === "question-text") {
            questionText.textContent = currentQuestion.question;
        } else {
            let heading = questionText.querySelector('h2') || questionText;
            heading.textContent = currentQuestion.question;
        }
    }
    
    if(currentQuestionNum) {
        currentQuestionNum.textContent = `${currentQuestionIndex + 1}/${activeQuestions.length}`;
    }
    
    if(progressBar) {
        let progressPercentage = ((currentQuestionIndex + 1) / activeQuestions.length) * 100;
        progressBar.style.width = `${progressPercentage}%`;
    }
    
    if(prevButton) {
        prevButton.style.visibility = (currentQuestionIndex === 0) ? 'hidden' : 'visible';
    }
    
    if(nextButton) {
        if (isReviewMode && currentQuestionIndex === activeQuestions.length - 1) {
            nextButton.textContent = "Back to Results";
        } else if (currentQuestionIndex === activeQuestions.length - 1) {
            nextButton.textContent = "Finish Quiz";
        } else {
            nextButton.textContent = "Next →";
        }
    }
    
    if(optionsContainer) {
        optionsContainer.innerHTML = '';
        currentQuestion.options.forEach((optionText, index) => {
            const optionDiv = document.createElement('div');
            optionDiv.classList.add('option');
            optionDiv.style.padding = "12px";
            optionDiv.style.margin = "8px 0";
            optionDiv.style.border = "1px solid #ccc";
            optionDiv.style.borderRadius = "5px";
            optionDiv.style.cursor = "pointer";
            optionDiv.textContent = optionText;
            
            if (userAnswers[currentQuestionIndex] !== null || isReviewMode) {
                let savedAnswer = userAnswers[currentQuestionIndex];
                if (index === currentQuestion.correct) {
                    optionDiv.style.backgroundColor = "#28a745";
                    optionDiv.style.color = "white";
                } else if (index === savedAnswer) {
                    optionDiv.style.backgroundColor = "#dc3545";
                    optionDiv.style.color = "white";
                }
            } else {
                optionDiv.addEventListener('click', () => checkAnswer(optionDiv, index));
            }
            optionsContainer.appendChild(optionDiv);
        });
    }
}

// ==========================================================================
// 7. Verification Logic
// ==========================================================================
function checkAnswer(selectedOption, selectedIndex) {
    if (userAnswers[currentQuestionIndex] !== null || isReviewMode) return; 
    
    let currentQuestion = activeQuestions[currentQuestionIndex];
    let correctIndex = currentQuestion.correct;
    userAnswers[currentQuestionIndex] = selectedIndex; 
    
    if (selectedIndex === correctIndex) {
        correctAnswersCount++; 
    } else {
        wrongAnswersCount++; 
    }
    showQuestion();
}

// ==========================================================================
// 8. Display Results Function
// ==========================================================================
function showResults() {
    clearInterval(timerInterval);
    isReviewMode = false;
    
    if(optionsContainer) optionsContainer.style.display = 'none';
    if(nextButton) nextButton.style.display = 'none';
    if(prevButton) prevButton.style.display = 'none';
    if(questionText) questionText.innerHTML = "<h2>Quiz Completed! Check your results below.</h2>";
    
    let totalQuestions = activeQuestions.length;
    let percentage = Math.round((correctAnswersCount / totalQuestions) * 100);
    
    if(totalQElement) totalQElement.textContent = totalQuestions;
    if(correctQElement) correctQElement.textContent = correctAnswersCount;
    if(wrongQElement) wrongQElement.textContent = wrongAnswersCount;
    if(percentageQElement) percentageQElement.textContent = percentage + "%";
    
    if(resultBox) resultBox.style.display = 'block';
}

// ==========================================================================
// 9. Navigation Event Listeners
// ==========================================================================
if(nextButton) {
    nextButton.addEventListener('click', () => {
        if (currentQuestionIndex < activeQuestions.length - 1) {
            currentQuestionIndex++;
            showQuestion();
        } else {
            showResults(); 
        }
    });
}

if(prevButton) {
    prevButton.addEventListener('click', () => {
        if (currentQuestionIndex > 0) {
            currentQuestionIndex--;
            showQuestion();
        }
    });
}

// ==========================================================================
// 10. Action Buttons Event Listeners
// ==========================================================================
if(restartButton) {
    restartButton.addEventListener('click', () => {
        currentQuestionIndex = 0;
        totalTime = INITIAL_TIME;
        correctAnswersCount = 0;
        wrongAnswersCount = 0;
        isReviewMode = false;
        userAnswers = new Array(activeQuestions.length).fill(null);
        
        if(optionsContainer) optionsContainer.style.display = 'block';
        if(nextButton) nextButton.style.display = 'block';
        if(prevButton) prevButton.style.display = 'block';
        if(resultBox) resultBox.style.display = 'none';
        
        startTimer();
        showQuestion();
    });
}

if(reviewButton) {
    reviewButton.addEventListener('click', () => {
        isReviewMode = true;
        currentQuestionIndex = 0; 
        if(optionsContainer) optionsContainer.style.display = 'block';
        if(nextButton) nextButton.style.display = 'block';
        if(prevButton) prevButton.style.display = 'block';
        if(resultBox) resultBox.style.display = 'none';
        showQuestion();
    });
}

function navigateToHome() {
    clearInterval(timerInterval);
    window.location.href = 'index.html'; 
}

if(homeButton) homeButton.addEventListener('click', navigateToHome);
if(resultHomeButton) resultHomeButton.addEventListener('click', navigateToHome);

// ==========================================================================
// 11. Run on Load
// ==========================================================================
// اب بغیر سرور کے لوکل فائل لوڈ ہو گی
loadStaticQuestions();

function toggleMenu() {
    var links = document.querySelector('.nav-links');
    if (links.style.display === "flex") {
        links.style.display = "none";
    } else{
        links.style.display = "flex";
    }
    
}