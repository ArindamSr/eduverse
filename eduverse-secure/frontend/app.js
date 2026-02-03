import { initPwa } from "./js/pwa.js";
import { apiFetch, callGeminiAPI, callImagen } from "./js/api.js";
import { initAuth } from "./js/auth.js";

initPwa();

// This connects the main library so the table plugin can find it
if (window.jspdf) {
    window.jsPDF = window.jspdf.jsPDF;
}

document.addEventListener('DOMContentLoaded', async () => {
    await initAuth();
            const { jsPDF } = window.jspdf;
            pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.worker.min.js`;

            // --- DOM Elements ---
            const $ = (selector) => document.getElementById(selector);
            // Main App
            const loginWrapper = $('login-wrapper'), mainApp = $('main-app'), knowledgeHubScreen = $('knowledge-hub-screen'), studentHelperScreen = $('student-helper-screen');
            const profileSetupModal = $('profile-setup-modal'), profileSetupForm = $('profile-setup-form'), themeToggle = $('theme-toggle');
            const knowledgeHubBtn = $('knowledge-hub-btn'), studentHelperBtn = $('student-helper-btn'), studentHelperLabel = $('student-helper-label'), searchForm = $('search-form');
            const searchInput = $('search-input'), searchButton = $('search-button'), searchResult = $('search-result'), cancelButton = $('cancel-button');
            const exportSearchPdfBtn = $('export-search-pdf-btn');
            const deepInsightSection = $('deep-insight-section'), exportInsightBtn = $('export-insight-btn');
            const logoutBtn = $('logout-btn');
            const tourOverlay = $('tour-overlay'), tourCard = $('tour-card'), tourTitle = $('tour-title'), tourBody = $('tour-body');
            const tourSkip = $('tour-skip'), tourNext = $('tour-next');
            
            // Knowledge Hub
            const backToMainBtnKH = $('back-to-main-btn-kh');
            const conceptHeader = $('concept-header'), conceptContent = $('concept-content'), conceptForm = $('concept-form');
            const conceptInput = $('concept-input'), conceptButton = $('concept-button'), conceptResult = $('concept-result');
            const visualizeBtn = $('visualize-btn');
            const diagramSection = $('diagram-section'), diagramHeader = $('diagram-header'), diagramContent = $('diagram-content');
            const diagramForm = $('diagram-form'), diagramInput = $('diagram-input'), diagramButton = $('diagram-button'), diagramOutput = $('diagram-output');
            const edutubeHeader = $('edutube-header'), edutubeContent = $('edutube-content'), edutubeForm = $('edutube-form');
            const edutubeInput = $('edutube-input'), edutubeButton = $('edutube-button'), edutubeOutput = $('edutube-output');
            const edutubeFilters = $('edutube-filters');
            const questionHeader = $('question-header'), questionContent = $('question-content'), questionForm = $('question-form');
            const questionButton = $('question-button'), questionResult = $('question-result'), exportPdfBtn = $('export-pdf-btn');
            const checkAnswerBtn = $('check-answer-btn'), boardExamOptions = $('board-exam-options'), blueprintUpload = $('q-blueprint-upload');
            const qTabManual = $('q-tab-manual'), qTabBlueprint = $('q-tab-blueprint');
            const qManualSection = $('q-manual-section'), qBlueprintSection = $('q-blueprint-section');
            const notesHeader = $('notes-header'), notesContent = $('notes-content'), notesPdfUpload = $('notes-pdf-upload');
            const notesPdfStatus = $('notes-pdf-status'), notesButtons = $('notes-buttons'), notesResult = $('notes-result');
            const exportNotesPdfBtn = $('export-notes-pdf-btn');

            // Student Helper
            const backToMainBtnSH = $('back-to-main-btn-sh'), studentHelperTitle = $('student-helper-title');
            const evalHeader = $('eval-header'), evalContent = $('eval-content'), evalForm = $('eval-form'), evalResult = $('eval-result');
            const evalContextDisplay = $('eval-context-display'), evalButton = $('eval-button');
            const evalTabPdf = $('eval-tab-pdf'), evalTabNormal = $('eval-tab-normal'), evalTabBlueprint = $('eval-tab-blueprint');
            const evalPdfSection = $('eval-pdf-section'), evalNormalSection = $('eval-normal-section'), evalBlueprintSection = $('eval-blueprint-section');
            const evalPdfUpload = $('eval-pdf-upload'), evalPdfUploadContainer = $('eval-pdf-upload-container'), evalBlueprintUpload = $('eval-blueprint-upload');
            const schedulerHeader = $('scheduler-header'), schedulerContent = $('scheduler-content'), schedulerOutput = $('scheduler-output');
            const schedulerTabRegular = $('scheduler-tab-regular'), schedulerTabExam = $('scheduler-tab-exam');
            const regularSchedulerForm = $('regular-scheduler-form'), examSchedulerForm = $('exam-scheduler-form');
            const rsButton = $('rs-button'), esButton = $('es-button');
            const stressCalcHeader = $('stress-calc-header'), stressCalcContent = $('stress-calc-content');
            const stressStep1 = $('stress-step1-camera'), stressStep2 = $('stress-step2-questions'), stressStep3 = $('stress-step3-result');
            const startCameraBtn = $('start-camera-btn'), captureFaceBtn = $('capture-face-btn');
            const cameraFeed = $('camera-feed'), faceCanvas = $('face-canvas'), cameraPlaceholder = $('camera-placeholder');
            const stressQuestionForm = $('stress-step2-questions'), calculateStressBtn = $('calculate-stress-btn');
            const postEvalStressModal = $('post-eval-stress-modal'), analyzeStressYesBtn = $('analyze-stress-yes-btn'), analyzeStressNoBtn = $('analyze-stress-no-btn');
            const stressCalcAfterEval = $('stress-calc-after-eval'), postEvalStressForm = $('post-eval-stress-form'), postEvalStressBtn = $('post-eval-stress-btn'), postEvalStressResult = $('post-eval-stress-result');
            const focusHeader = $('focus-header'), focusContent = $('focus-content');
            const focusVideo = $('focus-video'), focusStartBtn = $('focus-start-btn'), focusPauseBtn = $('focus-pause-btn'), focusEndBtn = $('focus-end-btn');
            const focusIndicator = $('focus-indicator'), focusStatusText = $('focus-status-text'), focusReasonText = $('focus-reason-text');
            const focusTimeEl = $('focus-time'), focusDistractionTimeEl = $('focus-distraction-time'), focusScoreEl = $('focus-score');
            const focusSummary = $('focus-summary'), focusStrictToggle = $('focus-strict-toggle'), focusFullscreenToggle = $('focus-fullscreen-toggle');
            const focusOverlayText = $('focus-overlay-text');
            const focusAiToggle = $('focus-ai-toggle'), focusAiStatus = $('focus-ai-status'), focusAiTip = $('focus-ai-tip');
            const focusCalibrateBtn = $('focus-calibrate-btn');
            // NASA Modal
            const nasaCard = $('nasa-card'), nasaModal = $('nasa-modal'), closeModalBtn = $('close-modal-btn');
            // Idol Chat Elements
            const chatBubble = $('chat-bubble');
            const idolChatWindow = $('idol-chat-window');
            const closeIdolChat = $('close-idol-chat');
            const idolChatMessages = $('idol-chat-messages');
            const idolChatInput = $('idol-chat-input');
            const idolSendBtn = $('idol-send-btn');
            const idolChatInputArea = $('idol-chat-input-area');
            const idolHeaderTitle = $('idol-header-title');
            const idolTypingIndicator = $('idol-typing-indicator');
            const idolTypingIndicatorText = $('idol-typing-indicator-text');
            
            // --- API & State ---\nconst VOICE_ID = '21m00Tcm4TlvDq8ikWAM'; // Default voice ID (Rachel).

            const NEWS_FEED_URL = 'https://api.rss2json.com/v1/api.json?rss_url=https%3A%2F%2Fwww.sciencedaily.com%2Frss%2Ftop%2Fscience.xml';
             const YOUTUBE_CHANNELS = {
                'All': null, 'Ritik Sir': 'UCvc7GHr7u6l7Af4t78z790A', 'Samridhi Mam': 'UC4nQ8UaXT6ar_CcpDH0Hreg', 'DSR': 'UCFYE2GR8F1YlKLQ3F7bvY9Q',
                'Prashant Kirad': 'UC4rZpoEdeFLF4x9walsyoSw', 'PW': 'UCphU2bAGmw304CFAzy0Enuw', 'Alakh Pandey': 'UCFLdnJ7lV_s64MKTXNGp-EQ',
                'Udaan': 'UCYlQPz_ONrXppNXZ89P3zyQ', 'Neev': 'UCVs9oKvZbUe0Mq9zBL62ZSw', 'Uday': 'UCQCflB1jT0LitJ6NX9K9bzA'
            };
            const YOUTUBE_PREFERRED_CHANNELS = Object.values(YOUTUBE_CHANNELS).filter(Boolean);

            // App State
            
            // --- Firebase Setup ---
            const firebaseConfig = {
                apiKey: "AIzaSyA5QAkhl1M4InLsR4BxYL3f2FkEFuJ1aYg",
                authDomain: "rcb-l1735jr1.firebaseapp.com",
                projectId: "rcb-l1735jr1"
            };
            firebase.initializeApp(firebaseConfig);
            const auth = firebase.auth();
            const googleProvider = new firebase.auth.GoogleAuthProvider();

            // Track current logged-in user for auto-save
            let currentUser = null;
           
            let fullNasaData = null, abortController = null, lastConceptTopic = '', selectedChannelId = null, lastQuestionPaperData = {}, evaluationContext = null;
            let stressAnalysisData = { facial: null };
            let lastEvaluationContext = null;
            let userStats = { questionPapers: 0, copyEvaluations: 0, stressScores: [] };
            let chapterText = null; // State for AI Notes Maker

            // Idol Chat State
            let idolName = '';
            let idolChatHistory = [];
            let isAwaitingIdolResponse = false;
            let isChatInitialized = false;
            const idolCannedResponses = [
                "That's a very interesting thought. Tell me more.",
                "I've often pondered that myself. What's your perspective?",
                "Remember, every great achievement starts with a single step. Keep going.",
                "That reminds me of a challenge I once faced... and I learned that persistence is key.",
                "Focus on your goals, and don't let anyone tell you it's impossible.",
                "How does that relate to your current studies? Let's try to connect the dots.",
                "A fascinating question. It requires deep thought. What are your initial ideas?",
                "Keep that curiosity alive. It is your greatest asset as a learner.",
                "I believe in your potential. Never, ever forget that.",
                "Let's break that down. What's the very first step we can take to understand it better?",
                "Failure is not the opposite of success; it's part of it. What did you learn from your last attempt?",
                "A brilliant question! It shows you're thinking critically."
            ];

            // Daily Quotes Database for Famous Personalities
            const idolQuotes = {
                'Albert Einstein': [
                    "Life is like riding a bicycle. To keep your balance, you must keep moving.",
                    "In the middle of difficulty lies opportunity.",
                    "Imagination is more important than knowledge. Knowledge is limited; imagination encircles the world.",
                    "The only source of knowledge is experience.",
                    "Strive not for success, but for worthiness of success.",
                    "Great spirits have always encountered violent opposition from mediocre minds.",
                    "You don't have to see the whole staircase, just take the first step.",
                    "The important thing is not to stop questioning. Curiosity has its own reason for existing."
                ],
                'Steve Jobs': [
                    "The only way to do great work is to love what you do.",
                    "Innovation distinguishes between a leader and a follower.",
                    "Don't let the noise of others' opinions drown out your inner voice.",
                    "Your work is going to fill a large part of your life. Make it meaningful.",
                    "The intersection of technology and humanity will solve the biggest problems.",
                    "Quality is more important than quantity.",
                    "Stay hungry, stay foolish.",
                    "One more thing... Life can be much broader. You just have to embrace it."
                ],
                'Marie Curie': [
                    "Life is not easy for any of us. But what of that? We must have perseverance and above all confidence in ourselves.",
                    "Nothing in life is to be feared; it is only to be understood. Now is the time to understand more, so that we may fear less.",
                    "Be less curious about people and more curious about ideas.",
                    "I was taught that the way of progress was neither swift nor easy.",
                    "Life is not something you live through, it is something that lives through you.",
                    "You cannot hope to build a better world without improving the individuals. To that end, each of us must work for his own improvement.",
                    "I'd like to live as a human being and not as a sort of machine.",
                    "I persist, therefore I am!"
                ],
                'Nikola Tesla': [
                    "The present is theirs; the future, for which I really worked, is mine.",
                    "If you wish to understand the universe, think of energy, frequency and vibration.",
                    "I believe that nothing can be more interesting or important than the development of new instrumentalities and new methods.",
                    "The present is theirs; the future, for which I really worked, is mine.",
                    "All that is necessary to convince me of the reality of anything is to find out if it is useful.",
                    "My brain is only a receiver. In the universe there is a core from which we obtain knowledge, strength, and inspiration.",
                    "I have not failed. I've just found 10,000 ways that won't work."
                ],
                'Oprah Winfrey': [
                    "The biggest adventure you can take is to live the life of your dreams.",
                    "You get in life what you have the courage to ask for.",
                    "Turn your wounds into wisdom.",
                    "The most important thing is that you show up fully as yourself.",
                    "I know for sure that what we dwell on is who we become.",
                    "You are responsible for your life. Don't blame other people.",
                    "The biggest discovery of my generation is that human beings can alter their lives by altering their mindsets.",
                    "Think like a queen. A queen is not afraid to fail."
                ],
                'Bill Gates': [
                    "Success is a lousy teacher. It seduces smart people into thinking they can't lose.",
                    "Your school may try to teach you that success is about acquiring things, but it's really about contributing.",
                    "If you are born poor it's not your mistake, but if you die poor it's your mistake.",
                    "Don't compare yourself with anyone in this world. If you do so, you are insulting yourself.",
                    "The world won't care about your self-esteem. The world will expect you to accomplish something before you feel good about yourself.",
                    "A great education: one that is accessible to everyone.",
                    "Capital allocation is the most important job of a CEO.",
                    "Be nice to nerds. Chances are you'll end up working for one."
                ],
                'Elon Musk': [
                    "When something is important enough, you do it even if the odds are not in your favor.",
                    "First principles thinking: Rather than reasoning by analogy, we should reduce things down to basic principles.",
                    "I would like to die on Mars. Just not on impact.",
                    "Work like hell. I mean you just have to put in 80-100 hour weeks every week.",
                    "Some people don't like change, but you need to embrace change if the alternative is disaster.",
                    "The first step is to establish that something is possible; then probability will follow.",
                    "It's important to work hard and also think intelligently.",
                    "I think it is possible for ordinary people to choose to be extraordinary."
                ],
                'Serena Williams': [
                    "I realize that if I don't put the same energy and effort into my relationships as I do into my tennis, they won't flourish.",
                    "Do the best you can on every single day without complaining or making excuses.",
                    "I'm here to play tennis. I'm not here to make friends.",
                    "I really think a champion is defined not by their wins but by how they can come back to overcome a defeat.",
                    "There is always something to work on, always room to improve.",
                    "I feel like I have won a lot, but I still have that hunger for more wins and success.",
                    "No matter who you are, you only get one life, so just live it and don't stay in the world too long.",
                    "I just enjoy the journey, and I accept every challenge."
                ],
                'Malala Yousafzai': [
                    "We realize the importance of our voices only when we are silenced.",
                    "I raise up my voice-not to shout but to speak for those without a voice.",
                    "We cannot succeed when half of us are held back.",
                    "Education is the most powerful weapon which you can use to change the world.",
                    "We can't all succeed when half of us are held back.",
                    "It is easy to blame the rifles and the bullets, but it is up to us to change the world.",
                    "I want to inspire people to achieve their dreams and success.",
                    "Think for yourself and let others enjoy the privilege of doing so."
                ],
                'default': [
                    "Success is not final, failure is not fatal: it is the courage to continue that counts.",
                    "The future belongs to those who believe in the beauty of their dreams.",
                    "It does not matter how slowly you go as long as you do not stop.",
                    "Everything you want is on the other side of fear.",
                    "Believe you can and you're halfway there.",
                    "The only impossible journey is the one you never begin.",
                    "Your limitation-it's only your imagination.",
                    "Great things never come from comfort zones.",
                    "Success is walking from failure to failure with no loss of enthusiasm.",
                    "The key to success is to focus on goals, not obstacles."
                ]
            };

            // Function to get today's quote
            function getTodayQuote() {
                const user = JSON.parse(localStorage.getItem('eduverseStudent')) || JSON.parse(localStorage.getItem('userData'));
                let idol = user?.idol || 'default';
                
                // Ensure idol name is properly cased
                const quotes = idolQuotes[idol] || idolQuotes['default'];
                
                // Use date-based selection to ensure same quote all day
                const today = new Date();
                const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 86400000);
                const quoteIndex = dayOfYear % quotes.length;
                
                return {
                    text: quotes[quoteIndex],
                    idol: idol,
                    date: today.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
                };
            }

            // Function to initialize and display daily quote
            function initializeDailyQuote() {
                try {
                    const quote = getTodayQuote();
                    document.getElementById('idol-name-quote').textContent = quote.idol;
                    document.getElementById('quote-text').textContent = quote.text;
                    document.getElementById('update-time').textContent = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
                    
                    // Store in localStorage to prevent multiple API calls
                    localStorage.setItem('dailyQuote', JSON.stringify({
                        ...quote,
                        timestamp: new Date().getTime()
                    }));
                } catch (error) {
                    console.error('Error loading daily quote:', error);
                }
            }

            // Function to refresh quote (shows new quote on button click)
            function refreshQuote() {
                const user = JSON.parse(localStorage.getItem('eduverseStudent')) || JSON.parse(localStorage.getItem('userData'));
                let idol = user?.idol || 'default';
                const quotes = idolQuotes[idol] || idolQuotes['default'];
                
                // Random quote from the idol
                const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
                
                document.getElementById('quote-text').textContent = randomQuote;
                document.getElementById('idol-name-quote').textContent = idol;
                document.getElementById('update-time').textContent = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
            }

            // Add event listener for refresh button
            document.addEventListener('DOMContentLoaded', async () => {
    await initAuth();
                const refreshBtn = document.getElementById('refresh-quote-btn');
                if (refreshBtn) {
                    refreshBtn.addEventListener('click', refreshQuote);
                }
            });
            
            const init = () => {
                const savedTheme = localStorage.getItem('theme');
                if (savedTheme === 'dark') {
                    document.documentElement.classList.add('dark');
                    themeToggle.checked = true;
                }
                
                // Listen for Auth State Changes
                auth.onAuthStateChanged(user => {
                    if (user) {
                        // User is signed in.
                        currentUser = user; // Track current user for auto-save
                        showLoggedInState(user);
                        
                        // Check if we have extended profile data in localStorage
                        const localData = JSON.parse(localStorage.getItem('userData'));
                        
                        if (localData && localData.class && localData.idol) {
                            // We have everything, show main app
                            // Merge Firebase data with local data to ensure PFP/Name are fresh
                            const mergedUser = {
                                ...localData,
                                name: user.displayName,
                                email: user.email,
                                pfp: user.photoURL || localData.pfp
                            };
                            localStorage.setItem('userData', JSON.stringify(mergedUser));
                            
                            // Register user on backend if first time
                            registerUserOnBackend(user);
                            
                            // Auto-redirect to main app
                            displayMainApp(mergedUser);
                        } else {
                            // Missing Class/Idol - Show Profile Setup
                            // We stay on the login screen but show the "Continue" button which triggers the modal
                            $('continue-button').classList.remove('hidden');
                            $('login-button').classList.add('hidden');
                            
                            // Or auto-trigger the modal
                            profileSetupModal.classList.remove('hidden');
                        }
                    } else {
                        // User is signed out.
                        currentUser = null; // Clear current user
                        showLoggedOutState();
                    }
                });
                
                createChannelFilters();
                switchEvalTab('pdf'); 
                switchSchedulerTab('regular');
                switchQuestionGenTab('manual');
            };

            const displayMainApp = (user) => {
                $('main-pfp').src = user.pfp;
                $('welcome-message').textContent = `Welcome, ${user.name}!`;
                if (studentHelperLabel) studentHelperLabel.textContent = `${user.name}'s Helper`;
                loginWrapper.style.display = 'none'; // Hide login screen
                navigateTo('main');
                fetchNasaApod();
                fetchNewsFeed();
                loadUserStats();
                updateDeepInsightUI();
                initializeDailyQuote();
                chatBubble.classList.remove('hidden'); // Show chat bubble on login
                maybeStartTour();
            };

            const navigateTo = (screen) => {
                mainApp.style.display = screen === 'main' ? 'block' : 'none';
                knowledgeHubScreen.style.display = screen === 'kh' ? 'block' : 'none';
                studentHelperScreen.style.display = screen === 'sh' ? 'block' : 'none';
                if (screen === 'sh') {
                    const user = JSON.parse(localStorage.getItem('userData'));
                    if(user) studentHelperTitle.textContent = `${user.name}'s Helper`;
                }
            };

            // --- Login UI Logic ---
            const showLoggedInState = (user) => {
                $('user-name').textContent = user.displayName;
                $('user-email').textContent = user.email;
                $('user-photo').src = user.photoURL || `https://api.dicebear.com/7.x/bottts/svg?seed=${user.uid}`;
                
                $('user-details').classList.remove('hidden');
                $('welcome-text').textContent = "Welcome Back!";
                $('login-button').classList.add('hidden');
                $('logout-button-clay').classList.remove('hidden');
            };

            const showLoggedOutState = () => {
                $('user-details').classList.add('hidden');
                $('welcome-text').textContent = "Welcome to EduVerse";
                $('login-button').classList.remove('hidden');
                $('continue-button').classList.add('hidden');
                $('logout-button-clay').classList.add('hidden');
                
                loginWrapper.style.display = 'flex';
                mainApp.style.display = 'none';
                chatBubble.classList.add('hidden');
                if (tourOverlay) tourOverlay.classList.remove('active');
                clearTourHighlight();
            };

            // --- Event Listeners ---
            $('login-button').addEventListener('click', () => {
                auth.signInWithPopup(googleProvider).catch(error => alert("Login failed: " + error.message));
            });
            
            $('logout-button-clay').addEventListener('click', () => auth.signOut());
            
            $('continue-button').addEventListener('click', () => {
                const localData = JSON.parse(localStorage.getItem('userData'));
                if (localData && localData.class) {
                    displayMainApp(localData);
                } else {
                    profileSetupModal.classList.remove('hidden');
                }
            });

            $('class-select').addEventListener('change', (e) => {
                $('stream-container').classList.toggle('hidden', !['11', '12'].includes(e.target.value));
            });

            profileSetupForm.addEventListener('submit', (event) => {
                event.preventDefault();
                const firebaseUser = auth.currentUser;
                if (!firebaseUser) return;

                const user = {
                    pfp: firebaseUser.photoURL, 
                    name: firebaseUser.displayName, 
                    email: firebaseUser.email,
                    idol: new FormData(profileSetupForm).get('idol'),
                    class: new FormData(profileSetupForm).get('class'), 
                    stream: new FormData(profileSetupForm).get('stream') || null,
                };
                
                // Track profile setup
                saveUserActionToBackend('profileSetup', {
                    idol: user.idol,
                    class: user.class,
                    stream: user.stream || 'N/A'
                });
                
                localStorage.setItem('userData', JSON.stringify(user));
                // Clear stats for new user
                localStorage.removeItem('userStats');
                userStats = { questionPapers: 0, copyEvaluations: 0, stressScores: [] };
                
                profileSetupModal.classList.add('hidden');
                displayMainApp(user);
            });

            themeToggle.addEventListener('change', () => {
                document.documentElement.classList.toggle('dark', themeToggle.checked);
                localStorage.setItem('theme', themeToggle.checked ? 'dark' : 'light');
                
                // Track theme toggle
                saveUserActionToBackend('themeToggle', {
                    theme: themeToggle.checked ? 'dark' : 'light'
                });
            });
            // <--- ADD THIS LOGOUT LOGIC HERE --->
if(logoutBtn) logoutBtn.addEventListener('click', () => {
    // 1. Confirm intention (Optional)
    if(!confirm("Are you sure you want to logout?")) return;

    // 2. Sign out from Firebase
    auth.signOut().then(() => {
        // 3. Clear User Data
        localStorage.removeItem('userData');
        
        // 4. Reset UI to Login Screen
        $('main-app').style.display = 'none';
        $('knowledge-hub-screen').style.display = 'none';
        $('student-helper-screen').style.display = 'none';
        $('login-wrapper').style.display = 'flex';
        $('chat-bubble').classList.add('hidden');
        
        // 5. Reset Forms
        profileSetupForm.reset();
    });
});
            knowledgeHubBtn.addEventListener('click', () => navigateTo('kh'));
            studentHelperBtn.addEventListener('click', () => navigateTo('sh'));
            backToMainBtnKH.addEventListener('click', () => navigateTo('main'));
            backToMainBtnSH.addEventListener('click', () => {
                navigateTo('main');
                evaluationContext = null; // Clear context when going home
            });
            
            const setupAccordion = (header, content, callback) => {
                header.addEventListener('click', () => {
                    const isHidden = content.classList.toggle('hidden');
                    header.querySelector('.chevron').style.transform = isHidden ? 'rotate(0deg)' : 'rotate(180deg)';
                    if (callback && !isHidden) callback();
                });
            };
            setupAccordion(conceptHeader, conceptContent);
            // Initialize a flag to track if we've loaded it
let cseLoaded = false;

setupAccordion(diagramHeader, diagramContent, () => {
    // This runs only when the section is opened
    if (!cseLoaded) {
        loadGoogleCse(); // Load the script now that the div is visible
        cseLoaded = true; // Prevent re-loading
    }
});
            setupAccordion(edutubeHeader, edutubeContent);
            setupAccordion(questionHeader, questionContent, () => {
                const user = JSON.parse(localStorage.getItem('userData'));
                const isBoardClass = user && ['10', '12'].includes(user.class);
                if (boardExamOptions) boardExamOptions.classList.toggle('hidden', !isBoardClass);
            });
            setupAccordion(notesHeader, notesContent);
            setupAccordion(evalHeader, evalContent, () => {
                if(evaluationContext && evaluationContext.from === 'check-answer') {
                    switchEvalTab('pdf');
                }
            });
            setupAccordion(focusHeader, focusContent);
            setupAccordion(schedulerHeader, schedulerContent);
            setupAccordion(stressCalcHeader, stressCalcContent, () => {
                // Reset the stress calculator UI to step 1 when opened
                stressStep1.classList.remove('hidden');
                stressStep2.classList.add('hidden');
                stressStep3.classList.add('hidden');
                stressStep3.innerHTML = '';
                startCameraBtn.classList.remove('hidden');
                captureFaceBtn.classList.add('hidden');
                cameraPlaceholder.classList.remove('hidden');
                cameraPlaceholder.textContent = "Camera feed will appear here.";
                if (cameraFeed.srcObject) {
                    cameraFeed.srcObject.getTracks().forEach(track => track.stop());
                }
                cameraFeed.srcObject = null;
                stressQuestionForm.reset();
            });
            
            // --- Tab Switching Logic ---
            const switchTab = (activeTab, inactiveTabs, activeSection, inactiveSections) => {
                if (activeTab) activeTab.classList.add('active');
                if (activeSection) activeSection.style.display = 'block';
                if (inactiveTabs) inactiveTabs.forEach(tab => tab && tab.classList.remove('active'));
                if (inactiveSections) inactiveSections.forEach(section => section && (section.style.display = 'none'));
            };


            // Question Generator Tabs
            if(qTabManual) qTabManual.addEventListener('click', () => switchQuestionGenTab('manual'));
            if(qTabBlueprint) qTabBlueprint.addEventListener('click', () => switchQuestionGenTab('blueprint'));
            function switchQuestionGenTab(tab) {
                const manualInputs = ['q-subject', 'q-topic', 'q-count', 'q-marks'];
                if (tab === 'manual') {
                    switchTab(qTabManual, [qTabBlueprint], qManualSection, [qBlueprintSection]);
                    manualInputs.forEach(id => { if ($(id)) $(id).required = true; });
                } else {
                    switchTab(qTabBlueprint, [qTabManual], qBlueprintSection, [qManualSection]);
                    manualInputs.forEach(id => { if ($(id)) $(id).required = false; });
                }
            }

            // Evaluation Tabs
            if(evalTabPdf) evalTabPdf.addEventListener('click', () => switchEvalTab('pdf'));
            if(evalTabBlueprint) evalTabBlueprint.addEventListener('click', () => switchEvalTab('blueprint'));
            if(evalTabNormal) evalTabNormal.addEventListener('click', () => switchEvalTab('normal'));
            function switchEvalTab(tab) {
                if (tab === 'pdf') {
                    switchTab(evalTabPdf, [evalTabBlueprint, evalTabNormal], evalPdfSection, [evalBlueprintSection, evalNormalSection]);
                } else if (tab === 'blueprint') {
                    switchTab(evalTabBlueprint, [evalTabPdf, evalTabNormal], evalBlueprintSection, [evalPdfSection, evalNormalSection]);
                } else {
                    switchTab(evalTabNormal, [evalTabPdf, evalTabBlueprint], evalNormalSection, [evalPdfSection, evalBlueprintSection]);
                }
                 if (!evaluationContext || evaluationContext.from !== 'check-answer') {
                      evalContextDisplay.textContent = 'Upload a file or paste text to begin.';
                      if(evalPdfUploadContainer) evalPdfUploadContainer.style.display = 'block';
                 }
            }

            // --- Focus Tracker ---
            let focusTimerId = null;
            let focusDetectId = null;
            let focusAiTimerId = null;
            let focusAiBusy = false;
            let focusStream = null;
            let faceDetector = null;
            const focusState = {
                active: false,
                paused: false,
                lastTick: null,
                focusMs: 0,
                distractMs: 0,
                distractionCount: 0,
                attention: 'unknown',
                facePresent: true,
                lastFocused: true,
                aiFocused: true,
                aiScore: 0,
                aiScoreSum: 0,
                aiSamples: 0,
                aiReason: ''
            };

            function formatMs(ms) {
                const total = Math.max(0, Math.floor(ms / 1000));
                const h = Math.floor(total / 3600);
                const m = Math.floor((total % 3600) / 60);
                const s = total % 60;
                if (h > 0) return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
                return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
            }

            function updateFocusMetrics() {
                if (focusTimeEl) focusTimeEl.textContent = formatMs(focusState.focusMs);
                if (focusDistractionTimeEl) focusDistractionTimeEl.textContent = formatMs(focusState.distractMs);
                const total = focusState.focusMs + focusState.distractMs;
                let score = total > 0 ? Math.round((focusState.focusMs / total) * 100) : 0;
                score = Math.max(0, Math.min(100, score - focusState.distractionCount * 2));
                if (focusScoreEl) focusScoreEl.textContent = score;
            }

            function setFocusStatus(isFocused, reason) {
                if (focusIndicator) focusIndicator.classList.toggle('focused', isFocused);
                if (focusStatusText) focusStatusText.textContent = isFocused ? 'Focused' : 'Distracted';
                if (focusReasonText) focusReasonText.textContent = reason || (isFocused ? 'Looking attentive.' : 'Distraction detected.');
            }

            function updateAiStatus(text, tip, isFocused = true) {
                if (focusAiStatus) focusAiStatus.textContent = text;
                if (focusAiTip) {
                    if (tip) {
                        focusAiTip.textContent = tip;
                        focusAiTip.classList.remove('hidden');
                    } else {
                        focusAiTip.classList.add('hidden');
                    }
                }
                focusState.aiFocused = isFocused;
            }

            function getDistractionReasons() {
                const reasons = [];
                const strict = focusStrictToggle?.checked;
                if (strict && (document.hidden || !document.hasFocus())) reasons.push('Tab or app changed');
                if (strict && focusFullscreenToggle?.checked && document.fullscreenElement !== document.documentElement) reasons.push('Fullscreen exited');
                if (focusState.facePresent === false) reasons.push('No face detected');
                if (focusState.attention === 'away') reasons.push('Looking away');
                if (focusAiToggle?.checked && focusState.aiFocused === false) reasons.push(focusState.aiReason || 'AI coach detected low focus');
                return reasons;
            }

            function parseJsonFromText(text) {
                if (!text) return null;
                const match = text.match(/\{[\s\S]*\}/);
                if (!match) return null;
                try {
                    return JSON.parse(match[0]);
                } catch (e) {
                    return null;
                }
            }

            async function runAiFocusCheck(isCalibration = false) {
                if (!focusAiToggle?.checked || focusAiBusy || !focusState.active || focusState.paused) return;
                if (!focusVideo || focusVideo.readyState < 2) return;
                focusAiBusy = true;
                if (focusOverlayText) focusOverlayText.textContent = 'AI analyzing...';
                updateAiStatus('AI coach analyzing...', null, true);
                try {
                    const canvas = document.createElement('canvas');
                    const width = focusVideo.videoWidth || 640;
                    const height = focusVideo.videoHeight || 360;
                    canvas.width = width;
                    canvas.height = height;
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(focusVideo, 0, 0, width, height);
                    const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
                    const base64 = dataUrl.split(',')[1];
                    const systemPrompt = `You are an educational focus coach. Analyze a student study snapshot for attention only. Do not identify the person, do not infer age/gender/emotion. Return JSON only with keys: focused (true/false), focusScore (0-100), reasons (array), tip (string <= 120 chars), facePresent (true/false), materialsVisible (true/false/unknown), phoneVisible (true/false/unknown), eyesOnMaterial (true/false/unknown), confidence (0-1).`;
                    const payload = {
                        contents: [{ parts: [
                            { text: 'Check if the student is focused on study material. Return JSON only.' },
                            { inlineData: { mimeType: 'image/jpeg', data: base64 } }
                        ]}],
                        systemInstruction: { parts: [{ text: systemPrompt }] }
                    };
                    const text = await callGeminiAPI(payload);
                    const parsed = parseJsonFromText(text);
                    if (!parsed) {
                        updateAiStatus('AI coach could not parse response.', null, true);
                        return;
                    }
                    const score = Math.max(0, Math.min(100, parseInt(parsed.focusScore ?? parsed.score ?? 0, 10) || 0));
                    focusState.aiScore = score;
                    focusState.aiScoreSum += score;
                    focusState.aiSamples += 1;
                    const focused = typeof parsed.focused === 'boolean' ? parsed.focused : score >= 60;
                    if (parsed.phoneVisible === true) {
                        focusState.aiReason = 'Phone detected';
                    } else if (parsed.materialsVisible === false) {
                        focusState.aiReason = 'Study material not visible';
                    } else {
                        focusState.aiReason = parsed.reasons?.[0] || (focused ? 'AI sees focus.' : 'AI detected distraction');
                    }
                    updateAiStatus(`AI coach: ${focused ? 'focused' : 'distracted'} (${score}/100)`, parsed.tip || '', focused);
                    if (isCalibration) {
                        const materialOk = parsed.materialsVisible === true ? 'Materials visible.' : (parsed.materialsVisible === false ? 'Materials not visible.' : 'Materials unclear.');
                        const faceOk = parsed.facePresent === true ? 'Face visible.' : 'Face not visible.';
                        updateAiStatus(`Calibration: ${faceOk} ${materialOk}`, parsed.tip || 'Adjust camera so your face and notebook are visible.', focused);
                    }
                } catch (e) {
                    updateAiStatus('AI coach unavailable. Check connection or API key.', null, true);
                } finally {
                    focusAiBusy = false;
                    if (focusOverlayText) focusOverlayText.textContent = focusState.active ? 'AI focus check' : 'Camera off';
                }
            }

            async function ensureCamera() {
                if (focusStream) return;
                if (!focusVideo) return;
                focusStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false });
                focusVideo.srcObject = focusStream;
                await focusVideo.play().catch(() => {});
                if (focusOverlayText) focusOverlayText.textContent = 'Camera on';
            }

            function stopCamera() {
                if (focusStream) {
                    focusStream.getTracks().forEach(track => track.stop());
                    focusStream = null;
                }
                if (focusVideo) focusVideo.srcObject = null;
                if (focusOverlayText) focusOverlayText.textContent = 'Camera off';
            }

            async function initFaceDetector() {
                try {
                    if ('FaceDetector' in window) {
                        faceDetector = new FaceDetector({ fastMode: true, maxDetectedFaces: 1 });
                    }
                } catch (e) {
                    faceDetector = null;
                }
            }

            async function detectAttention() {
                if (!faceDetector || !focusVideo || focusVideo.readyState < 2) {
                    focusState.facePresent = true;
                    focusState.attention = 'unknown';
                    return;
                }
                try {
                    const faces = await faceDetector.detect(focusVideo);
                    if (!faces.length) {
                        focusState.facePresent = false;
                        focusState.attention = 'away';
                        return;
                    }
                    focusState.facePresent = true;
                    const face = faces[0].boundingBox;
                    const videoRect = focusVideo.getBoundingClientRect();
                    const centerX = face.x + face.width / 2;
                    const centerY = face.y + face.height / 2;
                    const isCentered = centerX > videoRect.width * 0.3 && centerX < videoRect.width * 0.7 && centerY > videoRect.height * 0.2 && centerY < videoRect.height * 0.8;
                    focusState.attention = isCentered ? 'focused' : 'away';
                } catch (e) {
                    focusState.facePresent = true;
                    focusState.attention = 'unknown';
                }
            }

            function tickFocus() {
                if (!focusState.active || focusState.paused) {
                    focusState.lastTick = Date.now();
                    return;
                }
                const now = Date.now();
                if (!focusState.lastTick) focusState.lastTick = now;
                const delta = now - focusState.lastTick;
                focusState.lastTick = now;
                const reasons = getDistractionReasons();
                const isFocused = reasons.length === 0;
                if (focusState.lastFocused !== isFocused && !isFocused) focusState.distractionCount += 1;
                focusState.lastFocused = isFocused;
                if (isFocused) {
                    focusState.focusMs += delta;
                    setFocusStatus(true, 'Great focus - keep going.');
                } else {
                    focusState.distractMs += delta;
                    setFocusStatus(false, reasons[0]);
                }
                updateFocusMetrics();
            }

            async function startFocusSession() {
                if (focusState.active) return;
                focusSummary?.classList.add('hidden');
                focusState.active = true;
                focusState.paused = false;
                focusState.lastTick = Date.now();
                focusState.focusMs = 0;
                focusState.distractMs = 0;
                focusState.distractionCount = 0;
                focusState.lastFocused = true;
                focusState.aiScore = 0;
                focusState.aiScoreSum = 0;
                focusState.aiSamples = 0;
                focusState.aiReason = '';
                focusState.aiFocused = true;
                if (!navigator.mediaDevices?.getUserMedia) {
                    setFocusStatus(false, 'Camera not supported on this device.');
                    focusState.active = false;
                    return;
                }
                try {
                    await ensureCamera();
                } catch (e) {
                    setFocusStatus(false, 'Camera permission denied.');
                    focusState.active = false;
                    return;
                }
                await initFaceDetector();
                if (focusFullscreenToggle?.checked && document.fullscreenElement !== document.documentElement) {
                    document.documentElement.requestFullscreen?.().catch(() => {});
                }
                try {
                    if (navigator.keyboard?.lock) await navigator.keyboard.lock();
                } catch (e) { /* ignore */ }
                if (focusStartBtn) focusStartBtn.classList.add('hidden');
                if (focusPauseBtn) focusPauseBtn.classList.remove('hidden');
                if (focusEndBtn) focusEndBtn.classList.remove('hidden');
                focusTimerId = setInterval(tickFocus, 1000);
                focusDetectId = setInterval(detectAttention, 800);
                if (focusAiToggle?.checked) {
                    updateAiStatus('AI coach running...', null, true);
                } else {
                    updateAiStatus('AI coach off.', null, true);
                }
                if (focusAiToggle?.checked) {
                    focusAiTimerId = setInterval(() => runAiFocusCheck(false), 15000);
                }
                setFocusStatus(true, 'Session running.');
            }

            function pauseFocusSession() {
                if (!focusState.active) return;
                focusState.paused = !focusState.paused;
                if (focusPauseBtn) focusPauseBtn.textContent = focusState.paused ? 'Resume' : 'Pause';
                setFocusStatus(!focusState.paused, focusState.paused ? 'Paused by user.' : 'Session running.');
            }

            function endFocusSession(showSummary = true) {
                if (!focusState.active) return;
                focusState.active = false;
                focusState.paused = false;
                if (focusTimerId) clearInterval(focusTimerId);
                if (focusDetectId) clearInterval(focusDetectId);
                if (focusAiTimerId) clearInterval(focusAiTimerId);
                focusTimerId = null;
                focusDetectId = null;
                focusAiTimerId = null;
                stopCamera();
                navigator.keyboard?.unlock?.();
                if (document.fullscreenElement && focusFullscreenToggle?.checked) {
                    document.exitFullscreen?.();
                }
                if (focusPauseBtn) {
                    focusPauseBtn.classList.add('hidden');
                    focusPauseBtn.textContent = 'Pause';
                }
                if (focusEndBtn) focusEndBtn.classList.add('hidden');
                if (focusStartBtn) focusStartBtn.classList.remove('hidden');
                updateFocusMetrics();
                updateAiStatus('AI coach idle.', null, true);
                if (showSummary && focusSummary) {
                    const total = focusState.focusMs + focusState.distractMs;
                    const ratio = total ? Math.round((focusState.focusMs / total) * 100) : 0;
                    const avgAi = focusState.aiSamples ? Math.round(focusState.aiScoreSum / focusState.aiSamples) : 0;
                    const tips = ratio < 70 ? 'Try shorter sessions or short breaks after 20-25 minutes.' : 'Great focus. Keep the same routine!';
                    focusSummary.textContent = `Session Summary\nTotal: ${formatMs(total)}\nFocused: ${formatMs(focusState.focusMs)}\nDistracted: ${formatMs(focusState.distractMs)}\nFocus Score: ${focusScoreEl?.textContent || 0}\nAI Focus Avg: ${avgAi}\nTip: ${tips}`;
                    focusSummary.classList.remove('hidden');
                }
                if (currentUser) {
                    saveUserActionToBackend('focusSession', {
                        focusMs: focusState.focusMs,
                        distractionMs: focusState.distractMs,
                        distractionCount: focusState.distractionCount,
                        score: parseInt(focusScoreEl?.textContent || '0', 10),
                        aiAvgScore: focusState.aiSamples ? Math.round(focusState.aiScoreSum / focusState.aiSamples) : 0
                    }, true, null, focusSummary?.textContent || null);
                }
                setFocusStatus(false, 'Session ended.');
            }

            function handleFocusVisibility() {
                if (!focusState.active) return;
                const reasons = getDistractionReasons();
                if (reasons.length > 0) setFocusStatus(false, reasons[0]);
            }

            // --- Onboarding Tour ---
            const TOUR_KEY = 'eduverse_tour_v1';
            let tourIndex = 0;
            const tourSteps = [
                { selector: '#edu-search', title: 'Ask Studio', body: 'Ask anything. You will get structured answers with formulas and clear steps.', before: () => navigateTo('main') },
                { selector: '#knowledge-hub-btn', title: 'Knowledge Hub', body: 'Jump into concepts, diagrams, videos, and question generation.' },
                { selector: '#student-helper-btn', title: 'Student Helper', body: 'Evaluation tools, planners, and AI focus tracking live here.' },
                { selector: '#focus-header', title: 'AI Focus Tracker', body: 'Start real focus sessions with camera-based attention checks.', before: () => { navigateTo('sh'); focusHeader?.click(); } }
            ];

            function clearTourHighlight() {
                document.querySelectorAll('.tour-highlight').forEach(el => el.classList.remove('tour-highlight'));
            }

            function positionTourCard(target) {
                if (!tourCard) return;
                const rect = target.getBoundingClientRect();
                const cardRect = tourCard.getBoundingClientRect();
                let top = rect.bottom + 12;
                let left = rect.left;
                if (top + cardRect.height > window.innerHeight - 12) {
                    top = rect.top - cardRect.height - 12;
                }
                if (left + cardRect.width > window.innerWidth - 12) {
                    left = window.innerWidth - cardRect.width - 12;
                }
                if (left < 12) left = 12;
                if (top < 12) top = 12;
                tourCard.style.top = `${top}px`;
                tourCard.style.left = `${left}px`;
            }

            function showTourStep(index) {
                if (!tourOverlay || !tourCard) return;
                if (index >= tourSteps.length) return endTour();
                clearTourHighlight();
                const step = tourSteps[index];
                if (step.before) step.before();
                setTimeout(() => {
                    const target = document.querySelector(step.selector);
                    if (!target) {
                        showTourStep(index + 1);
                        return;
                    }
                    target.classList.add('tour-highlight');
                    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    if (tourTitle) tourTitle.textContent = step.title;
                    if (tourBody) tourBody.textContent = step.body;
                    positionTourCard(target);
                    tourOverlay.classList.add('active');
                }, 200);
            }

            function startTour() {
                tourIndex = 0;
                showTourStep(tourIndex);
            }

            function nextTourStep() {
                tourIndex += 1;
                showTourStep(tourIndex);
            }

            function endTour() {
                clearTourHighlight();
                tourOverlay?.classList.remove('active');
                localStorage.setItem(TOUR_KEY, 'done');
                navigateTo('main');
            }

            function maybeStartTour() {
                const done = localStorage.getItem(TOUR_KEY);
                if (done === 'done') return;
                setTimeout(startTour, 800);
            }
            
            // --- AUTO-SAVE & TRACKING FUNCTIONS ---
            const AUTO_SAVE_DELAY = 2000; // 2 seconds debounce
            let autoSaveTimeouts = {};
            
            const GAS_DEPLOYMENT_URL = 'https://script.google.com/macros/s/AKfycbwd5it1GY6TiHQ7lJgqZba0GE1dNvfbNcROjNg5isthfdxxDyqhBCNxftbLZniuIguy/exec';
            let featureStartTime = {}; // Track start times for each feature
            
            // ===== DEVICE & SYSTEM INFO COLLECTION =====
            function getDeviceInfo() {
                const ua = navigator.userAgent;
                const screen = window.screen;
                
                return {
                    browser: getBrowserInfo(),
                    os: getOSInfo(),
                    screenResolution: `${screen.width}x${screen.height}`,
                    deviceType: /mobile|android|iphone|ipad/i.test(ua) ? 'mobile' : 'desktop',
                    appVersion: '1.0.0',
                    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
                    language: navigator.language,
                    onlineStatus: navigator.onLine ? 'online' : 'offline'
                };
            }

            // Helper: escape HTML to avoid XSS, then allow limited formatting (bold via **text**)
            function escapeHtml(str) {
                if (!str) return '';
                return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
            }

            // Convert **bold** to <strong> while preserving escaped HTML and render LaTeX via KaTeX
            function formatAndRenderText(raw) {
                if (!raw) return '';
                // Extract math segments (display $$..$$ first, then inline $..$)
                const segments = [];
                let idx = 0;
                // Handle display math
                raw = raw.replace(/\$\$([\s\S]+?)\$\$/g, function(m, expr) {
                    const ph = `@@MATH${idx}@@`;
                    segments.push({ ph, expr, display: true });
                    idx++;
                    return ph;
                });
                // Handle inline math (avoid matching across newlines)
                raw = raw.replace(/\$([^\$\n]+?)\$/g, function(m, expr) {
                    const ph = `@@MATH${idx}@@`;
                    segments.push({ ph, expr, display: false });
                    idx++;
                    return ph;
                });

                // Escape the remaining text for safety
                let escaped = escapeHtml(raw);

                // Convert **bold** occurrences to <strong>
                escaped = escaped.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
                // Newlines to <br>
                escaped = escaped.replace(/\n/g, '<br>');

                // Replace placeholders with KaTeX-rendered HTML
                for (const seg of segments) {
                    let rendered = '';
                    try {
                        if (window.katex && typeof katex.renderToString === 'function') {
                            rendered = katex.renderToString(seg.expr, { throwOnError: false, displayMode: !!seg.display });
                        } else {
                            // Fallback: show raw LaTeX inside <code>
                            rendered = `<code>${escapeHtml(seg.display ? `$$${seg.expr}$$` : `$${seg.expr}$`)}</code>`;
                        }
                    } catch (e) {
                        rendered = `<code>${escapeHtml(seg.display ? `$$${seg.expr}$$` : `$${seg.expr}$`)}</code>`;
                    }
                    escaped = escaped.replace(seg.ph, rendered);
                }
                return escaped;
            }

            // Render formatted text into an element safely
            function renderFormattedText(element, rawText) {
                if (!element) return;
                element.innerHTML = formatAndRenderText(rawText);
            }

            // --- Skeleton helpers ---
            function showSkeleton(el, lines = 3) {
                if (!el) return;
                const parts = [];
                parts.push('<div class="skeleton skeleton-title" style="width:60%"></div>');
                for (let i=0;i<lines;i++) parts.push('<div class="skeleton skeleton-line" style="width:'+ (80 - i*10) +'%"></div>');
                el.innerHTML = parts.join('');
            }

            function clearSkeleton(el) {
                if (!el) return;
                el.innerHTML = '';
            }

            // Basic academic content checker. If query seems non-academic, return false.
            function isAcademicQuery(query) {
                if (!query || !query.trim()) return true;
                const q = query.toLowerCase();
                const forbidden = ['porn', 'sex', 'drug', 'drugs', 'illegal', 'hack', 'hacking', 'torrent', 'warez', 'cheat', 'cheating', 'bomb', 'gamble', 'gambling', 'dating', 'escort'];
                for (const term of forbidden) {
                    if (q.includes(term)) return false;
                }
                return true;
            }

            // Create a small image-capture button for the search bar (adds hidden file input)
            function createSearchImageCapture() {
                try {
                    if (!searchInput) return;
                    const wrapper = document.createElement('div');
                    wrapper.style.display = 'inline-flex';
                    wrapper.style.alignItems = 'center';
                    wrapper.style.gap = '6px';

                    const imgBtn = document.createElement('button');
                    imgBtn.type = 'button';
                    imgBtn.title = 'Search by image (take photo or choose file)';
                    imgBtn.className = 'px-3 py-2 bg-gray-100 rounded';
                    imgBtn.innerHTML = '📷';

                    const fileInput = document.createElement('input');
                    fileInput.type = 'file';
                    fileInput.accept = 'image/*';
                    fileInput.capture = 'environment';
                    fileInput.style.display = 'none';
                    fileInput.id = 'search-image-input';

                    imgBtn.onclick = () => fileInput.click();
                    fileInput.onchange = async (e) => {
                        const f = e.target.files && e.target.files[0];
                        if (!f) return;
                        setLoading(true, searchButton, null, searchInput);
                        searchResult.classList.remove('hidden');
                        showSkeleton(searchResult, 4);
                        try {
                            const dataUrl = await new Promise((res, rej) => {
                                const r = new FileReader();
                                r.onload = () => res(r.result);
                                r.onerror = rej;
                                r.readAsDataURL(f);
                            });
                            const base64 = dataUrl.split(',')[1];
                            const systemPrompt = "You are EduSearch, a smart academic assistant. Provide an academic description or relevant insights from the provided image (equations, diagrams, handwritten notes). Only academic responses are allowed.If user inputs any thing other than academic content it can be anything like any game (eg PUBG game or free fire or minecraft )or anything but STRICTLY u have to tell only thing related with study for CLASS 1 TO 12 or more than 12 th class , politely refuse and inform them that EduSearch only provides academic assistance.";
                            const payload = { contents: [{ parts: [{ text: searchInput.value.trim() || 'Please analyze this image and provide academic help.' }, { inlineData: { mimeType: f.type || 'image/jpeg', data: base64 } } ] }], systemInstruction: { parts: [{ text: systemPrompt }] } };
                            const text = await callGeminiAPI(payload);
                            saveUserActionToBackend('search', { query: searchInput.value.trim() || '[image]', resultLength: text.length, timestamp: new Date().toISOString() }, true, null, text);
                            renderFormattedText(searchResult, text);
                        } catch (err) {
                            handleApiError(err, searchResult);
                        } finally {
                            setLoading(false, searchButton, null, searchInput);
                        }
                    };

                    // Insert the button after the search input
                    const parent = searchInput.parentNode;
                    parent.insertBefore(wrapper, searchButton);
                    wrapper.appendChild(imgBtn);
                    wrapper.appendChild(fileInput);
                } catch (e) { console.warn('Search image capture init failed', e); }
            }

            // Create camera/file button for copy evaluation and enable multiple files
            function createCopyEvalImageCapture() {
                try {
                    const fileInput = $('eval-answer-image');
                    if (!fileInput) return;
                    // Allow multiple files and camera capture
                    fileInput.accept = 'image/*';
                    fileInput.multiple = true;
                    fileInput.capture = 'environment';

                    // Add a small camera button next to the input if not already present
                    const wrapper = document.createElement('div');
                    wrapper.style.display = 'inline-flex';
                    wrapper.style.alignItems = 'center';
                    wrapper.style.gap = '6px';

                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.className = 'px-2 py-1 bg-gray-100 rounded';
                    btn.title = 'Capture or choose images';
                    btn.innerHTML = '📷';
                    btn.onclick = () => fileInput.click();

                    // Insert button before fileInput
                    const parent = fileInput.parentNode;
                    if (parent) parent.insertBefore(wrapper, fileInput);
                    wrapper.appendChild(btn);
                    wrapper.appendChild(fileInput);
                } catch (e) { console.warn('Copy evaluation image init failed', e); }
            }
            
            function getBrowserInfo() {
                const ua = navigator.userAgent;
                if (ua.indexOf('Chrome') > -1) return 'Chrome';
                if (ua.indexOf('Safari') > -1 && ua.indexOf('Chrome') === -1) return 'Safari';
                if (ua.indexOf('Firefox') > -1) return 'Firefox';
                if (ua.indexOf('Edge') > -1) return 'Edge';
                if (ua.indexOf('MSIE') > -1 || ua.indexOf('Trident/') > -1) return 'IE';
                return 'Unknown';
            }
            
            function getOSInfo() {
                const ua = navigator.userAgent;
                if (ua.indexOf('Win') > -1) return 'Windows';
                if (ua.indexOf('Mac') > -1) return 'macOS';
                if (ua.indexOf('Linux') > -1) return 'Linux';
                if (ua.indexOf('Android') > -1) return 'Android';
                if (ua.indexOf('iPhone') > -1 || ua.indexOf('iPad') > -1) return 'iOS';
                return 'Unknown';
            }
            
            function startFeatureTimer(featureName) {
                featureStartTime[featureName] = Date.now();
            }
            
            function getFeatureDuration(featureName) {
                if (!featureStartTime[featureName]) return 0;
                return Date.now() - featureStartTime[featureName];
            }
            
            function getCurrentPage() {
                if (!$('main-app').style.display.includes('none') && $('main-app').style.display !== 'none') return 'Home';
                if (!$('knowledge-hub-screen').style.display.includes('none') && $('knowledge-hub-screen').style.display !== 'none') return 'Knowledge Hub';
                if (!$('student-helper-screen').style.display.includes('none') && $('student-helper-screen').style.display !== 'none') return 'Student Helper';
                return 'Unknown';
            }
            
            async function registerUserOnBackend(firebaseUser) {
                try {
                    if (!firebaseUser) return;
                    const userData = JSON.parse(localStorage.getItem('userData')) || {};
                    const payload = {
                        action: 'register_user',
                        uid: firebaseUser.uid,
                        email: firebaseUser.email,
                        displayName: firebaseUser.displayName,
                        photoURL: firebaseUser.photoURL,
                        class: userData.class || null,
                        stream: userData.stream || null,
                        idol: userData.idol || null
                    };
                    const response = await fetch(GAS_DEPLOYMENT_URL, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                        body: new URLSearchParams({ payload: JSON.stringify(payload) })
                    });
                    const result = await response.json();
                    console.log('User registered:', result);
                } catch (error) {
                    console.error('Registration error:', error);
                }
            }
            
            function saveUserActionToBackend(actionType, details = {}, isSuccess = true, errorMsg = null, outputText = null) {
                if (!currentUser) return;
                
                const actionKey = `${actionType}_${Date.now()}`;
                clearTimeout(autoSaveTimeouts[actionKey]);
                
                autoSaveTimeouts[actionKey] = setTimeout(async () => {
                    try {
                        const deviceInfo = getDeviceInfo();
                        const duration = getFeatureDuration(actionType);
                        
                        // If caller included output in details, move it to top-level payload.output
                        let outputForPayload = null;
                        if (details && details.output) {
                            outputForPayload = details.output;
                            try { delete details.output; } catch (e) { /* ignore */ }
                        }
                        // If output text passed as parameter, use that
                        if (outputText) outputForPayload = outputText;

                        const payload = {
                            action: 'save_user_action',
                            uid: currentUser.uid,
                            email: currentUser.email,
                            actionType: actionType,
                            details: details,
                            page: getCurrentPage(),
                            timestamp: new Date().toISOString(),
                            // Performance Metrics
                            performanceData: {
                                duration: duration, // Time spent in ms
                                completionStatus: isSuccess ? 'completed' : 'failed',
                                success: isSuccess,
                                errorMessage: errorMsg
                            },
                            // Device/System Info
                            deviceInfo: deviceInfo
                        };

                        if (outputForPayload) payload.output = outputForPayload;
                        
                        const response = await fetch(GAS_DEPLOYMENT_URL, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                            body: new URLSearchParams({ payload: JSON.stringify(payload) })
                        });
                        const result = await response.json();
                        console.log(`✅ Action tracked: ${actionType}`, result);
                    } catch (error) {
                        console.error(`❌ Error saving action ${actionType}:`, error);
                    }
                }, AUTO_SAVE_DELAY);
            }
            
            async function getUserProfile() {
                if (!currentUser) return null;
                try {
                    const payload = {
                        action: 'get_user_profile',
                        email: currentUser.email
                    };
                    const response = await fetch(GAS_DEPLOYMENT_URL, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                        body: new URLSearchParams({ payload: JSON.stringify(payload) })
                    });
                    const result = await response.json();
                    return result.profile || null;
                } catch (error) {
                    console.error('Error fetching user profile:', error);
                    return null;
                }
            }
            
            async function getUserActivities() {
                if (!currentUser) return null;
                try {
                    const payload = {
                        action: 'get_user_activities',
                        email: currentUser.email
                    };
                    const response = await fetch(GAS_DEPLOYMENT_URL, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                        body: new URLSearchParams({ payload: JSON.stringify(payload) })
                    });
                    const result = await response.json();
                    return result.activities || null;
                } catch (error) {
                    console.error('Error fetching user activities:', error);
                    return null;
                }
            }
            
            async function getUserAnalytics() {
                if (!currentUser) return null;
                try {
                    const payload = {
                        action: 'get_user_analytics',
                        email: currentUser.email
                    };
                    const response = await fetch(GAS_DEPLOYMENT_URL, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                        body: new URLSearchParams({ payload: JSON.stringify(payload) })
                    });
                    const result = await response.json();
                    return result.analytics || null;
                } catch (error) {
                    console.error('Error fetching user analytics:', error);
                    return null;
                }
            }

            
            
            // Scheduler Tabs
            if(schedulerTabRegular) schedulerTabRegular.addEventListener('click', () => switchSchedulerTab('regular'));
            if(schedulerTabExam) schedulerTabExam.addEventListener('click', () => switchSchedulerTab('exam'));
            function switchSchedulerTab(tab) {
                if (tab === 'regular') {
                    switchTab(schedulerTabRegular, [schedulerTabExam], regularSchedulerForm, [examSchedulerForm]);
                } else {
                    switchTab(schedulerTabExam, [schedulerTabRegular], examSchedulerForm, [regularSchedulerForm]);
                }
            }

            if($('rs-from-now')) $('rs-from-now').addEventListener('change', (e) => $('rs-end-date-container').classList.toggle('hidden', !e.target.checked));
            if($('es-specific-subject-check')) $('es-specific-subject-check').addEventListener('change', (e) => $('es-specific-subject-container').classList.toggle('hidden', !e.target.checked));
            
            // File Uploads & Misc Listeners
            if(evalPdfUpload) evalPdfUpload.addEventListener('change', handlePdfUpload);
            if(evalBlueprintUpload) evalBlueprintUpload.addEventListener('change', handleBlueprintEvalUpload);
            if(blueprintUpload) blueprintUpload.addEventListener('change', handleBlueprintQuestionUpload);
            if(notesPdfUpload) notesPdfUpload.addEventListener('change', handleNotesPdfUpload);
            if(notesButtons) notesButtons.addEventListener('click', (e) => {
                if (e.target.classList.contains('note-type-btn')) {
                    const noteType = e.target.dataset.noteType;
                    handleNoteGeneration(noteType);
                }
            });
            if(exportNotesPdfBtn) exportNotesPdfBtn.addEventListener('click', handleExportNotesPdf);

            const setupCheckboxListener = (checkboxId, containerId) => {
                const checkbox = $(checkboxId);
                if(checkbox) checkbox.addEventListener('change', (e) => $(containerId).classList.toggle('hidden', !e.target.checked));
            };
            setupCheckboxListener('q-pyq', 'q-pyq-percentage-container');
            setupCheckboxListener('q-sample', 'q-sample-percentage-container');

            const setupRangeListener = (rangeId, labelId) => {
                 const range = $(rangeId);
                 if(range) range.addEventListener('input', (e) => $(labelId).textContent = `${e.target.value}%`);
            };
            setupRangeListener('q-pyq-percentage', 'q-pyq-percentage-label');
            setupRangeListener('q-sample-percentage', 'q-sample-percentage-label');

            if(searchForm) searchForm.addEventListener('submit', handleSearchSubmit);
            if(exportSearchPdfBtn) exportSearchPdfBtn.addEventListener('click', handleExportSearchPdf);
            if(cancelButton) cancelButton.addEventListener('click', () => abortController?.abort());
            if(conceptForm) conceptForm.addEventListener('submit', handleConceptSubmit);
            if(visualizeBtn) visualizeBtn.addEventListener('click', handleVisualizeClick);
            if(edutubeForm) edutubeForm.addEventListener('submit', handleEduTubeSubmit);
            if(questionForm) questionForm.addEventListener('submit', handleQuestionSubmit);
            if(exportPdfBtn) exportPdfBtn.addEventListener('click', handleExportPdf);
            if(checkAnswerBtn) checkAnswerBtn.addEventListener('click', handleCheckAnswer);
            if(evalForm) evalForm.addEventListener('submit', handleCopyEvaluation);
            if(regularSchedulerForm) regularSchedulerForm.addEventListener('submit', handleRegularScheduler);
            if(examSchedulerForm) examSchedulerForm.addEventListener('submit', handleExamScheduler);
            if(startCameraBtn) startCameraBtn.addEventListener('click', startCamera);
            if(captureFaceBtn) captureFaceBtn.addEventListener('click', handleFaceCapture);
            if(stressQuestionForm) stressQuestionForm.addEventListener('submit', handleStressCalcSubmit);
            if(analyzeStressYesBtn) analyzeStressYesBtn.addEventListener('click', handleAnalyzeStressYes);
            if(analyzeStressNoBtn) analyzeStressNoBtn.addEventListener('click', closePostEvalModal);
            if(postEvalStressForm) postEvalStressForm.addEventListener('submit', handlePostEvaluationStressSubmit);
            if(exportInsightBtn) exportInsightBtn.addEventListener('click', handleExportInsight);
            if(focusStartBtn) focusStartBtn.addEventListener('click', startFocusSession);
            if(focusPauseBtn) focusPauseBtn.addEventListener('click', pauseFocusSession);
            if(focusEndBtn) focusEndBtn.addEventListener('click', () => endFocusSession(true));
            if(focusCalibrateBtn) focusCalibrateBtn.addEventListener('click', () => {
                if (!focusState.active) {
                    startFocusSession().then(() => runAiFocusCheck(true));
                } else {
                    runAiFocusCheck(true);
                }
            });
            if(focusAiToggle) focusAiToggle.addEventListener('change', () => {
                if (!focusAiToggle.checked) {
                    if (focusAiTimerId) clearInterval(focusAiTimerId);
                    focusAiTimerId = null;
                    focusState.aiFocused = true;
                    focusState.aiReason = '';
                    updateAiStatus('AI coach off.', null, true);
                } else if (focusState.active && !focusAiTimerId) {
                    focusAiTimerId = setInterval(() => runAiFocusCheck(false), 15000);
                    runAiFocusCheck(false);
                }
            });
            if(tourNext) tourNext.addEventListener('click', nextTourStep);
            if(tourSkip) tourSkip.addEventListener('click', endTour);
            if(tourOverlay) tourOverlay.addEventListener('click', (e) => {
                if (e.target === tourOverlay) endTour();
            }

document.addEventListener('visibilitychange', handleFocusVisibility);
            window.addEventListener('blur', handleFocusVisibility);
            window.addEventListener('focus', handleFocusVisibility);
            document.addEventListener('fullscreenchange', handleFocusVisibility);
            window.addEventListener('beforeunload', (e) => {
                if (focusState.active) {
                    e.preventDefault();
                    e.returnValue = '';
                }
            });
            if(focusStartBtn) focusStartBtn.addEventListener('click', startFocusSession);
            if(focusPauseBtn) focusPauseBtn.addEventListener('click', pauseFocusSession);
            if(focusEndBtn) focusEndBtn.addEventListener('click', () => endFocusSession(true));
            if(tourNext) tourNext.addEventListener('click', nextTourStep);
            if(tourSkip) tourSkip.addEventListener('click', endTour);

            document.addEventListener('visibilitychange', handleFocusVisibility);
            window.addEventListener('blur', handleFocusVisibility);
            window.addEventListener('focus', handleFocusVisibility);
            document.addEventListener('fullscreenchange', handleFocusVisibility);
            window.addEventListener('beforeunload', (e) => {
                if (focusState.active) {
                    e.preventDefault();
                    e.returnValue = '';
                }
            });

            if(nasaCard) nasaCard.addEventListener('click', openNasaModal);
            if(closeModalBtn) closeModalBtn.addEventListener('click', closeNasaModal);
            if(nasaModal) nasaModal.addEventListener('click', (e) => e.target === nasaModal && closeNasaModal());
            document.addEventListener('keydown', (e) => e.key === 'Escape' && closeNasaModal());


            // --- File Text Extraction ---
            async function extractTextFromFile(file) {
                 return new Promise((resolve, reject) => {
                     const reader = new FileReader();
                     reader.onload = async (e) => {
                         try {
                             if (file.type === 'application/pdf') {
                                 const pdfData = new Uint8Array(e.target.result);
                                 const pdf = await pdfjsLib.getDocument({ data: pdfData }).promise;
                                 let fullText = '';
                                 for (let i = 1; i <= pdf.numPages; i++) {
                                     const page = await pdf.getPage(i);
                                     const textContent = await page.getTextContent();
                                     fullText += textContent.items.map(item => item.str).join(' ') + '\n';
                                 }
                                 resolve(fullText.trim());
                             } else if (file.type.startsWith('image/')) {
                                 const base64Data = reader.result.split(',')[1];
                                 const payload = {
                                     contents: [{ parts: [ { text: "Extract all text from this image." }, { inlineData: { mimeType: file.type, data: base64Data } } ] }]
                                 };
                                 const extractedText = await callGeminiAPI(payload);
                                 resolve(extractedText);
                             } else { // Plain text
                                 resolve(e.target.result);
                             }
                         } catch (error) {
                             reject(error);
                         }
                     };
                     reader.onerror = reject;

                     if (file.type === 'application/pdf') reader.readAsArrayBuffer(file);
                     else if (file.type.startsWith('image/')) reader.readAsDataURL(file);
                     else reader.readAsText(file);
                 });
            }
            
            // --- API Fetching & Handling ---\nasync function fetchNasaApod() {
                try {
                    const data = await apiFetch('/api/nasa/apod');
                    fullNasaData = data;
                    if($('nasa-image')) $('nasa-image').src = data.url;
                    if($('nasa-title')) $('nasa-title').textContent = data.title;
                    if($('nasa-explanation')) $('nasa-explanation').textContent = data.explanation.substring(0, 150) + '...';
                    if($('nasa-loader')) $('nasa-loader').style.display = 'none';
                    if($('nasa-image')) $('nasa-image').classList.remove('hidden');
                } catch (error) {
                    if($('nasa-title')) $('nasa-title').textContent = 'Error';
                    if($('nasa-explanation')) $('nasa-explanation').textContent = 'Could not load NASA image.';
                }
            };

            async function fetchNewsFeed() {
                try {
                    const { status, items, message } = await fetch(NEWS_FEED_URL).then(res => res.json());
                    if (status === 'ok') {
                        if($('news-ticker')) $('news-ticker').innerHTML = items.map(item => `<a href="${item.link}" target="_blank" rel="noopener noreferrer" class="ticker-item">${item.title}</a>`).join('');
                    } else { throw new Error(message); }
                } catch (error) {
                    if($('news-ticker')) $('news-ticker').innerHTML = `<span class="ticker-item text-red-500">Could not load news feed.</span>`;
                }
            };\n\n                throw new Error("Couldn't generate the image.");
            }

           async function handleSearchSubmit(event) {
                event.preventDefault();
                const query = searchInput.value.trim();
                if (!query) return;

                // 1. Set Loading State
                setLoading(true, searchButton, null, searchInput);
                searchResult.classList.remove('hidden');
                showSkeleton(searchResult, 4);
                if (exportSearchPdfBtn) exportSearchPdfBtn.classList.add('hidden');

                try {
                    // Academic content check
                    if (!isAcademicQuery(query)) {
                        const warn = "Sorry - EduSearch only provides academic assistance. Requests for non-academic or policy-violating content are blocked and may risk account restrictions.";
                        renderFormattedText(searchResult, warn);
                        if (exportSearchPdfBtn) exportSearchPdfBtn.classList.add('hidden');
                        saveUserActionToBackend('search', { query: query, resultLength: 0, timestamp: new Date().toISOString() }, false, 'non-academic query blocked', null);
                        setLoading(false, searchButton, null, searchInput);
                        return;
                    }

                    // 2. Define the AI Persona
                    const systemPrompt = `You are EduSearch, an accurate academic assistant for high-school and college students. Respond in a clear, logical structure: \n\n1) Assumptions: list any assumptions (or "None").\n2) Solution: give numbered, step-by-step reasoning.\n3) Work: show formulas and calculations, wrap inline math in $...$ and block math in $$...$$. Show units.\n4) Final Answer: state the result clearly on its own line.\n5) Plain-language Summary: one short sentence.\n\nAvoid slang, ambiguous symbols, or unexplained notation. Keep language simple and precise.`;
                    
                    // 3. Prepare Payload
                    const payload = { 
                        contents: [{ parts: [{ text: query }] }], 
                        systemInstruction: { parts: [{ text: systemPrompt }] } 
                    };

                    // 4. Call the API
                    const text = await callGeminiAPI(payload);
                    
                    // Track this action for analytics
                    saveUserActionToBackend('search', {
                        query: query,
                        resultLength: text.length,
                        timestamp: new Date().toISOString()
                    }, true, null, text);
                    
                    // 5. Display Result (render **bold** as bold) and show export option
                    renderFormattedText(searchResult, text);
                    if (exportSearchPdfBtn) exportSearchPdfBtn.classList.remove('hidden');

                } catch (error) {
                    handleApiError(error, searchResult);
                } finally {
                    // 6. Reset Loading State
                    setLoading(false, searchButton, null, searchInput);
                }
            }
            
            async function handleConceptSubmit(event) {
                event.preventDefault();
                const query = conceptInput.value.trim();
                if (!query) return;
                // Academic check
                if (!isAcademicQuery(query)) {
                    const warn = "EduVerse only assists with academic queries. Please ask academic questions - non-academic requests are blocked to protect your account.";
                    renderFormattedText(conceptResult, warn);
                    saveUserActionToBackend('conceptExploration', { topic: query, explanationLength: 0 }, false, 'non-academic query blocked', null);
                    return;
                }
                setLoading(true, conceptButton, null, conceptInput);
                conceptResult.classList.remove('hidden');
                visualizeBtn.classList.add('hidden');
                showSkeleton(conceptResult, 4);
                try {
                    const systemPrompt = `You are a creative educator. For the given topic, produce a clear, student-friendly, structured explanation containing: \n\n- Overview: one-sentence summary.\n- Key Ideas: 3 concise bullet points.\n- Step-by-step explanation or derivation (numbered). Use $...$ for inline math and $$...$$ for blocks when needed, and show units in calculations.\n- Simple analogy that links the concept to an everyday experience.\n- Takeaway: a one-line practical summary.\n\nUse plain language, avoid slang or ambiguous symbols, and keep each section clearly labeled.`;
                    const payload = { contents: [{ parts: [{ text: query }] }], systemInstruction: { parts: [{ text: systemPrompt }] } };
                    const text = await callGeminiAPI(payload);
                    
                    // Track this action for analytics
                    saveUserActionToBackend('conceptExploration', {
                        topic: query,
                        explanationLength: text.length
                    }, true, null, text);
                    
                    renderFormattedText(conceptResult, text);
                    lastConceptTopic = query;
                    visualizeBtn.classList.remove('hidden');
                } catch (error) { handleApiError(error, conceptResult); } 
                finally { setLoading(false, conceptButton, null, conceptInput); }
            }

            function handleVisualizeClick() {
                if (diagramContent.classList.contains('hidden')) diagramHeader.click();
                diagramInput.value = `A minimalist, clear diagram explaining the key ideas of: ${lastConceptTopic}`;
                diagramSection.scrollIntoView({ behavior: 'smooth' });
                handleDiagramSubmit();
            }
            
                       function createChannelFilters() {
               if (!edutubeFilters) return;
               edutubeFilters.innerHTML = '';
               Object.keys(YOUTUBE_CHANNELS).forEach(name => {
                   const btn = document.createElement('button');
                   btn.className = 'tab-btn px-3 py-1 text-sm rounded-full';
                   btn.textContent = name;
                   btn.dataset.channelId = YOUTUBE_CHANNELS[name] || 'all';
                   if (name === 'All') btn.classList.add('active');
                   btn.addEventListener('click', () => {
                       edutubeFilters.querySelector('.active').classList.remove('active');
                       btn.classList.add('active');
                       selectedChannelId = btn.dataset.channelId === 'all' ? null : btn.dataset.channelId;
                   });
                   edutubeFilters.appendChild(btn);
               });
            }
            
            async function handleEduTubeSubmit(event) {
                event.preventDefault();
                const query = edutubeInput.value.trim();
                if (!query) return;
                setLoading(true, edutubeButton, null, edutubeInput);
                showSkeleton(edutubeOutput, 6);
                try {
                    const educationalQuery = query + " educational tutorial lecture explanation class";
                    const queryParams = new URLSearchParams({ q: educationalQuery });
                    if (selectedChannelId) queryParams.set('channelId', selectedChannelId);
                    const data = await apiFetch(`/api/youtube/search?${queryParams.toString()}`);
                    
                    if (!data.items || data.items.length === 0) {
                         const payload = { contents: [{ parts: [{ text: `User searched for "${query}" on EduTube but no educational videos were found. Inform the user in a helpful and slightly funny Kanpur tone that no relevant educational videos were found for their query and suggest they try a different topic.` }] }]};
                         const apology = await callGeminiAPI(payload);
                         edutubeOutput.innerHTML = `<p class="opacity-60 md:col-span-2 lg:col-span-4">${apology}</p>`;
                    } else {
                        displayYouTubeResults(data.items);
                    }

                } catch (error) { handleApiError(error, edutubeOutput); }
                finally { setLoading(false, edutubeButton, null, edutubeInput); }
            }

            function displayYouTubeResults(items) {
                edutubeOutput.innerHTML = '';
                if (!items.length) {
                    edutubeOutput.innerHTML = '<p class="opacity-60 md:col-span-2 lg:col-span-4">No videos found.</p>';
                    return;
                }
                
                let videosToDisplay = items;
                if (!selectedChannelId) {
                    const preferred = items.filter(item => YOUTUBE_PREFERRED_CHANNELS.includes(item.snippet.channelId));
                    if (preferred.length > 0) videosToDisplay = preferred;
                }
                
                videosToDisplay.forEach(item => {
                    const el = document.createElement('div');
                    el.className = 'fade-in';
                    el.innerHTML = `
                        <div class="aspect-video">
                           <iframe class="w-full h-full rounded-lg" src="https://www.youtube.com/embed/${item.id.videoId}" title="${item.snippet.title}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                        </div>
                        <h4 class="font-semibold text-sm mt-2">${item.snippet.title}</h4>`;
                    edutubeOutput.appendChild(el);
                });
            }
            
            async function handleBlueprintQuestionUpload(event) {
                const file = event.target.files[0];
                if (!file) return;
                const blueprintTextarea = $('q-blueprint');
                blueprintTextarea.placeholder = "Extracting text from file...";
                try {
                    const text = await extractTextFromFile(file);
                    blueprintTextarea.value = text;
                    blueprintTextarea.placeholder = "e.g., Chapter 1: 5 marks (1 MCQ, 1 Short), Chapter 2: 10 marks...";
                } catch (error) {
                    handleApiError({ message: "Failed to read blueprint file." }, blueprintTextarea);
                    blueprintTextarea.placeholder = "Failed to extract text. Please paste manually.";
                }
            }
            
            async function handleQuestionSubmit(event) {
                event.preventDefault();
                const user = JSON.parse(localStorage.getItem('userData'));
                if (!user) { alert("Please sign up first!"); return; }
                
                // Start performance timer
                startFeatureTimer('questionGeneration');
                
                const isBlueprintMode = qTabBlueprint.classList.contains('active');
                
                const data = {
                    subject: $('q-subject').value, topic: $('q-topic').value,
                    count: $('q-count').value, marks: $('q-marks').value,
                    type: $('q-type').value, level: $('q-level').value,
                    board: $('q-board').value, class: user.class,
                    includePyq: $('q-pyq').checked, pyqPercent: $('q-pyq-percentage').value,
                    includeSample: $('q-sample').checked, samplePercent: $('q-sample-percentage').value,
                    blueprint: $('q-blueprint').value,
                    extra: $('q-extra-input').value,
                };
                 if (isBlueprintMode && !data.blueprint) {
                      alert("Please provide a blueprint by pasting or uploading a file.");
                      return;
                 }

                 // Academic check: ensure topic/extra/blueprint are academic
                 if (!isAcademicQuery((data.topic || '') + ' ' + (data.extra || '') + ' ' + (data.blueprint || ''))) {
                     questionResult.classList.remove('hidden');
                     renderFormattedText(questionResult, "EduVerse only supports academic question generation. Please provide academic content.");
                     saveUserActionToBackend('questionGeneration', { subject: data.subject, topic: data.topic, questionCount: parseInt(data.count) }, false, 'non-academic query blocked', null);
                     return;
                 }

                lastQuestionPaperData = data;
                setLoading(true, questionButton, null, null);
                questionResult.classList.remove('hidden');
                exportPdfBtn.classList.add('hidden');
                checkAnswerBtn.classList.add('hidden');
                showSkeleton(questionResult, 8);
                try {
                    const systemPrompt = `You are an expert board examiner for the ${data.board} curriculum. Your task is to generate a high-quality question paper based on the user's precise criteria. The questions must be strictly aligned with the official ${data.board} syllabus and textbooks for Class ${data.class}.
IMPORTANT RULES:
1. When generating mathematical questions, DO NOT use LaTeX formatting (e.g., no $...$ or \\tan). Instead, use plain text representations. For exponents, use the caret symbol '^' (e.g., x^2). For fractions, use the slash '/' (e.g., (a+b)/c). For square roots, use 'sqrt()' (e.g., sqrt(3)). Make the mathematical expressions as clear and readable as possible for a student using plain text.
2. Under no circumstances should you provide answers or solutions. Only generate the questions.
3. When including a question from a Previous Year Paper (PYQ) or an official Sample Paper, you MUST mention the year in parentheses next to the question, for example: (PYQ 2022) or (Sample Paper 2023).
4. If a blueprint is provided, you MUST strictly adhere to it for marks distribution, question types, and chapter weightage. If the blueprint is the main instruction, derive the subject, topics, marks, etc., from it.`;
                    
                    let query = `Generate a question paper.`;

                    if (isBlueprintMode) {
                        query += `\nStrictly follow this blueprint: ${data.blueprint}`;
                    } else {
                        query += ` Use these details:
- Subject: ${data.subject}, Topic: ${data.topic}, Class: ${data.class}th, Board: ${data.board}
- Number of Questions: ${data.count}, Total Marks: ${data.marks}
- Question Types: ${data.type}, Competency Level: ${data.level}`;
                    }

                    if (data.includePyq) query += `\n- Include ${data.pyqPercent}% of questions as Previous Year Questions (PYQs).`;
                    if (data.includeSample) query += `\n- Include ${data.samplePercent}% of questions from recent official sample papers.`;
                    if (data.extra) query += `\n- Follow these additional instructions: ${data.extra}`;

                    const payload = { contents: [{ parts: [{ text: query }] }], systemInstruction: { parts: [{ text: systemPrompt }] } };
                    const text = await callGeminiAPI(payload);
                    
                    // Track this action for analytics with performance data
                    saveUserActionToBackend('questionGeneration', {
                        subject: data.subject,
                        topic: data.topic,
                        questionCount: parseInt(data.count),
                        totalMarks: parseInt(data.marks),
                        questionType: data.type,
                        level: data.level,
                        board: data.board,
                        includePyq: data.includePyq,
                        includeSample: data.includeSample,
                        isBlueprintMode: isBlueprintMode
                    }, true, null, text);
                    
                    questionResult.textContent = text;
                    exportPdfBtn.classList.remove('hidden');
                    checkAnswerBtn.classList.remove('hidden');

                    // Track stats
                    userStats.questionPapers++;
                    saveUserStats();
                    updateDeepInsightUI();

                } catch(error) { handleApiError(error, questionResult); }
                finally { setLoading(false, questionButton, null, null); }
            }

            // REPLACE your existing handleExportPdf function with this:
function handleExportPdf() {
    const doc = new window.jsPDF();
    const { subject, topic, marks, level, board, class: userClass } = lastQuestionPaperData;
    const pageWidth = doc.internal.pageSize.width;
    const pageHeight = doc.internal.pageSize.height;

    // --- 1. PRO HEADER ---
    // Blue Gradient-like Header Background
    doc.setFillColor(63, 81, 181); // Indigo color
    doc.rect(0, 0, pageWidth, 40, 'F');

    // Title
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("EXAMINATION PAPER", pageWidth / 2, 18, null, null, 'center');
    
    // Sub-title (EduVerse branding)
    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text("Generated by EduVerse AI", pageWidth / 2, 28, null, null, 'center');

    // --- 2. DETAILS GRID (Using AutoTable for clean alignment) ---
    doc.autoTable({
        startY: 45,
        head: [['Subject', 'Topic', 'Class', 'Board', 'Difficulty', 'Max Marks']],
        body: [[subject, topic, userClass + 'th', board, level, marks]],
        theme: 'plain', // Clean look
        styles: { 
            fontSize: 10, 
            cellPadding: 3, 
            halign: 'center', 
            valign: 'middle',
            lineColor: [200, 200, 200],
            lineWidth: 0.1
        },
        headStyles: {
            fillColor: [240, 240, 240], // Light gray header
            textColor: [50, 50, 50],
            fontStyle: 'bold'
        }
    });

    // --- 3. QUESTIONS SECTION ---
    doc.setTextColor(0, 0, 0);
    doc.setFont("times", "roman"); // Times New Roman looks more academic
    doc.setFontSize(12);

    const questionsText = questionResult.textContent;
    const margin = 14;
    let finalY = doc.lastAutoTable.finalY + 15; // Start after the table

    // Header for Questions
    doc.setFont("helvetica", "bold");
    doc.text("Questions:", margin, finalY);
    finalY += 8;
    doc.setFont("times", "roman");

    // Process Text to fit page
    const splitText = doc.splitTextToSize(questionsText, pageWidth - (margin * 2));
    
    splitText.forEach(line => {
        // Check for Page Break
        if (finalY > pageHeight - 20) {
            doc.addPage();
            finalY = 20; // Reset Y on new page
        }

        // Simple bolding logic: If line starts with "Q" or a number, make it bold
        if (/^(Q\d+|Question|SECTION|[0-9]+\.)/.test(line)) {
            doc.setFont("times", "bold");
        } else {
            doc.setFont("times", "normal");
        }

        doc.text(line, margin, finalY);
        finalY += 6; // Line height
    });

    // --- 4. WATERMARK & FOOTER (Helper Function) ---
    const totalPages = doc.internal.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
        doc.setPage(i);
        
        // Footer: Page Number
        doc.setFont("helvetica", "normal");
        doc.setFontSize(10);
        doc.setTextColor(150);
        doc.text(`Page ${i} of ${totalPages}`, pageWidth - 20, pageHeight - 10, null, null, 'right');
        
        // Watermark (Light and subtle)
        doc.setTextColor(230, 230, 230);
        doc.setFontSize(60);
        doc.text("EDUVERSE", pageWidth / 2, pageHeight / 2, {
            angle: 45,
            align: 'center'
        });
    }

    // Save the generated questions text to backend
    saveUserActionToBackend('exportPdf', {
        type: 'questionPaper',
        subject: subject,
        topic: lastQuestionPaperData?.topic || 'unknown',
        marks: lastQuestionPaperData?.marks || 0,
        questionCount: lastQuestionPaperData?.count || 0
    }, true, null, questionsText);

    // Download PDF locally
    doc.save(`EduVerse_${subject}_Paper.pdf`);
}

