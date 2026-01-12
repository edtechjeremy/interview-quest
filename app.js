// Interview Quest - Gamified Interview Prep App
// State Management
const state = {
    user: {
        xp: 0,
        level: 1,
        levelTitle: 'Rookie',
        streak: 0,
        lastPracticeDate: null,
        badges: []
    },
    progress: {
        behavioral: { completed: [], total: 15, nextIndex: 0 },
        technical: { completed: [], total: 20, nextIndex: 0 },
        situational: { completed: [], total: 12, nextIndex: 0 },
        strengths: { completed: [], total: 10, nextIndex: 0 }
    },
    currentLesson: {
        category: null,
        questions: [],
        currentIndex: 0,
        xpEarned: 0,
        showingHelp: false
    },
    ui: {
        currentScreen: 'home'
    }
};

// Level titles
const LEVEL_TITLES = [
    'Rookie', 'Novice', 'Learner', 'Practitioner', 'Skilled',
    'Experienced', 'Expert', 'Master', 'Legend', 'Champion'
];

// Badge definitions
const BADGES = {
    'first-steps': {
        id: 'first-steps',
        name: 'First Steps',
        description: 'Answered your first question!',
        icon: '👟',
        condition: (state) => getTotalAnswered() >= 1
    },
    'getting-started': {
        id: 'getting-started',
        name: 'Getting Started',
        description: 'Answered 10 questions',
        icon: '🌟',
        condition: (state) => getTotalAnswered() >= 10
    },
    'dedicated-learner': {
        id: 'dedicated-learner',
        name: 'Dedicated Learner',
        description: 'Answered 50 questions',
        icon: '📚',
        condition: (state) => getTotalAnswered() >= 50
    },
    'hot-streak': {
        id: 'hot-streak',
        name: 'Hot Streak',
        description: 'Practiced 3 days in a row',
        icon: '🔥',
        condition: (state) => state.user.streak >= 3
    },
    'dedicated': {
        id: 'dedicated',
        name: 'Dedicated',
        description: 'Practiced 7 days in a row',
        icon: '💯',
        condition: (state) => state.user.streak >= 7
    },
    'unstoppable': {
        id: 'unstoppable',
        name: 'Unstoppable',
        description: 'Practiced 30 days in a row',
        icon: '🏆',
        condition: (state) => state.user.streak >= 30
    },
    'night-owl': {
        id: 'night-owl',
        name: 'Night Owl',
        description: 'Practiced after 9 PM',
        icon: '🦉',
        condition: (state) => new Date().getHours() >= 21
    },
    'early-bird': {
        id: 'early-bird',
        name: 'Early Bird',
        description: 'Practiced before 8 AM',
        icon: '🐦',
        condition: (state) => new Date().getHours() < 8
    },
    'behavioral-master': {
        id: 'behavioral-master',
        name: 'Behavioral Master',
        description: 'Completed all behavioral questions',
        icon: '💬',
        condition: (state) => state.progress.behavioral.completed.length >= state.progress.behavioral.total
    },
    'technical-expert': {
        id: 'technical-expert',
        name: 'Technical Expert',
        description: 'Completed all technical questions',
        icon: '💻',
        condition: (state) => state.progress.technical.completed.length >= state.progress.technical.total
    },
    'situational-pro': {
        id: 'situational-pro',
        name: 'Situational Pro',
        description: 'Completed all situational questions',
        icon: '🎭',
        condition: (state) => state.progress.situational.completed.length >= state.progress.situational.total
    },
    'strengths-specialist': {
        id: 'strengths-specialist',
        name: 'Strengths Specialist',
        description: 'Completed all strengths questions',
        icon: '⭐',
        condition: (state) => state.progress.strengths.completed.length >= state.progress.strengths.total
    }
};

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    init();
});

function init() {
    // Enable sound on first user interaction
    document.body.addEventListener('click', () => soundEngine.enable(), { once: true });

    loadStateFromStorage();
    migrateOldData();
    updateStreakStatus();
    renderHomeScreen();
    attachEventListeners();
    checkMidnightWarning();
}