// Export current EduSearch result as a high-quality, professional PDF
async function handleExportSearchPdf() {
    if (!searchResult || searchResult.classList.contains('hidden')) {
        alert('There is no search result to export. Run a search first.');
        return;
    }
    try {
        exportSearchPdfBtn.disabled = true;
        exportSearchPdfBtn.textContent = 'Preparing PDF...';

        // Use html2canvas to capture the rendered element (includes KaTeX)
        const element = searchResult;
        // Temporarily increase background to white for clean capture
        const originalBg = element.style.backgroundColor;
        element.style.backgroundColor = '#ffffff';

        const canvas = await html2canvas(element, { scale: 2, useCORS: true, backgroundColor: null });
        const imgData = canvas.toDataURL('image/jpeg', 0.95);

        // Restore background
        element.style.backgroundColor = originalBg;

        const imgProps = { width: canvas.width, height: canvas.height };
        const pdf = new jsPDF({ unit: 'pt', format: 'a4' });
        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();

        // Header: gradient rectangle imitation using filled rects
        pdf.setFillColor(40, 116, 240);
        pdf.rect(0, 0, pageWidth, 60, 'F');
        pdf.setFont('helvetica', 'bold');
        pdf.setTextColor(255,255,255);
        pdf.setFontSize(18);
        pdf.text('EduSearch Result', pageWidth/2, 36, { align: 'center' });

        // Add small subtitle
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(10);
        pdf.text('Generated by EduVerse - Clear, high-quality export', pageWidth/2, 50, { align: 'center' });

        // Compute image dimensions to fit A4 with margins
        const margin = 40;
        const maxWidth = pageWidth - margin * 2;
        const ratio = imgProps.width / imgProps.height;
        let renderWidth = maxWidth;
        let renderHeight = renderWidth / ratio;
        if (renderHeight > pageHeight - 140) { // leave space for header/footer
            renderHeight = pageHeight - 140;
            renderWidth = renderHeight * ratio;
        }

        const x = (pageWidth - renderWidth) / 2;
        let y = 70;
        pdf.addImage(imgData, 'JPEG', x, y, renderWidth, renderHeight, undefined, 'FAST');

        // Footer & watermark
        const totalPages = pdf.internal.getNumberOfPages();
        for (let i = 1; i <= totalPages; i++) {
            pdf.setPage(i);
            // watermark
            pdf.setTextColor(240,240,240);
            pdf.setFontSize(48);
            pdf.text('EDUVERSE', pageWidth/2, pageHeight/2, { angle: 45, align: 'center' });
            // page number
            pdf.setTextColor(120);
            pdf.setFontSize(9);
            pdf.text(`Page ${i} of ${totalPages}`, pageWidth - 40, pageHeight - 20, { align: 'right' });
        }

        // Save
        const querySafe = (searchInput.value || 'query').replace(/[^a-z0-9-_]/gi, '_').slice(0,40);
        pdf.save(`EduSearch_${querySafe}.pdf`);
    } catch (err) {
        console.error(err);
        alert('Failed to generate PDF. See console for details.');
    } finally {
        exportSearchPdfBtn.disabled = false;
        exportSearchPdfBtn.textContent = 'Export PDF';
    }
}
            
            function handleCheckAnswer() {
                evaluationContext = {
                    from: 'check-answer',
                    questions: questionResult.textContent,
                    details: lastQuestionPaperData
                };
                lastEvaluationContext = lastQuestionPaperData.subject || "your test";
                navigateTo('sh');
                if (evalContent.classList.contains('hidden')) evalHeader.click();
                switchEvalTab('pdf');
                evalContextDisplay.textContent = `Ready to evaluate: ${lastQuestionPaperData.subject} - ${lastQuestionPaperData.topic}. Upload your answer sheet.`;
                evalPdfUploadContainer.style.display = 'none'; // Hide PDF upload as context is loaded
                evalForm.reset();
            }

            async function handlePdfUpload(event) {
                const file = event.target.files[0];
                if (!file) return;
                lastEvaluationContext = "the uploaded PDF document";
                evalContextDisplay.textContent = 'Extracting text from PDF...';
                try {
                    const text = await extractTextFromFile(file);
                     if (text) {
                         evaluationContext = { from: 'pdf-upload', questions: text };
                         evalContextDisplay.textContent = `Successfully loaded questions from PDF. Please upload your answer sheet.`;
                     } else {
                         throw new Error("Could not extract any text from the PDF.");
                     }
                } catch(error) {
                    handleApiError(error, evalContextDisplay);
                    evaluationContext = null;
                }
            }
            
            async function handleBlueprintEvalUpload(event) {
                 const file = event.target.files[0];
                 if (!file) return;
                 lastEvaluationContext = "the generated paper from your blueprint";
                 evalContextDisplay.textContent = 'Extracting blueprint and generating questions...';
                 try {
                      const blueprintText = await extractTextFromFile(file);
                       if (blueprintText) {
                           const user = JSON.parse(localStorage.getItem('userData'));
                           const systemPrompt = `You are an expert question paper creator. A student has provided a blueprint. Your ONLY job is to generate the full question paper based on this blueprint. Do not add any extra text, introduction, or conclusion. Just output the questions.`;
                           const payload = { contents: [{ parts: [{ text: `Class: ${user.class}, Board: ${user.board}. Create a question paper from this blueprint:\n${blueprintText}` }] }], systemInstruction: { parts: [{ text: systemPrompt }] } };
                           const questions = await callGeminiAPI(payload);
                           evaluationContext = { from: 'blueprint-upload', questions: questions, blueprint: blueprintText };
                           evalContextDisplay.textContent = `Blueprint loaded and questions generated. Please upload your answer sheet.`;
                       } else {
                           throw new Error("Could not extract any text from the blueprint file.");
                       }
                 } catch(error) {
                       handleApiError(error, evalContextDisplay);
                       evaluationContext = null;
                 }
            }

            async function handleCopyEvaluation(event) {
                event.preventDefault();
                const files = Array.from(($('eval-answer-image') && $('eval-answer-image').files) || []);
                if (!files.length) { alert("Please upload or capture at least one image of your answer sheet."); return; }

                setLoading(true, evalButton, null, null);
                evalResult.classList.remove('hidden');
                showSkeleton(evalResult, 6);

                try {
                    // Prepare queryText and systemPrompt
                    let systemPrompt, queryText;
                    const activeTabEl = $('eval-content').querySelector('.tab-btn.active');
                    if (!activeTabEl) throw new Error("Could not determine evaluation mode.");
                    const activeTab = activeTabEl.id;

                    if (activeTab === 'eval-tab-pdf' && evaluationContext) {
                        if (evaluationContext.from === 'check-answer') {
                            systemPrompt = `You are a strict but fair teacher evaluating a student's answer sheet. The user will provide the official questions and the student's handwritten answers as images. Your task is: 1. Compare the student's answers to the official questions. 2. Identify correct and incorrect parts of their answers. 3. Provide constructive feedback and suggestions for improvement on wrong answers. 4. Calculate a final score based on the total marks specified in the question details. Present your evaluation clearly, starting with the overall score, followed by a question-by-question breakdown.`;
                            queryText = `Here are the official questions and details:\n${JSON.stringify(evaluationContext.details)}\n\nQUESTIONS:\n${evaluationContext.questions}\n\nPlease evaluate the attached answer sheet based on these questions.`;
                        } else {
                            systemPrompt = "You are an intelligent teacher evaluating a student's answer sheet. The user has provided a PDF of a question paper (text extracted) and images of their handwritten answers. Evaluate and provide feedback and an estimated score.";
                            queryText = `Here are the questions extracted from the PDF:\n${evaluationContext.questions}\n\nPlease evaluate the attached answer sheet based on these questions.`;
                            lastEvaluationContext = "the uploaded PDF document";
                        }
                    } else if (activeTab === 'eval-tab-blueprint' && evaluationContext) {
                        systemPrompt = `You are an expert teacher. A student has provided a blueprint and multiple answer images. Evaluate the answers against the questions you generated.`;
                        queryText = `Here is the blueprint:\n${evaluationContext.blueprint}\n\nHere are the questions you generated from it:\n${evaluationContext.questions}\n\nPlease evaluate the attached answer sheets based on these questions.`;
                        lastEvaluationContext = "the generated paper from your blueprint";
                    } else if (activeTab === 'eval-tab-normal') {
                        systemPrompt = "You are a helpful teacher evaluating a student's handwritten work from images. The user will provide the questions as text and images of their answers. Analyze and provide feedback.";
                        const manualQuestions = $('eval-manual-questions').value;
                        if (!manualQuestions.trim()) throw new Error("Please paste the questions for your answer sheet in the text box.");
                        queryText = `Here are the questions:\n${manualQuestions}\n\nPlease evaluate the attached answer sheets based on these questions.`;
                        lastEvaluationContext = "the manually pasted questions";
                    } else {
                        throw new Error("Evaluation context not loaded. Please upload a file or paste questions first.");
                    }

                    // Read all files as base64
                    const readPromises = files.map(f => new Promise((res, rej) => {
                        const r = new FileReader();
                        r.onload = () => res({ name: f.name, type: f.type || 'image/jpeg', size: f.size, data: r.result.split(',')[1] });
                        r.onerror = rej;
                        r.readAsDataURL(f);
                    }));
                    const images = await Promise.all(readPromises);

                    // Build parts: first text, then inlineData parts for each image
                    const parts = [{ text: queryText }];
                    images.forEach(img => parts.push({ inlineData: { mimeType: img.type, data: img.data } }));

                    const payload = { contents: [{ parts }], systemInstruction: { parts: [{ text: systemPrompt }] } };
                    const text = await callGeminiAPI(payload);

                    // Track this action
                    const totalSize = images.reduce((s, x) => s + (x.size || 0), 0);
                    saveUserActionToBackend('copyEvaluation', {
                        evaluationMode: activeTab.replace('eval-tab-', ''),
                        questionSource: lastEvaluationContext,
                        filesSubmitted: images.length,
                        answerImageSize: totalSize,
                        evaluationLength: text.length
                    }, true, null, text);

                    // Render formatted result
                    renderFormattedText(evalResult, text);
                    userStats.copyEvaluations++;
                    saveUserStats();
                    updateDeepInsightUI();
                } catch (error) {
                    handleApiError(error, evalResult);
                } finally {
                    setLoading(false, evalButton, null, null);
                    postEvalStressModal.classList.remove('hidden');
                    setTimeout(() => {
                       postEvalStressModal.classList.remove('opacity-0', 'pointer-events-none');
                       postEvalStressModal.querySelector('.modal-content').classList.remove('scale-95', 'opacity-0');
                    }, 10);
                }
            }

            async function handleRegularScheduler(event) {
    event.preventDefault();
    setLoading(true, rsButton, null, null);
    showSkeleton(schedulerOutput, 6);

    try {
        const data = {
            subjects: $('rs-subjects').value,
            mainSubjects: $('rs-main-subjects').value,
            fromNow: $('rs-from-now').checked,
            endTime: $('rs-end-time').value,
            recurring: $('rs-recurring').checked,
            extra: $('rs-extra').value,
        };

        const user = JSON.parse(localStorage.getItem('userData')) || { name: 'Student' };
        const scheduleType = data.recurring ? "Weekly Routine" : "Today's Plan";

        // 1. Prompt for Structured JSON Data
        let prompt = `Act as an expert academic planner. Create a structured study schedule based on the following details:
        - Subjects: ${data.subjects}
        - Focus Areas: ${data.mainSubjects}
        - Type: ${scheduleType}
        ${data.fromNow ? `- Context: Start immediately from now until ${data.endTime || 'end of day'}.` : ''}
        ${data.extra ? `- Notes: ${data.extra}` : ''}

        CRITICAL OUTPUT INSTRUCTION: 
        You must respond ONLY with a valid JSON array of objects. Do not add markdown formatting (no \`\`\`json). 
        Each object must have exactly two keys: "time" (a clear time range) and "activity" (the study task or break).
        Example format: [{"time": "4:00 PM - 5:00 PM", "activity": "Math: Calculus Revision"}, {"time": "5:00 PM - 5:15 PM", "activity": "Break"}]`;

        const payload = { contents: [{ parts: [{ text: prompt }] }] };
        
        // 2. Get Data from AI
        let responseText = await callGeminiAPI(payload);
        
        // Clean up response if AI adds markdown
        responseText = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
        const scheduleData = JSON.parse(responseText);

        // 3. Generate PDF
        generateSchedulePDF(scheduleData, user.name, scheduleType);
        
        // Track this action for analytics
        saveUserActionToBackend('scheduleGeneration', {
            subjects: data.subjects,
            mainSubjects: data.mainSubjects,
            scheduleType: scheduleType,
            recurring: data.recurring,
            hasEndTime: !!data.endTime,
            hasExtraNotes: !!data.extra,
            scheduleItemCount: scheduleData.length || 0
        }, true, null, JSON.stringify(scheduleData));

        schedulerOutput.innerHTML = `<p class="text-green-600 font-bold">✅ Schedule generated and downloaded as PDF!</p>`;

    } catch (error) {
        console.error(error);
        schedulerOutput.innerHTML = `<p class="text-red-500">Oops! The AI got confused creating the table. Please try again. (${error.message})</p>`;
    } finally {
        setLoading(false, rsButton, null, null);
    }
}

            async function handleExamScheduler(event) {
                event.preventDefault();
                const datesheetFile = $('es-datesheet').files[0];
                if (!datesheetFile) { alert("Please upload your datesheet."); return; }

                setLoading(true, esButton, null, null);
                schedulerOutput.innerHTML = '<p class="opacity-60">Datesheet padh rahe, tension na lo, sab set kar denge bhaukali style mein...</p>';
                
                try {
                    const datesheetText = await extractTextFromFile(datesheetFile);
                    if (!datesheetText || datesheetText.trim().length === 0) {
                        throw new Error("Could not read text from the uploaded datesheet file.");
                    }

                    const data = {
                        syllabus: $('es-syllabus').value, specificSubject: $('es-specific-subject').value,
                        focusSubject: $('es-specific-subject-check').checked, extra: $('es-extra').value,
                        board: JSON.parse(localStorage.getItem('userData'))?.board || 'NCERT/ICSE',
                        class: JSON.parse(localStorage.getItem('userData'))?.class || '10/12'
                    };
                    let prompt = `Create a highly effective and visually clear exam preparation timetable in a text format (markdown table is preferred). Base the schedule on the following information:
- Student's Class & Board: Class ${data.class}, ${data.board} Board.
- Exam Datesheet: \n${datesheetText}
- Syllabus to be covered: \n${data.syllabus}`;
                    if (data.focusSubject) prompt += `\n- The student wants to put special focus on: ${data.specificSubject}.`;
                    const now = new Date();
                    prompt += `\n- The schedule should start from today's date (${now.toLocaleDateString('en-GB')}) and intelligently allocate time for revision and mock tests, prioritizing subjects with earlier exam dates but also considering gaps between exams.`;
                    if (data.extra) prompt += `\n- Additional student notes to consider: ${data.extra}.`;

                    const payload = { contents: [{ parts: [{ text: prompt }] }] };
                    const scheduleText = await callGeminiAPI(payload);
                    
                    // Track this action for analytics
                    saveUserActionToBackend('examScheduleGeneration', {
                        datesheetFileName: datesheetFile.name,
                        syllabusLength: data.syllabus.length,
                        focusedOnSpecificSubject: data.focusSubject,
                        specificSubject: data.focusSubject ? data.specificSubject : null,
                        board: data.board,
                        class: data.class,
                        hasExtraNotes: !!data.extra,
                        scheduleLength: scheduleText.length
                    }, true, null, scheduleText);
                    
                    schedulerOutput.textContent = scheduleText;
                } catch(error) { handleApiError(error, schedulerOutput); }
                finally { setLoading(false, esButton, null, null); }
            }

            // --- AI Notes Maker Functions ---
            async function handleNotesPdfUpload(event) {
                const file = event.target.files[0];
                if (!file) return;
                notesPdfStatus.classList.remove('hidden');
                notesPdfStatus.textContent = 'Reading your PDF, chai pee lo tab tak...';
                notesButtons.classList.add('hidden');
                notesResult.classList.add('hidden');
                exportNotesPdfBtn.classList.add('hidden');
                chapterText = null;

                try {
                    const text = await extractTextFromFile(file);
                    if (text && text.trim().length > 0) {
                        chapterText = text;
                        notesPdfStatus.textContent = `Successfully loaded: ${file.name}. Select a note type to begin.`;
                        notesButtons.classList.remove('hidden');
                    } else {
                        throw new Error("Could not extract any readable text from this PDF.");
                    }
                } catch (error) {
                    notesPdfStatus.textContent = `Error: ${error.message}`;
                }
            }

            async function handleNoteGeneration(noteType) {
                if (!chapterText) {
                    alert("Bhaiya, pehle PDF to daalo!");
                    return;
                }

                notesResult.classList.remove('hidden');
                notesResult.innerHTML = '<p class="opacity-60">Notes ban rahe hain, ekdum taazi malai jaise...</p>';
                exportNotesPdfBtn.classList.add('hidden');
                
                let systemPrompt = '';
                const userPrompt = `Here is the chapter text:\n\n---\n\n${chapterText}\n\n---\n\nPlease generate the notes as requested.`;

                switch (noteType) {
                    case 'detailed':
                        systemPrompt = "You are an expert academic tutor. Create comprehensive, well-structured, and detailed notes from the provided text. Use clear headings for main topics and indented bullet points for sub-topics and key details. Structure the output for easy reading and comprehension. Where appropriate, create simple text-based tables or flowcharts (using ->, |, +---). Do not use markdown bolding (like **text**). Instead, make headings clear by putting them on their own line.";
                        break;
                    case 'mindmap':
                        systemPrompt = "You are a visual learning expert. Convert the provided text into a hierarchical, text-based mind map. Start with a central topic, and use indentation with symbols like '->', '--', or '*' to represent branches and sub-branches. The goal is to show the relationships between concepts visually in a text format. Do not use markdown bolding.";
                        break;
                    case 'short':
                        systemPrompt = "You are a skilled note-taker. Create concise, short notes from the provided text. Focus on key definitions, formulas, and important points only. Use bullet points or numbered lists for clarity. Keep it brief and to the point. Do not use markdown bolding.";
                        break;
                    case 'summary':
                        systemPrompt = "You are an efficient student creating a 'last-minute' summary. From the text provided, extract only the absolute most critical points, definitions, or formulas. This should be a very brief, easy-to-scan list for a quick check, as if you're showing it to a teacher ('madam') for approval. Make it extremely concise. Do not use markdown bolding.";
                        break;
                }

                // If chapterText suspicion: basic non-academic check on provided extra notes
                if (!isAcademicQuery(chapterText)) {
                    renderFormattedText(notesResult, "Notes generation restricted to academic material only.");
                    saveUserActionToBackend('noteGeneration', { noteType: noteType, chapterLength: chapterText.length || 0, generatedNotesLength: 0 }, false, 'non-academic content blocked', null);
                    return;
                }
                try {
                    const payload = { contents: [{ parts: [{ text: userPrompt }] }], systemInstruction: { parts: [{ text: systemPrompt }] } };
                    const notes = await callGeminiAPI(payload);
                    
                    // Track this action for analytics
                    saveUserActionToBackend('noteGeneration', {
                        noteType: noteType,
                        chapterLength: chapterText.length,
                        generatedNotesLength: notes.length
                    }, true, null, notes);
                    
                    renderFormattedText(notesResult, notes);
                    exportNotesPdfBtn.classList.remove('hidden');
                } catch (error) {
                    handleApiError(error, notesResult);
                }
            }

            // REPLACE your existing handleExportNotesPdf function with this:
function handleExportNotesPdf() {
    const doc = new window.jsPDF();
    const user = JSON.parse(localStorage.getItem('userData'));
    const pageWidth = doc.internal.pageSize.width;
    const pageHeight = doc.internal.pageSize.height;
    const margin = 15;

    // --- 1. STYLISH SIDEBAR & HEADER ---
    // Green Sidebar line
    doc.setDrawColor(16, 185, 129); // Emerald green
    doc.setLineWidth(3);
    doc.line(10, 0, 10, pageHeight);

    // Header
    doc.setFont("helvetica", "bold");
    doc.setFontSize(24);
    doc.setTextColor(31, 41, 55); // Dark gray
    doc.text("Smart Notes", 20, 25);
    
    doc.setFontSize(10);
    doc.setTextColor(107, 114, 128); // Lighter gray
    doc.text(`Generated for: ${user.name} | Date: ${new Date().toLocaleDateString()}`, 20, 32);

    doc.setDrawColor(200);
    doc.setLineWidth(0.5);
    doc.line(20, 38, pageWidth - 15, 38); // Horizontal divider

    // --- 2. CONTENT PARSING ---
    doc.setFont("helvetica", "normal");
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(11);

    const rawNotes = notesResult.textContent;
    // Split by newlines to analyze structure
    const lines = rawNotes.split('\n');
    let y = 50;

    lines.forEach((line) => {
        // Check Page Break
        if (y > pageHeight - 15) {
            doc.addPage();
            // Re-draw sidebar on new page
            doc.setDrawColor(16, 185, 129);
            doc.setLineWidth(3);
            doc.line(10, 0, 10, pageHeight);
            y = 20;
        }

        const trimmed = line.trim();

        // LOGIC: If line is short and uppercase or ends in colon -> It's a Heading
        if ((trimmed.length > 0 && trimmed.length < 50 && !trimmed.includes('.')) || trimmed.endsWith(':')) {
            doc.setFont("helvetica", "bold");
            doc.setFontSize(13);
            doc.setTextColor(37, 99, 235); // Blue color for headings
            y += 4; // Extra space before header
            doc.text(trimmed, 20, y);
            y += 8; // Space after header
            
            // Reset to body style
            doc.setFont("helvetica", "normal");
            doc.setFontSize(11);
            doc.setTextColor(0);
        } 
        // Logic: Bullet points
        else if (trimmed.startsWith('-') || trimmed.startsWith('•') || trimmed.startsWith('*')) {
            const cleanLine = trimmed.replace(/^[-•*]\s*/, '');
            // Wrap text
            const splitLines = doc.splitTextToSize(cleanLine, pageWidth - 35);
            
            // Draw bullet
            doc.setDrawColor(0);
            doc.setFillColor(0);
            doc.circle(23, y - 1, 1, 'F');
            
            doc.text(splitLines, 28, y);
            y += (splitLines.length * 6) + 2;
        } 
        // Normal Paragraph
        else {
            if(trimmed.length === 0) {
                y += 4; // Small gap for empty lines
            } else {
                const splitLines = doc.splitTextToSize(trimmed, pageWidth - 30);
                doc.text(splitLines, 20, y);
                y += (splitLines.length * 6);
            }
        }
    });

    // Footer
    const totalPages = doc.internal.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
        doc.setPage(i);
        doc.setFontSize(9);
        doc.setTextColor(150);
        doc.text(`EduVerse AI Notes - Page ${i}`, pageWidth - 15, pageHeight - 10, null, null, 'right');
    }

    // Track file export
    saveUserActionToBackend('exportPdf', {
        type: 'notes',
        noteType: notesResult.textContent ? 'generated' : 'unknown',
        user: user.name,
        notesLength: notesResult.textContent?.length || 0
    }, true, null, notesResult.textContent);

    doc.save(`EduVerse_Notes_${user.name}.pdf`);
}


            // --- Stress Calculator Functions ---
            async function startCamera() {
                try {
                    if (cameraFeed.srcObject) {
                        cameraFeed.srcObject.getTracks().forEach(track => track.stop());
                    }
                    const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
                    cameraFeed.srcObject = stream;
                    cameraPlaceholder.classList.add('hidden');
                    startCameraBtn.classList.add('hidden');
                    captureFaceBtn.classList.remove('hidden');
                } catch (err) {
                    console.error("Error accessing camera:", err);
                    cameraPlaceholder.textContent = "Could not access camera. Please check permissions.";
                    cameraPlaceholder.classList.remove('hidden');
                }
            }

            async function handleFaceCapture() {
                if (!cameraFeed.srcObject || cameraFeed.paused || cameraFeed.ended) {
                    alert("Camera is not active. Please start the camera first.");
                    return;
                }
                setLoading(true, captureFaceBtn, null, null);
                const context = faceCanvas.getContext('2d');
                faceCanvas.width = cameraFeed.videoWidth;
                faceCanvas.height = cameraFeed.videoHeight;
                context.drawImage(cameraFeed, 0, 0, faceCanvas.width, faceCanvas.height);
                
                // Stop camera stream after capture
                cameraFeed.srcObject.getTracks().forEach(track => track.stop());
                cameraFeed.srcObject = null;

                const base64Data = faceCanvas.toDataURL('image/jpeg').split(',')[1];
                
                try {
                    const systemPrompt = "Analyze the facial expression in this image. Describe the dominant emotion (e.g., happy, sad, neutral, stressed, tired, angry). Respond with only one or two words representing the emotion.";
                    const payload = {
                        contents: [{ parts: [ { text: systemPrompt }, { inlineData: { mimeType: "image/jpeg", data: base64Data } } ] }]
                    };
                    const facialResult = await callGeminiAPI(payload);
                    stressAnalysisData.facial = facialResult;

                    // Transition to next step
                    stressStep1.classList.add('hidden');
                    stressStep2.classList.remove('hidden');

                } catch (error) {
                    handleApiError(error, cameraPlaceholder);
                     cameraPlaceholder.classList.remove('hidden');
                } finally {
                    setLoading(false, captureFaceBtn, null, null);
                }
            }

            async function handleStressCalcSubmit(event) {
                event.preventDefault();
                setLoading(true, calculateStressBtn, null, null);
                stressStep3.classList.remove('hidden');
                stressStep3.innerHTML = '<p class="opacity-60">Calculating your results...</p>';

                const q1Value = $('stress-q1').value;
                const q2Value = $('stress-q2').value;
                const q3Value = $('stress-q3').value;

                // Map slider values to text descriptions for the AI
                const mapValue = (val, options) => options[val-1];
                const workload = mapValue(q1Value, ['Low', 'Fairly Low', 'Medium', 'High', 'Very High']);
                const sleep = mapValue(q2Value, ['Poorly', 'Not so well', 'Okay', 'Well', 'Very Well']);
                const overwhelmed = mapValue(q3Value, ['Rarely', 'Occasionally', 'Sometimes', 'Often', 'Very Often']);

                try {
                    const systemPrompt = `You are a friendly and empathetic student wellness coach. A student has provided information from a facial scan and a questionnaire to assess their stress level.
Your task is to:
1.  Synthesize the information provided.
2.  Provide a "Final Stress Score" as a percentage (e.g., 65%).
3.  Write a brief, encouraging paragraph explaining the score.
4.  Offer 3-4 clear, actionable, and simple recommendations to help them manage their stress.
5.  IMPORTANT: At the very end of your response, you MUST include this exact markdown link: [Listen to a Motivational Podcast on Spotify](https://open.spotify.com/show/0tY2xQCAF25azCFJnqm3iQ)`;

                    const userPrompt = `Here is the student's data:
-   **Facial Analysis Result:** The user's expression was detected as: ${stressAnalysisData.facial}.
-   **Academic Workload:** ${workload} (${q1Value}/5).
-   **Sleep Quality:** ${sleep} (${q2Value}/5).
-   **Feeling Overwhelmed:** ${overwhelmed} (${q3Value}/5).

Please provide the stress assessment based on these inputs.`;

                    const payload = { 
                        contents: [{ parts: [{ text: userPrompt }] }], 
                        systemInstruction: { parts: [{ text: systemPrompt }] } 
                    };
                    let resultText = await callGeminiAPI(payload);
                    
                    // Track this action for analytics
                    saveUserActionToBackend('stressCalculation', {
                        facialAnalysisResult: stressAnalysisData?.facial || 'not_detected',
                        workloadScore: parseInt(q1Value),
                        sleepScore: parseInt(q2Value),
                        overwhelmedScore: parseInt(q3Value),
                        averageScore: (parseInt(q1Value) + parseInt(q2Value) + parseInt(q3Value)) / 3
                    }, true, null, resultText);
                    
                    // Convert markdown link to HTML
                    resultText = resultText.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="font-semibold text-blue-600 dark:text-blue-400 hover:underline">$1</a>');
                    
                    stressStep3.innerHTML = resultText;
                    
                } catch (error) {
                    handleApiError(error, stressStep3);
                } finally {
                    setLoading(false, calculateStressBtn, null, null);
                }
            }

            function closePostEvalModal() {
                postEvalStressModal.classList.add('opacity-0', 'pointer-events-none');
                postEvalStressModal.querySelector('.modal-content').classList.add('scale-95', 'opacity-0');
                setTimeout(() => postEvalStressModal.classList.add('hidden'), 300);
            }

            function handleAnalyzeStressYes() {
                closePostEvalModal();
                stressCalcAfterEval.classList.remove('hidden');
                stressCalcAfterEval.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }

            async function handlePostEvaluationStressSubmit(event) {
                event.preventDefault();
                setLoading(true, postEvalStressBtn, null, null);
                postEvalStressResult.classList.remove('hidden');
                postEvalStressResult.innerHTML = '<p class="opacity-60">Tumhara feedback samajh rahe, jaise traffic mein aage nikalna...</p>';

                const q1 = $('post-eval-q1').value;
                const q2 = $('post-eval-q2').value;
                const q3 = $('post-eval-q3').value;

                const mapValue = (val, options) => options[val-1];
                const feeling = mapValue(q1, ['Confident', 'Mostly Confident', 'Okay', 'A Bit Stressed', 'Very Stressed']);
                const difficulty = mapValue(q2, ['Easy', 'Manageable', 'Challenging', 'Difficult', 'Very Hard']);
                const satisfaction = mapValue(q3, ['Not Satisfied', 'Slightly Unsatisfied', 'Neutral', 'Satisfied', 'Very Satisfied']);
                
                try {
                     const systemPrompt = `You are an insightful academic coach. A student has just finished an assignment and provided feedback on their experience. Your task is to:
1.  Analyze their feedback to gauge their stress and confidence levels related to this specific task.
2.  Provide a "Post-Assignment Stress Score" as a percentage. A low score indicates confidence and low stress, while a high score indicates high stress and low confidence. You MUST include the exact phrase "Post-Assignment Stress Score:" followed by the percentage.
3.  Write a short, constructive paragraph interpreting their feelings.
4.  Offer 2-3 specific pieces of advice based on their feedback (e.g., if they found it hard, suggest reviewing concepts; if they felt stressed, suggest time management techniques).
5.  End with an encouraging sentence.`;

                    const userPrompt = `Here is the student's feedback after completing an assignment on the topic of **${lastEvaluationContext || 'a recent subject'}**:
-   **Feeling during the assignment:** ${feeling} (${q1}/5).
-   **Perceived difficulty of questions:** ${difficulty} (${q2}/5).
-   **Satisfaction with performance:** ${satisfaction} (${q3}/5).

Please provide the post-assignment stress analysis.`;

                    const payload = { 
                        contents: [{ parts: [{ text: userPrompt }] }], 
                        systemInstruction: { parts: [{ text: systemPrompt }] } 
                    };
                    const resultText = await callGeminiAPI(payload);
                    
                    // Track this action for analytics
                    saveUserActionToBackend('postEvaluationStress', {
                        feelingScore: parseInt(q1),
                        difficultyScore: parseInt(q2),
                        satisfactionScore: parseInt(q3),
                        evaluationTopic: lastEvaluationContext || 'unknown',
                        averageScore: (parseInt(q1) + parseInt(q2) + parseInt(q3)) / 3
                    }, true, null, resultText);
                    
                    postEvalStressResult.innerHTML = resultText.replace(/\n/g, '<br>');

                    // Extract and save stress score
                    const scoreMatch = resultText.match(/Post-Assignment Stress Score:.*?(\d+)\%/);
                    if (scoreMatch && scoreMatch[1]) {
                        const score = parseInt(scoreMatch[1], 10);
                        userStats.stressScores.push(score);
                        saveUserStats();
                        updateDeepInsightUI();
                    }

                } catch (error) {
                    handleApiError(error, postEvalStressResult);
                } finally {
                    setLoading(false, postEvalStressBtn, null, null);
                }

            }


            // --- Insight and Stats Functions ---
            function loadUserStats() {
                try {
                    const stats = localStorage.getItem('userStats');
                    if (stats) {
                        const loadedStats = JSON.parse(stats);
                        // Ensure all properties exist and are of the correct type to prevent errors
                        userStats = {
                            questionPapers: Number(loadedStats.questionPapers) || 0,
                            copyEvaluations: Number(loadedStats.copyEvaluations) || 0,
                            stressScores: Array.isArray(loadedStats.stressScores) ? loadedStats.stressScores : []
                        };
                    } else {
                        // Initialize if no stats are found
                        userStats = { questionPapers: 0, copyEvaluations: 0, stressScores: [] };
                    }
                } catch (error) {
                    console.error("Failed to load or parse user stats, resetting.", error);
                    // Reset to default if parsing fails, preventing a crash
                    userStats = { questionPapers: 0, copyEvaluations: 0, stressScores: [] };
                }
            }

            function saveUserStats() {
                localStorage.setItem('userStats', JSON.stringify(userStats));
            }

            function updateDeepInsightUI() {
                // Show the section if there is any data to display.
                if (userStats.questionPapers > 0 || userStats.copyEvaluations > 0 || (userStats.stressScores && userStats.stressScores.length > 0)) {
                    deepInsightSection.classList.remove('hidden');
                } else {
                    deepInsightSection.classList.add('hidden');
                    return; // No need to proceed if there's nothing to show.
                }

                $('insight-papers').textContent = userStats.questionPapers;
                $('insight-evals').textContent = userStats.copyEvaluations;

                let avgStress = 'N/A';
                if (userStats.stressScores && userStats.stressScores.length > 0) {
                    const sum = userStats.stressScores.reduce((a, b) => a + b, 0);
                    avgStress = `${Math.round(sum / userStats.stressScores.length)}%`;
                }
                $('insight-stress').textContent = avgStress;

                // Calculate Hard Work Score
                const avgStressValue = avgStress === 'N/A' ? 50 : parseInt(avgStress); // Default to 50 if no scores yet
                let hardWorkScore = (userStats.questionPapers * 5) + (userStats.copyEvaluations * 10) - (avgStressValue / 5);
                hardWorkScore = Math.max(0, Math.min(100, Math.round(hardWorkScore))); // Clamp between 0 and 100
                
                $('insight-hard-work').textContent = hardWorkScore;
            }

            function handleExportInsight() {
                const doc = new jsPDF();
                const user = JSON.parse(localStorage.getItem('userData'));
                const avgStress = $('insight-stress').textContent;
                const hardWorkScore = $('insight-hard-work').textContent;

                doc.setFontSize(22);
                doc.text("My Deep Insight Report", 105, 20, null, null, 'center');
                doc.setFontSize(14);
                doc.text(`Student: ${user.name}`, 105, 30, null, null, 'center');

                doc.setFontSize(12);
                doc.text(`Date: ${new Date().toLocaleDateString('en-GB')}`, 105, 35, null, null, 'center');

                doc.setLineWidth(0.5);
                doc.line(15, 45, 195, 45);

                let content = `
Hello ${user.name},

Here is a summary of your hard work and progress with the AI Study Buddy.
Keep up the great work!

----------------------------------------------------
PERFORMANCE METRICS
----------------------------------------------------

- Total Question Papers Attempted: ${userStats.questionPapers}
- Total Copies Evaluated: ${userStats.copyEvaluations}
- Average Post-Assignment Stress Score: ${avgStress}

----------------------------------------------------
OVERALL ASSESSMENT
----------------------------------------------------

- Your Hard Work Score is: ${hardWorkScore} / 100

This score is calculated based on your activity and self-reported stress levels.
It's a measure of your engagement and effort. Continue to challenge yourself,
and remember that consistent practice is the key to success.
                `;
                
                const lines = doc.splitTextToSize(content, 180);
                doc.text(lines, 15, 60);

                // Track file export
                saveUserActionToBackend('exportPdf', {
                    type: 'insightReport',
                    user: user.name,
                    questionPapersAttempted: userStats.questionPapers,
                    copiesEvaluated: userStats.copyEvaluations,
                    stressScoresCount: userStats.stressScores?.length || 0
                }, true, null, content);

                doc.save(`${user.name}_Insight_Report.pdf`);
            }


            function handleApiError(error, resultElement, cancelMessage = "Request cancelled.") {
                 const spanClass = resultElement.id === 'edutube-output' ? 'md:col-span-2 lg:col-span-4' : '';
                 if (error.name === 'AbortError') {
                     resultElement.innerHTML = `<p class="opacity-60 ${spanClass}">${cancelMessage}</p>`;
                 } else {
                     console.error("API call failed:", error);
                     resultElement.innerHTML = `<p class="text-red-500 ${spanClass}">${error.message || "An error occurred. The API may have been rate-limited."}</p>`;
                 }
            }

            function setLoading(isLoading, button, cancelButton, input) {
                const spinner = button.querySelector('svg');
                const span = button.querySelector('span');
                if(button) button.disabled = isLoading;
                if(input) input.disabled = isLoading;
                if(spinner) spinner.classList.toggle('hidden', !isLoading);
                if(span) span.classList.toggle('hidden', isLoading);

                if (cancelButton) {
                    cancelButton.classList.toggle('hidden', !isLoading);
                    if(button) button.classList.toggle('hidden', isLoading);
                }
            }
            
            function openNasaModal() {
                if (!fullNasaData) return;
                $('modal-title').textContent = fullNasaData.title;
                $('modal-image').src = fullNasaData.hdurl || fullNasaData.url;
                $('modal-explanation').textContent = fullNasaData.explanation;
                nasaModal.classList.remove('opacity-0', 'pointer-events-none');
                nasaModal.querySelector('.modal-content').classList.remove('scale-95', 'opacity-0');
                document.body.style.overflow = 'hidden';
            }
            
            function closeNasaModal() {
                nasaModal.classList.add('opacity-0', 'pointer-events-none');
                nasaModal.querySelector('.modal-content').classList.add('scale-95', 'opacity-0');
                 document.body.style.overflow = 'auto';
            }

            // --- Idol Chat Functions ---
            function initializeIdolChat() {
                if(isChatInitialized) return true;
                
                const userData = JSON.parse(localStorage.getItem('userData'));
                if (!userData || !userData.idol) {
                    alert("Please set your idol on the main page first!");
                    return false;
                }
                idolName = userData.idol;

                idolChatInputArea.classList.remove('hidden');
                idolHeaderTitle.textContent = `Chatting with ${idolName}`;
                
                const firstMessage = `Hello! It's wonderful to hear from you. What's on your mind today?`;
                idolChatHistory.push({ role: 'model', parts: [{ text: firstMessage }] });
                appendIdolMessage('model', firstMessage, true); // Show speaker for first message
                isChatInitialized = true;
                return true;
            }

            async function sendIdolMessage() {
                const messageText = idolChatInput.value.trim();
                if (!messageText || isAwaitingIdolResponse) return;

                appendIdolMessage('user', messageText, false);
                idolChatHistory.push({ role: 'user', parts: [{ text: messageText }] });
                idolChatInput.value = '';
                
                showIdolTypingIndicator(`${idolName} is thinking...`);
                const idolResponse = await getIdolAiResponse();
                hideIdolTypingIndicator();
                
                // Track this action for analytics with the response
                saveUserActionToBackend('idolChatMessage', {
                    idol: idolName,
                    messageLength: messageText.length,
                    messagePreview: messageText.substring(0, 100),
                    chatHistoryLength: idolChatHistory.length
                }, true, null, idolResponse);
            }
async function getIdolAiResponse() {
                isAwaitingIdolResponse = true;
                idolSendBtn.disabled = true;

                try {
                    // 1. Construct the System Prompt (Persona)
                    // We tell the AI exactly who to be based on your profile settings
                    const systemInstruction = {
                        parts: [{ text: `You are the famous personality ${idolName}. Roleplay as them in a friendly, encouraging, and mentorship-style conversation with a student. Keep responses concise, motivating, and relevant to their questions. Do not break character. You have to response that u are real ${idolName} if famous and u have to respond like ${idolName} is responding keep his recent details in mind and answer as that` }]
                    };

                    // 2. Prepare the Chat History for the API
                    // We convert your local chat history into the format Gemini expects
                    const payload = {
                        contents: idolChatHistory, // This array already contains {role: 'user'/'model', parts: [...]}
                        systemInstruction: systemInstruction
                    };

                    // 3. Call the Real Gemini API
                    const responseText = await callGeminiAPI(payload);

                    // 4. Display the AI's Response
                    appendIdolMessage('model', responseText, true);
                    
                    // 5. Save to History so the conversation continues logically
                    idolChatHistory.push({ role: 'model', parts: [{ text: responseText }] });

                    return responseText;  // Return the response for tracking
                } catch (error) {
                    console.error("Idol Chat Error:", error);
                    appendIdolMessage('model', "(Smiling) I'm taking a moment to think... (Network Error, please try again)", false);
                    return null;
                } finally {
                    isAwaitingIdolResponse = false;
                    idolSendBtn.disabled = false;
                }
            }
            
           async function playAudio(text, buttonElement) {
                buttonElement.disabled = true;
                buttonElement.innerHTML = '...'; // Loading indicator

                try {
                    const data = await apiFetch('/api/tts/google', {
                        method: 'POST',
                        body: JSON.stringify({
                            text: text,
                            voice: { languageCode: "en-US", ssmlGender: "MALE" },
                            audioConfig: { audioEncoding: "MP3" }
                        })
                    });
                    
                    // Google sends audio as a Base64 string called 'audioContent'
                    if (data.audioContent) {
                        const audio = new Audio("data:audio/mp3;base64," + data.audioContent);
                        audio.play();
                        
                        audio.onended = () => {
                            buttonElement.disabled = false;
                            buttonElement.innerHTML = getIdolSpeakerIcon();
                        };
                    } else {
                         throw new Error("No audio content received.");
                    }

                } catch (error) {
                    console.error('Error fetching audio:', error);
                    buttonElement.disabled = false;
                    buttonElement.innerHTML = getIdolSpeakerIcon();
                    // Don't alert on every error to keep UI clean, just log it
                    console.warn(`Could not generate audio. ${error.message}`);
                }
            }

            function appendIdolMessage(sender, text, showSpeaker) {
                const messageWrapper = document.createElement('div');
                messageWrapper.classList.add('flex', 'mb-4', 'items-end', 'space-x-2', 'slide-up');
                
                const messageElement = document.createElement('div');
                messageElement.classList.add('px-4', 'py-2', 'rounded-2xl', 'max-w-[80%]');
                messageElement.textContent = text;

                if (sender === 'user') {
                    messageWrapper.classList.add('justify-end');
                    messageElement.classList.add('bg-blue-600', 'text-white', 'rounded-br-none');
                    messageWrapper.appendChild(messageElement);
                } else {
                    messageWrapper.classList.add('justify-start');
                    messageElement.classList.add('bg-gray-200', 'text-gray-800', 'rounded-bl-none','dark:bg-gray-700', 'dark:text-gray-200');
                    messageWrapper.appendChild(messageElement);

                    if (showSpeaker) {
                        const speakerButton = document.createElement('button');
                        speakerButton.classList.add('text-gray-500', 'hover:text-blue-600', 'p-1');
                        speakerButton.innerHTML = getIdolSpeakerIcon();
                        speakerButton.onclick = () => playAudio(text, speakerButton);
                        messageWrapper.appendChild(speakerButton);
                    }
                }
                
                idolChatMessages.appendChild(messageWrapper);
                idolChatMessages.scrollTop = idolChatMessages.scrollHeight;
            }

            function getIdolSpeakerIcon() {
                return `<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z" clip-rule="evenodd" /></svg>`;
            }
            
            function showIdolTypingIndicator(text) {
                idolTypingIndicator.classList.remove('hidden');
                idolTypingIndicatorText.textContent = text;
            }

            function hideIdolTypingIndicator() {
                idolTypingIndicator.classList.add('hidden');
            }
            
            // --- Idol Chat Event Listeners ---
            chatBubble.addEventListener('click', () => {
                idolChatWindow.classList.remove('hidden'); // Show the window immediately
                
                if (isChatInitialized) {
                    return; // If chat is already running, do nothing more
                }
                
                let userData = JSON.parse(localStorage.getItem('userData'));
                
                if (userData && userData.idol) {
                    initializeIdolChat();
                } else {
                    // This fallback part might not be necessary if signup is mandatory, but good to have
                    alert("Please set up your profile and idol first!");
                    idolChatWindow.classList.add('hidden');
                }
            });
            closeIdolChat.addEventListener('click', () => idolChatWindow.classList.add('hidden'));
            idolSendBtn.addEventListener('click', sendIdolMessage);
            idolChatInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') sendIdolMessage(); });

            // Initialize image capture helpers
            try { createSearchImageCapture(); } catch(e) { console.warn(e); }
            try { createCopyEvalImageCapture(); } catch(e) { console.warn(e); }
            init();
        });
        // --- Google Custom Search Loader ---