// Event Listeners
function attachEventListeners() {
    // Category cards
    document.querySelectorAll('.lesson-card').forEach(card => {
        card.addEventListener('click', (e) => {
            const category = e.currentTarget.dataset.category;
            soundEngine.playClick();
            startLesson(category);
        });
    });

    // Lesson screen buttons
    document.getElementById('back-button').addEventListener('click', () => {
        soundEngine.playClick();
        showScreen('home');
    });

    // Multiple choice questions - no need for got-it/need-help buttons

    // Complete screen
    document.getElementById('btn-home').addEventListener('click', () => {
        soundEngine.playClick();
        showScreen('home');
    });

    // Modal close buttons
    document.getElementById('btn-level-close').addEventListener('click', () => {
        soundEngine.playClick();
        document.getElementById('level-up-modal').classList.remove('show');
    });

    document.getElementById('btn-badge-close').addEventListener('click', () => {
        soundEngine.playClick();
        document.getElementById('badge-modal').classList.remove('show');
    });

    // Badge grid items
    document.addEventListener('click', (e) => {
        const badgeItem = e.target.closest('.badge-item');
        if (badgeItem && badgeItem.classList.contains('unlocked')) {
            soundEngine.playClick();
            showBadgeDetail(badgeItem.dataset.badgeId);
        }
    });
}

// Screen Management
function showScreen(screenName) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });

    const screen = document.getElementById(`${screenName}-screen`);
    screen.classList.add('active');

    state.ui.currentScreen = screenName;

    if (screenName === 'home') {
        renderHomeScreen();
    }

    soundEngine.playTransition();
}

// Home Screen Rendering
function renderHomeScreen() {
    updateStatsBar();
    updateQuickStats();
    updateCategoryCards();
    renderBadges();
}

function updateStatsBar() {
    // Update streak
    document.querySelector('.streak-count').textContent = state.user.streak;

    // Update level
    document.querySelector('.level-badge').textContent = state.user.levelTitle;

    // Update XP bar
    const xpInLevel = state.user.xp % 100;
    const xpNeeded = 100;
    const percentage = (xpInLevel / xpNeeded) * 100;

    document.querySelector('.xp-bar-fill').style.width = `${percentage}%`;
    document.querySelector('.xp-text').textContent = `${xpInLevel} / ${xpNeeded} XP`;
}

function updateQuickStats() {
    document.getElementById('total-answered').textContent = getTotalAnswered();
    document.getElementById('total-badges').textContent = state.user.badges.length;
    document.getElementById('user-level').textContent = state.user.level;
}

function updateCategoryCards() {
    Object.keys(state.progress).forEach(category => {
        const card = document.querySelector(`.lesson-card[data-category="${category}"]`);
        if (!card) return;

        const completed = state.progress[category].completed.length;
        const total = state.progress[category].total;
        const percentage = (completed / total) * 100;

        // Update progress text
        card.querySelector('.lesson-progress').textContent = `${completed}/${total}`;

        // Update progress ring
        updateProgressRing(card.querySelector('.progress-ring'), percentage);
    });
}

function updateProgressRing(svg, percentage) {
    const circle = svg.querySelector('.progress-ring-fill');
    const radius = 45;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percentage / 100) * circumference;

    circle.style.strokeDashoffset = offset;
}

function renderBadges() {
    const grid = document.getElementById('badge-grid');
    grid.innerHTML = '';

    Object.values(BADGES).forEach(badge => {
        const isUnlocked = state.user.badges.includes(badge.id);

        const badgeEl = document.createElement('div');
        badgeEl.className = `badge-item ${isUnlocked ? 'unlocked' : 'locked'}`;
        badgeEl.dataset.badgeId = badge.id;

        badgeEl.innerHTML = `
            <div class="badge-icon">${badge.icon}</div>
            <div class="badge-title">${badge.name}</div>
        `;

        grid.appendChild(badgeEl);
    });
}

function showBadgeDetail(badgeId) {
    const badge = BADGES[badgeId];
    if (!badge) return;

    document.getElementById('badge-icon-large').textContent = badge.icon;
    document.getElementById('badge-name').textContent = badge.name;
    document.getElementById('badge-description').textContent = badge.description;

    document.getElementById('badge-modal').classList.add('show');
}

// Lesson Flow
function startLesson(category) {
    state.currentLesson.category = category;
    state.currentLesson.currentIndex = 0;
    state.currentLesson.xpEarned = 0;
    state.currentLesson.showingHelp = false;

    // Get next 5 questions
    const allQuestions = questionsDatabase[category];
    const startIndex = state.progress[category].nextIndex;
    const questions = [];

    for (let i = 0; i < 5 && startIndex + i < allQuestions.length; i++) {
        questions.push(allQuestions[startIndex + i]);
    }

    // If less than 5 remaining, wrap around
    if (questions.length < 5) {
        const needed = 5 - questions.length;
        for (let i = 0; i < needed && i < allQuestions.length; i++) {
            questions.push(allQuestions[i]);
        }
    }

    state.currentLesson.questions = questions;

    showScreen('lesson');
    displayCurrentQuestion();

    // Check time-based badges
    checkBadge('night-owl');
    checkBadge('early-bird');
}

function displayCurrentQuestion() {
    const question = state.currentLesson.questions[state.currentLesson.currentIndex];
    const total = state.currentLesson.questions.length;
    const current = state.currentLesson.currentIndex + 1;

    // Update progress bar
    const percentage = (current / total) * 100;
    document.querySelector('.lesson-progress-fill').style.width = `${percentage}%`;
    document.getElementById('current-q').textContent = current;
    document.getElementById('total-q').textContent = total;

    // Update question
    document.getElementById('lesson-category').textContent = state.currentLesson.category;
    document.getElementById('question-text').textContent = question.question;

    // Display multiple choice options
    displayMultipleChoiceOptions(question);

    // Reset state
    state.currentLesson.showingHelp = false;
    state.currentLesson.selectedAnswer = null;
}

function displayMultipleChoiceOptions(question) {
    const container = document.querySelector('.action-buttons');
    container.innerHTML = '';

    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-button';
        button.textContent = option;
        button.dataset.index = index;
        button.addEventListener('click', () => handleAnswerSelect(index));
        container.appendChild(button);
    });
}

function handleAnswerSelect(selectedIndex) {
    // Prevent multiple selections
    if (state.currentLesson.selectedAnswer !== null) return;

    state.currentLesson.selectedAnswer = selectedIndex;
    const question = state.currentLesson.questions[state.currentLesson.currentIndex];
    const isCorrect = selectedIndex === question.correct;

    // Get all option buttons
    const buttons = document.querySelectorAll('.option-button');

    // Mark the selected answer
    buttons[selectedIndex].classList.add(isCorrect ? 'correct' : 'incorrect');

    // Show the correct answer if they were wrong
    if (!isCorrect) {
        buttons[question.correct].classList.add('correct');
        soundEngine.playWarning();
    } else {
        soundEngine.playSuccess();
        triggerConfetti();
    }

    // Disable all buttons
    buttons.forEach(btn => btn.disabled = true);

    // Show explanation
    showExplanation(question.explanation, isCorrect);

    // Award XP
    const xpAmount = isCorrect ? 15 : 5;
    awardXP(xpAmount);
    markQuestionComplete(question.id);
    showXPPopup(`+${xpAmount} XP`);

    // Auto advance after showing explanation
    setTimeout(() => {
        advanceToNext();
    }, 3000);
}

function showExplanation(explanation, isCorrect) {
    const helpPanel = document.getElementById('help-panel');
    const hintSection = helpPanel.querySelector('.hint-section');
    const sampleSection = helpPanel.querySelector('.sample-section');

    // Hide hint section, show explanation in sample section
    hintSection.style.display = 'none';
    sampleSection.style.display = 'block';

    sampleSection.querySelector('h4').textContent = isCorrect ? '✅ Correct!' : '📚 Learn:';
    sampleSection.querySelector('.sample-text').textContent = explanation;

    helpPanel.classList.add('show');

    // Hide continue button since we auto-advance
    document.getElementById('btn-continue').style.display = 'none';
}

function hideExplanation() {
    const helpPanel = document.getElementById('help-panel');
    helpPanel.classList.remove('show');

    // Reset visibility
    helpPanel.querySelector('.hint-section').style.display = 'block';
    helpPanel.querySelector('.sample-section').style.display = 'block';
    document.getElementById('btn-continue').style.display = 'block';
}