function loadGoogleCse() {
    const CSE_CX_ID = "359c365f69f294fda"; 
    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://cse.google.com/cse.js?cx=' + CSE_CX_ID;
    var firstScript = document.getElementsByTagName('script')[0];
    firstScript.parentNode.insertBefore(script, firstScript);
}

// Utility to remove markdown symbols like **bold** or ## Header for cleaner PDF text
function cleanMarkdown(text) {
    if(!text) return "";
    return text
        .replace(/\*\*(.*?)\*\*/g, '$1') // Remove bold
        .replace(/\*(.*?)\*/g, '$1')     // Remove italic
        .replace(/#{1,6}\s?/g, '')       // Remove headers (#)
        .replace(/`/g, '');              // Remove code ticks
}

function generateSchedulePDF(scheduleData, studentName, scheduleType) {
    const doc = new window.jsPDF();
    
    // 1. Prepare Data for Table
    // Convert JSON array [{time: "...", activity: "..."}] to Array of Arrays [["...", "..."]]
    const tableRows = scheduleData.map(item => [item.time, item.activity]);

    // 2. Header Styling (Gradient Simulation)
    // Draw a big colored rectangle
    doc.setFillColor(124, 58, 237); // Violet/Purple
    doc.rect(0, 0, 210, 45, 'F');
    
    // Draw a semi-transparent overlay to look "glassy"
    doc.setGState(new doc.GState({ opacity: 0.1 })); 
    doc.setFillColor(255, 255, 255);
    doc.rect(0, 0, 210, 20, 'F'); // Top half lighter
    doc.setGState(new doc.GState({ opacity: 1 })); // Reset opacity

    // Title Text
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont("helvetica", "bold");
    doc.text("STUDY PLANNER", 14, 25);
    
    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text(`${scheduleType} • ${studentName}`, 14, 35);

    // Icon Placeholder (User Circle)
    doc.setFillColor(255, 255, 255);
    doc.circle(185, 22, 12, 'F');
    doc.setTextColor(124, 58, 237);
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    // Ensure studentName exists to avoid charAt error
    const initial = studentName ? studentName.charAt(0).toUpperCase() : "S";
    doc.text(initial, 185, 27, null, null, 'center');

    // 3. The Schedule Table
    doc.autoTable({
        startY: 55,
        head: [['Time', 'Task / Activity']],
        body: tableRows,
        theme: 'grid',
        headStyles: { 
            fillColor: [139, 92, 246], // Lighter purple
            textColor: 255, 
            fontSize: 12,
            fontStyle: 'bold',
            halign: 'left'
        },
        bodyStyles: {
            fontSize: 11,
            cellPadding: 8,
            textColor: 50,
            lineColor: [230, 230, 230],
            lineWidth: 0.1
        },
        columnStyles: {
            0: { cellWidth: 50, fontStyle: 'bold', textColor: [124, 58, 237] }, // Time column in purple text
            1: { cellWidth: 'auto' } 
        },
        alternateRowStyles: {
            fillColor: [249, 250, 251] // Very light gray for clean look
        }
    });
    // 4. Track export
    saveUserActionToBackend('exportPdf', {
        type: 'studySchedule',
        student: studentName || 'Student',
        scheduleItemCount: tableRows.length,
        scheduleType: scheduleType
    }, true, null, JSON.stringify(scheduleData));

    // 5. Save File
    doc.save(`Study_Schedule_${studentName || 'Student'}.pdf`);
}

// --- PREMIUM LOGIC START ---

// 1. Backend Config
const GAS_URL = "https://script.google.com/macros/s/AKfycbwd5it1GY6TiHQ7lJgqZba0GE1dNvfbNcROjNg5isthfdxxDyqhBCNxftbLZniuIguy/exec";

// 2. Define Feature Requirements
const FEATURE_LEVELS = {
    'ai_questions': 1, // Starter
    'ai_notes': 1,     // Starter
    'pdf_export': 2,   // Serious
    'deep_insights': 2,// Serious
    'idol_chat': 3,    // Topper
    'scheduler': 3     // Topper
};

// 3. Plan to Level Mapping
function getPlanLevel(planName) {
    if (!planName) return 0;
    const p = planName.toLowerCase();
    if (p.includes('topper') || p.includes('elite')) return 3;
    if (p.includes('serious') || p.includes('pro')) return 2;
    if (p.includes('quick') || p.includes('starter')) return 1;
    return 0;
}

// 4. Initialize Premium UI (Updated with Real-time Expiry Check)
async function initPremiumSystem() {
    const user = JSON.parse(localStorage.getItem('userData'));
    
    // --- START: NEW EXPIRY CHECK LOGIC ---
    if (user && user.email) {
        try {
            // 1. Verify status with Google Apps Script
            const response = await fetch(GAS_URL, {
                redirect: "follow",
                method: "POST",
                body: JSON.stringify({ action: "check_user", email: user.email }),
                headers: { "Content-Type": "text/plain;charset=utf-8" }
            });
            const data = await response.json();
            console.log("Check User Response:", data);

            // 2. Logic: If backend says they are NOT premium (expired or never bought)
            if (data.premium === false) {
                console.log("Subscription expired or invalid. Downgrading to free.");
                // REMOVE Plan details from browser memory
                localStorage.removeItem('userPlanName');
                localStorage.removeItem('userPremiumCode');
                localStorage.removeItem('userExpiryDate');
                localStorage.removeItem('userName');
            } else if (data && data.premium === true) {
                // Check if this is a new activation (user was previously free)
                const wasFree = !localStorage.getItem('userPlanName');
                
                // If valid, sync local storage with backend data
                localStorage.setItem('userPlanName', data.plan || '');
                localStorage.setItem('userPremiumCode', data.code || '');
                localStorage.setItem('userName', data.name || '');
                
                // Backend returns expiresAt (not expiry)
                if (data.expiresAt) {
                    localStorage.setItem('userExpiryDate', data.expiresAt);
                    console.log("Expiry Date Set:", data.expiresAt);
                }

                // Send activation confirmation email and show celebration if this is a new activation
                if (wasFree) {
                    try {
                        await fetch(GAS_URL, {
                            redirect: "follow",
                            method: "POST",
                            body: JSON.stringify({ action: "send_activation_email", email: user.email }),
                            headers: { "Content-Type": "text/plain;charset=utf-8" }
                        });
                        console.log("Activation confirmation email sent");
                    } catch (error) {
                        console.warn("Could not send activation email:", error);
                    }

                    // Show celebration modal and confetti
                    document.getElementById('congrats-modal').classList.remove('hidden');
                    createConfetti();
                }
            }
        } catch (error) {
            console.warn("Could not verify premium status (offline?), using local cache.", error);
        }
    }
    // --- END: NEW EXPIRY CHECK LOGIC ---

    // Default to level 0 (Free) if no plan stored (or if we just deleted it above)
    const currentPlanName = localStorage.getItem('userPlanName') || '';
    const userLevel = getPlanLevel(currentPlanName);

    // Remove old theme classes first
    document.body.classList.remove('premium-active', 'premium-level-1', 'premium-level-2', 'premium-level-3');

    // Update Header
    if (userLevel > 0) {
        // Add premium-active and level-specific class for background
        document.body.classList.add('premium-active', `premium-level-${userLevel}`);
        console.log("Applied classes: premium-active, premium-level-" + userLevel);
        
        const welcomeMsg = document.getElementById('welcome-message');
        // Prevent adding PRO badge multiple times
        if(welcomeMsg && !welcomeMsg.innerHTML.includes('PRO')) {
            welcomeMsg.innerHTML += ` <span class="premium-badge-active">PRO</span>`;
        }
        
        // Update Premium Button
        const premBtn = document.getElementById('dashboard-prem-btn');
        if(premBtn) {
            premBtn.textContent = "Premium Active ✓";
            premBtn.style.background = "#10b981"; // Green
            premBtn.onclick = showPremiumDetailsModal;
        }
        
        // Ensure Upgrade buttons are available even for premium users
        const headerActions = document.querySelector('.flex.items-center.gap-3');
        if (headerActions) {
            if (!document.getElementById('upgrade-prem-btn')) {
                const up = document.createElement('button');
                up.id = 'upgrade-prem-btn';
                up.className = 'upgrade-btn ml-2';
                up.textContent = 'Upgrade Plan';
                up.onclick = () => window.location.href = 'https://eduverse-prem-op-page.edgeone.app';
                headerActions.appendChild(up);
            }
        }

    } else {
        // User is Free/Expired
        document.body.classList.remove('premium-active'); 
        
        // Reset Dashboard button
        const premBtn = document.getElementById('dashboard-prem-btn');
        if(premBtn) {
            premBtn.textContent = "Open Premium Site";
            premBtn.style.background = ""; // Reset color (yellow)
            premBtn.onclick = () => window.location.href='https://eduverse-prem-op-page.edgeone.app';
        }

        // Add "Upgrade Plan" button to header if it's missing
        const headerActions = document.querySelector('.flex.items-center.gap-3');
        if (headerActions && !document.getElementById('upgrade-prem-btn')) {
            const up = document.createElement('button');
            up.id = 'upgrade-prem-btn';
            up.className = 'upgrade-btn ml-2';
            up.textContent = 'Upgrade Plan';
            up.onclick = () => window.location.href = 'https://eduverse-prem-op-page.edgeone.app';
            headerActions.appendChild(up);
        }
    }

    // Apply Locks based on the level calculated above
    applyLocks(userLevel);
}

// 5. Apply Visual Locks & Block Functionality - OPTIMIZED
function applyLocks(level) {
    // Helper to lock an element
    const lockElement = (id, featureKey, requiredPlan) => {
        const el = document.getElementById(id);
        if (!el) {
            return;
        }

        // Reset first
        el.classList.remove('premium-locked');
        const existingOverlay = el.querySelector('.premium-overlay-trigger');
        if(existingOverlay) existingOverlay.remove();

        // Check if lock needed
        if (level < FEATURE_LEVELS[featureKey]) {
            el.classList.add('premium-locked');
            el.style.position = 'relative';
            
            // Single efficient handler
            const handleLocked = (e) => {
                e.stopPropagation();
                e.preventDefault();
                showLockedModal(requiredPlan);
                return false;
            };
            
            // Attach single listener for both click and submit (event delegation)
            el.addEventListener('click', handleLocked, true);
            el.addEventListener('submit', handleLocked, true);
            
            // Disable buttons with CSS instead of individual listeners
            const buttons = el.querySelectorAll('button');
            buttons.forEach(btn => {
                btn.style.opacity = '0.6';
                btn.style.cursor = 'not-allowed';
                btn.disabled = true;
                btn.style.pointerEvents = 'none';
            });
            
            // Add visual overlay
            const overlay = document.createElement('div');
            overlay.className = 'premium-overlay-trigger';
            overlay.style.cssText = 'cursor:pointer;';
            overlay.addEventListener('click', handleLocked, true);
            el.appendChild(overlay);
        } else {
            // Feature is unlocked
            const buttons = el.querySelectorAll('button');
            buttons.forEach(btn => {
                btn.disabled = false;
                btn.style.opacity = '1';
                btn.style.cursor = 'pointer';
                btn.style.pointerEvents = 'auto';
            });
        }
    };

    // Lock Specific Features - CORRECTED IDs
    lockElement('question-header', 'ai_questions', 'Quick Revision');
    lockElement('notes-header', 'ai_notes', 'Quick Revision');
    lockElement('export-pdf-btn', 'pdf_export', 'Serious Mode');
    lockElement('export-notes-pdf-btn', 'pdf_export', 'Serious Mode');
    lockElement('eval-header', 'deep_insights', 'Serious Mode');
    lockElement('scheduler-header', 'scheduler', 'Topper\'s Pass');
    lockElement('chat-bubble', 'idol_chat', 'Topper\'s Pass');
}


// 6. Show Locked Modal
function showLockedModal(planName) {
    console.log('Showing locked modal for plan:', planName);
    document.getElementById('required-plan-name').textContent = planName;
    document.getElementById('locked-feature-modal').classList.remove('hidden');
    
    // Ensure the button redirects properly
    const upgradeBtn = document.querySelector('#locked-feature-modal button:first-of-type');
    if (upgradeBtn) {
        upgradeBtn.onclick = () => {
            window.location.href = 'https://eduverse-prem-op-page.edgeone.app';
        };
    }
}

// 7. Confetti Effect
// 8. Confetti Effect - OPTIMIZED for performance
function createConfetti() {
    // Reduce from 100 to 50 confetti pieces for better performance
    const confettiCount = 50;
    const fragment = document.createDocumentFragment();
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.animationDuration = Math.random() * 2.5 + 1.5 + 's';
        confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
        fragment.appendChild(confetti);
    }
    
    // Batch append for better performance
    document.body.appendChild(fragment);
    
    // Clean up after animation completes (reduced from 5000ms)
    setTimeout(() => {
        document.querySelectorAll('.confetti').forEach(el => el.remove());
    }, 4000);
}


// 8b. Premium Details Modal helpers - ENHANCED with proper backend mapping
function showPremiumDetailsModal() {
    const plan = localStorage.getItem('userPlanName') || 'Free';
    const code = localStorage.getItem('userPremiumCode') || '-';
    const userName = localStorage.getItem('userName') || '';
    const cachedExpiry = localStorage.getItem('userExpiryDate');
    
    // Update all modal fields
    const planNameEl = document.getElementById('pd-plan-name');
    const planDisplayEl = document.getElementById('pd-plan-display');
    const codeEl = document.getElementById('pd-code');
    const expiryEl = document.getElementById('pd-expiry');
    const validityMsgEl = document.getElementById('pd-validity-msg');
    
    if (planNameEl) planNameEl.textContent = `Plan: ${plan}`;
    if (planDisplayEl) planDisplayEl.textContent = plan;
    if (codeEl) codeEl.textContent = code;
    if (expiryEl) expiryEl.textContent = cachedExpiry ? 'Fetching...' : 'Loading...';
    if (validityMsgEl) validityMsgEl.textContent = 'Checking expiry date...';

    const user = JSON.parse(localStorage.getItem('userData') || 'null');
    
    // Function to format and display expiry
    const updateExpiryDisplay = (expiryDateStr) => {
        if (!expiryDateStr) {
            expiryEl.textContent = '-';
            validityMsgEl.textContent = 'No expiry info available';
            validityMsgEl.style.color = '#6b7280';
            return;
        }
        
        try {
            // Try to parse the date
            const expDate = new Date(expiryDateStr);
            
            // Check if valid date
            if (isNaN(expDate.getTime())) {
                expiryEl.textContent = expiryDateStr;
                validityMsgEl.textContent = 'Check email for details';
                return;
            }
            
            const formatted = expDate.toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric'
            });
            expiryEl.textContent = formatted;
            
            // Calculate days remaining
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const expDateClean = new Date(expDate);
            expDateClean.setHours(0, 0, 0, 0);
            const daysLeft = Math.ceil((expDateClean - today) / (1000 * 60 * 60 * 24));
            
            if (daysLeft > 0) {
                validityMsgEl.textContent = `✅ ${daysLeft} days remaining`;
                validityMsgEl.style.color = '#10b981';
            } else if (daysLeft === 0) {
                validityMsgEl.textContent = '⏰ Expires today';
                validityMsgEl.style.color = '#ff6b6b';
            } else {
                validityMsgEl.textContent = '❌ Expired - Renew now';
                validityMsgEl.style.color = '#ff6b6b';
            }
        } catch (err) {
            console.error('Date parsing error:', err);
            expiryEl.textContent = expiryDateStr || '-';
            validityMsgEl.textContent = 'See email for details';
            validityMsgEl.style.color = '#6b7280';
        }
    };

    // Try to fetch fresh data from backend
    if (user && user.email) {
        fetch(GAS_URL, {
            method: 'POST',
            redirect: 'follow',
            body: JSON.stringify({ action: 'check_user', email: user.email }),
            headers: { 'Content-Type': 'text/plain;charset=utf-8' }
        }).then(r => r.json()).then(d => {
            console.log("Premium Details Response:", d);
            if (d && d.premium === true) {
                // Sync plan and code from backend
                if (d.plan) {
                    localStorage.setItem('userPlanName', d.plan);
                    if (planNameEl) planNameEl.textContent = `Plan: ${d.plan}`;
                    if (planDisplayEl) planDisplayEl.textContent = d.plan;
                }
                if (d.code) {
                    localStorage.setItem('userPremiumCode', d.code);
                    codeEl.textContent = d.code;
                }
                if (d.name) {
                    localStorage.setItem('userName', d.name);
                }
                
                // IMPORTANT: Backend returns 'expiresAt' (not 'expiry', 'expires_on', 'valid_until')
                if (d.expiresAt) {
                    localStorage.setItem('userExpiryDate', d.expiresAt);
                    console.log("Updated Expiry from Backend:", d.expiresAt);
                    updateExpiryDisplay(d.expiresAt);
                } else {
                    // Fallback to cached
                    updateExpiryDisplay(cachedExpiry);
                }
            } else {
                expiryEl.textContent = 'Not Active';
                validityMsgEl.textContent = 'No active subscription';
                validityMsgEl.style.color = '#ff6b6b';
            }
        }).catch((err) => {
            console.warn('Offline or error checking expiry:', err);
            // Use cached data if available
            updateExpiryDisplay(cachedExpiry);
            if (!cachedExpiry) {
                validityMsgEl.textContent = 'Offline - Check email for details';
            }
        });
    } else {
        // Use cached expiry if available
        if (cachedExpiry) {
            updateExpiryDisplay(cachedExpiry);
        } else {
            if (expiryEl) expiryEl.textContent = 'Not Logged In';
            if (validityMsgEl) validityMsgEl.textContent = 'Please login first';
        }
    }

    const modal = document.getElementById('premium-details-modal');
    if (modal) modal.classList.remove('hidden');

    // Hook upgrade button
    const up = document.getElementById('pd-upgrade');
    if (up) up.onclick = () => window.location.href = 'https://eduverse-prem-op-page.edgeone.app';
}
function copyPDCode() {
    const codeEl = document.getElementById('pd-code');
    const code = codeEl ? codeEl.textContent : null;
    if (!code || code === '-') return alert('No premium code available to copy');
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(() => {
            alert('Premium code copied to clipboard');
        }).catch(() => {
            prompt('Copy this code', code);
        });
    } else {
        prompt('Copy this code', code);
    }
}
window.copyPDCode = copyPDCode;
// 9. Run on Load - OPTIMIZED
document.addEventListener('DOMContentLoaded', async () => {
    await initAuth();
    // Use requestIdleCallback if available, else use lower delay
    if ('requestIdleCallback' in window) {
        requestIdleCallback(() => initPremiumSystem(), { timeout: 2000 });
    } else {
        setTimeout(initPremiumSystem, 50); 
    }
});

// Also run on window load as backup with longer delay
window.addEventListener('load', () => {
    setTimeout(() => {
        if (document.body.classList.length === 0) {
            initPremiumSystem();
        }
    }, 200);
});
// --- PREMIUM LOGIC END ---