function advanceToNext() {
    hideExplanation();
    state.currentLesson.currentIndex++;

    if (state.currentLesson.currentIndex >= state.currentLesson.questions.length) {
        completeLesson();
    } else {
        displayCurrentQuestion();
    }
}

function completeLesson() {
    soundEngine.playLessonComplete();

    // Update next index for category
    const category = state.currentLesson.category;
    state.progress[category].nextIndex = (state.progress[category].nextIndex + 5) % questionsDatabase[category].length;

    // Check for new badges
    const newBadges = checkAllBadges();

    // Update complete screen
    document.getElementById('session-xp').textContent = state.currentLesson.xpEarned;
    document.getElementById('session-questions').textContent = `${state.currentLesson.questions.length}/${state.currentLesson.questions.length}`;

    // Show new badges
    const newBadgesContainer = document.getElementById('new-badges');
    if (newBadges.length > 0) {
        newBadgesContainer.innerHTML = `
            <h3 style="margin-bottom: 16px; font-size: 1.2rem;">New Achievements! 🎉</h3>
            <div style="display: flex; gap: 16px; justify-content: center; flex-wrap: wrap;">
                ${newBadges.map(badge => `
                    <div style="text-align: center;">
                        <div style="font-size: 3rem;">${badge.icon}</div>
                        <div style="font-size: 0.9rem; font-weight: 600;">${badge.name}</div>
                    </div>
                `).join('')}
            </div>
        `;
    } else {
        newBadgesContainer.innerHTML = '';
    }

    saveStateToStorage();
    showScreen('complete');
    triggerConfetti();
}

// Question Progress
function markQuestionComplete(questionId) {
    const category = state.currentLesson.category;

    if (!state.progress[category].completed.includes(questionId)) {
        state.progress[category].completed.push(questionId);
    }

    // Update streak on first question of the day
    const today = new Date().toDateString();
    if (state.user.lastPracticeDate !== today) {
        state.user.streak++;
        state.user.lastPracticeDate = today;
        soundEngine.playStreakFire();

        // Animate streak display
        document.querySelector('.streak-display').style.animation = 'none';
        setTimeout(() => {
            document.querySelector('.streak-display').style.animation = '';
        }, 10);
    }
}

function getTotalAnswered() {
    return Object.values(state.progress).reduce((sum, cat) => sum + cat.completed.length, 0);
}

// XP and Leveling
function awardXP(amount) {
    state.user.xp += amount;
    state.currentLesson.xpEarned += amount;

    const newLevel = Math.floor(state.user.xp / 100) + 1;

    if (newLevel > state.user.level) {
        state.user.level = newLevel;
        state.user.levelTitle = LEVEL_TITLES[Math.min(newLevel - 1, LEVEL_TITLES.length - 1)];
        showLevelUpModal();
    }

    updateStatsBar();
    soundEngine.playXPGain();
}

function showLevelUpModal() {
    soundEngine.playLevelUp();

    document.getElementById('new-level').textContent = `Level ${state.user.level}`;
    document.getElementById('new-level-title').textContent = state.user.levelTitle;

    document.getElementById('level-up-modal').classList.add('show');
    triggerConfetti();
}

// Badge System
function checkBadge(badgeId) {
    const badge = BADGES[badgeId];
    if (!badge) return false;

    if (!state.user.badges.includes(badgeId) && badge.condition(state)) {
        state.user.badges.push(badgeId);
        soundEngine.playBadgeUnlock();
        return badge;
    }

    return false;
}

function checkAllBadges() {
    const newBadges = [];

    Object.values(BADGES).forEach(badge => {
        const unlocked = checkBadge(badge.id);
        if (unlocked) {
            newBadges.push(unlocked);
        }
    });

    return newBadges;
}

// Streak Management
function updateStreakStatus() {
    if (!state.user.lastPracticeDate) return;

    const lastDate = new Date(state.user.lastPracticeDate);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    lastDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
    yesterday.setHours(0, 0, 0, 0);

    const lastDateStr = lastDate.toDateString();
    const todayStr = today.toDateString();
    const yesterdayStr = yesterday.toDateString();

    if (lastDateStr !== todayStr && lastDateStr !== yesterdayStr) {
        // Streak broken
        state.user.streak = 0;
        state.user.lastPracticeDate = null;
    }
}

function checkMidnightWarning() {
    const hour = new Date().getHours();
    const today = new Date().toDateString();

    if (hour >= 21 && state.user.lastPracticeDate !== today && state.user.streak > 0) {
        // Show warning toast
        setTimeout(() => {
            showToast("Don't break your streak! Practice before midnight 🔥");
            soundEngine.playWarning();
        }, 2000);
    }
}

// Animations
function showXPPopup(text) {
    const popup = document.getElementById('xp-popup');
    popup.textContent = text;
    popup.classList.add('show');

    setTimeout(() => {
        popup.classList.remove('show');
    }, 1500);
}

function triggerConfetti() {
    if (typeof confetti === 'undefined') return;

    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#58CC02', '#1CB0F6', '#FFC800', '#FF4B4B', '#CE82FF']
    });
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        bottom: 80px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(0, 0, 0, 0.9);
        color: white;
        padding: 12px 24px;
        border-radius: 24px;
        font-weight: 600;
        z-index: 10001;
        animation: slideUp 0.3s ease;
    `;
    toast.textContent = message;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideDown 0.3s ease';
        setTimeout(() => document.body.removeChild(toast), 300);
    }, 3000);
}

// Storage
function saveStateToStorage() {
    try {
        localStorage.setItem('interviewQuestState', JSON.stringify({
            user: state.user,
            progress: state.progress
        }));
    } catch (e) {
        console.error('Failed to save state:', e);
    }
}

function loadStateFromStorage() {
    try {
        const saved = localStorage.getItem('interviewQuestState');
        if (saved) {
            const data = JSON.parse(saved);
            state.user = { ...state.user, ...data.user };
            state.progress = { ...state.progress, ...data.progress };
        }
    } catch (e) {
        console.error('Failed to load state:', e);
    }
}

function migrateOldData() {
    const oldKey = 'interviewPrepProgress';
    const oldData = localStorage.getItem(oldKey);

    if (!oldData) return;

    try {
        const old = JSON.parse(oldData);

        // Migrate streak
        state.user.streak = old.streak || 0;

        // Migrate completed questions
        if (old.categoryProgress) {
            Object.keys(old.categoryProgress).forEach(category => {
                if (state.progress[category]) {
                    state.progress[category].completed = old.categoryProgress[category] || [];
                    state.progress[category].nextIndex = state.progress[category].completed.length % questionsDatabase[category].length;
                }
            });
        }

        // Award retroactive XP
        const totalCompleted = getTotalAnswered();
        state.user.xp = totalCompleted * 10;
        state.user.level = Math.floor(state.user.xp / 100) + 1;
        state.user.levelTitle = LEVEL_TITLES[Math.min(state.user.level - 1, LEVEL_TITLES.length - 1)];

        // Migrate last practice date
        if (old.sessions && old.sessions.length > 0) {
            state.user.lastPracticeDate = new Date(old.sessions[0].date).toDateString();
        }

        // Save in new format
        saveStateToStorage();

        // Remove old data
        localStorage.removeItem(oldKey);

        console.log('Data migrated successfully!');
        showToast('Welcome back! Your progress has been upgraded 🎉');

    } catch (e) {
        console.error('Migration failed:', e);
    }
}

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideUp {
        from { opacity: 0; transform: translate(-50%, 20px); }
        to { opacity: 1; transform: translate(-50%, 0); }
    }
    @keyframes slideDown {
        from { opacity: 1; transform: translate(-50%, 0); }
        to { opacity: 0; transform: translate(-50%, 20px); }
    }
`;
document.head.appendChild(style);

// Add SVG gradient definition for progress rings
const svgDefs = `
    <svg style="width: 0; height: 0; position: absolute;">
        <defs>
            <linearGradient id="progress-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#58CC02" />
                <stop offset="100%" stop-color="#1CB0F6" />
            </linearGradient>
        </defs>
    </svg>
`;
document.body.insertAdjacentHTML('afterbegin', svgDefs);
