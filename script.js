// Game Configuration
const CONFETTI_DURATION = 2000;
const NEXT_QUESTION_DELAY = 4000; // Increased to allow reading the explanation

// State
let currentQuestionIndex = 0;
let score = 0;
let isAnswered = false;

// Full Dataset
const questionsData = [
    {
        "id": 1,
        "english": "If a menstruating girl touches a jar of pickles (Achaar), they will rot.",
        "hindi": "",
        "answer": false,
        "fact": "Menstruation does not make your touch acidic or poisonous. Pickles spoil due to moisture or bacteria, not period blood. (Source: UNICEF)"
    },
    {
        "id": 2,
        "english": "Menstrual blood is \"dirty blood\" or toxins leaving the body.",
        "hindi": "",
        "answer": false,
        "fact": "Period blood is just blood, tissue, and nutrients that were meant to grow a baby. It is not toxic. (Source: WHO)"
    },
    {
        "id": 3,
        "english": "You should not wash your hair during your period.",
        "hindi": "",
        "answer": false,
        "fact": "Bathing and washing hair is crucial for hygiene. Warm water can actually help relieve cramps. (Source: UNFPA)"
    },
    {
        "id": 4,
        "english": "If you water a Tulsi plant while on your period, it will die.",
        "hindi": "",
        "answer": false,
        "fact": "Plants thrive on water and care. Your menstrual status has zero effect on plant biology. (Source: UNICEF India)"
    },
    {
        "id": 5,
        "english": "You must sleep on a separate mat on the floor during your period.",
        "hindi": "",
        "answer": false,
        "fact": "This is an old custom called \"Chhaupadi\" or segregation. You need comfort and rest, not isolation. (Source: United Nations)"
    },
    {
        "id": 6,
        "english": "Eating Papaya causes heavy bleeding or miscarriage during periods.",
        "hindi": "",
        "answer": false,
        "fact": "Ripe papaya is rich in vitamins and safe. Unripe papaya has latex which might trigger contractions, but ripe fruit is fine. (Source: Medical Consensus)"
    },
    {
        "id": 7,
        "english": "You cannot enter a kitchen or cook food while menstruating.",
        "hindi": "",
        "answer": false,
        "fact": "You are not \"impure.\" As long as your hands are washed, you can cook safely for anyone. (Source: Ministry of Health, India)"
    },
    {
        "id": 8,
        "english": "Menstrual pain (cramps) is just in your head; you should ignore it.",
        "hindi": "",
        "answer": false,
        "fact": "Dysmenorrhea is a real medical condition. Severe pain needs medical attention, not silence. (Source: ACOG)"
    },
    {
        "id": 9,
        "english": "You cannot exercise or play sports during your period.",
        "hindi": "",
        "answer": false,
        "fact": "Light exercise releases endorphins which act as natural painkillers and reduce cramps. (Source: UNICEF)"
    },
    {
        "id": 10,
        "english": "Using a tampon will take away your virginity.",
        "hindi": "",
        "answer": false,
        "fact": "Virginity is a social concept about sex. Tampons are hygiene products. They may stretch the hymen, but that does not mean you had sex. (Source: Planned Parenthood)"
    },
    {
        "id": 11,
        "english": "Eating curd (Dahi) or sour foods like Tamarind increases blood flow.",
        "hindi": "",
        "answer": false,
        "fact": "Sour foods do not affect the uterus. In fact, curd provides calcium which is good for bones. (Source: Indian Medical Association)"
    },
    {
        "id": 12,
        "english": "PMS (Mood Swings) is not real; women just act crazy.",
        "hindi": "",
        "answer": false,
        "fact": "Hormonal shifts (Estrogen/Progesterone drop) affect brain chemistry, causing genuine mood changes. (Source: Mayo Clinic)"
    },
    {
        "id": 13,
        "english": "You cannot get pregnant if you have sex during your period.",
        "hindi": "",
        "answer": false,
        "fact": "Sperm can survive for 5 days. If you have a short cycle, you can absolutely get pregnant. (Source: NHS)"
    },
    {
        "id": 14,
        "english": "Period blood smells because it is rotten.",
        "hindi": "",
        "answer": false,
        "fact": "It only has an odor when it hits the air and bacteria grow. Changing pads every 4-6 hours prevents this. (Source: UNICEF)"
    },
    {
        "id": 15,
        "english": "You should not touch cows or livestock, or they will become infertile.",
        "hindi": "",
        "answer": false,
        "fact": "This is a rural superstition. Animals are not affected by human menstruation. (Source: Veterinary Science)"
    },
    {
        "id": 16,
        "english": "You must bury your used pads/cloths to prevent \"Black Magic\".",
        "hindi": "",
        "answer": false,
        "fact": "You should dispose of them properly to prevent infection/pollution, not because of magic. (Source: Menstrual Hygiene Alliance India)"
    },
    {
        "id": 17,
        "english": "Walking barefoot during your period causes cramps.",
        "hindi": "",
        "answer": false,
        "fact": "While warmth helps cramps, walking barefoot itself does not cause them. (Source: Medical News Today)"
    },
    {
        "id": 18,
        "english": "A normal period cycle is exactly 28 days.",
        "hindi": "",
        "answer": false,
        "fact": "A \"normal\" cycle can be anywhere from 21 to 35 days. Every body is different. (Source: Office on Women's Health)"
    },
    {
        "id": 19,
        "english": "You should not look in a mirror during your period.",
        "hindi": "",
        "answer": false,
        "fact": "This is a superstition with no basis in reality. You look the same as always. (Source: Cultural Myth)"
    },
    {
        "id": 20,
        "english": "Drinking cold water makes menstrual blood clot inside you.",
        "hindi": "",
        "answer": false,
        "fact": "The stomach is separate from the uterus. Cold water does not freeze your period blood. (Source: Medical Mythbusters)"
    },
    {
        "id": 21,
        "english": "You are \"impure\" and cannot enter temples.",
        "hindi": "",
        "answer": false,
        "fact": "Menstruation is a biological process given by nature. Purity is about character, not biology. (Source: Modern Social Reform)"
    },
    {
        "id": 22,
        "english": "Only women get periods.",
        "hindi": "",
        "answer": false,
        "fact": "Trans men and non-binary people can also menstruate. Not all women menstruate (e.g., after menopause). (Source: LGBTQ+ Health)"
    },
    {
        "id": 23,
        "english": "Periods stop swimming from being safe; sharks will smell blood.",
        "hindi": "",
        "answer": false,
        "fact": "You can swim safely with a tampon or cup. Sharks do not care about period blood. (Source: Marine Biology)"
    },
    {
        "id": 24,
        "english": "Cloth pads are unhygienic and primitive.",
        "hindi": "",
        "answer": false,
        "fact": "Clean, sun-dried cotton cloth is safe and eco-friendly. It only becomes dangerous if not washed properly. (Source: Eco-Femme)"
    },
    {
        "id": 25,
        "english": "A missed period always means you are pregnant.",
        "hindi": "",
        "answer": false,
        "fact": "Stress, weight change, PCOS, or illness can also delay your period. (Source: WebMD)"
    },
    {
        "id": 26,
        "english": "Girls who start their period early are sexually active.",
        "hindi": "",
        "answer": false,
        "fact": "Menarche (first period) is genetic and nutritional, having nothing to do with sexual activity. (Source: UNICEF)"
    },
    {
        "id": 27,
        "english": "You lose a dangerous amount of blood during a period.",
        "hindi": "",
        "answer": false,
        "fact": "The average loss is only 2-3 tablespoons (30-50ml) over the whole week. (Source: PubMed)"
    },
    {
        "id": 28,
        "english": "Using a menstrual cup will make your uterus fall out.",
        "hindi": "",
        "answer": false,
        "fact": "Your cervix prevents anything from getting \"lost\" or pulling organs out. (Source: OBGYN)"
    },
    {
        "id": 29,
        "english": "You should not take painkillers for cramps; it affects fertility.",
        "hindi": "",
        "answer": false,
        "fact": "OTC painkillers like Ibuprofen are safe and effective for cramps when taken as directed. (Source: Doctors)"
    },
    {
        "id": 30,
        "english": "White discharge before a period is a sign of infection.",
        "hindi": "",
        "answer": false,
        "fact": "Clear/White discharge (Leukorrhea) is a normal self-cleaning mechanism of the vagina. (Source: Cleveland Clinic)"
    },
    {
        "id": 31,
        "english": "You should avoid touching boys/men or they will get sick.",
        "hindi": "",
        "answer": false,
        "fact": "Menstruation is not contagious. You cannot transmit \"sickness\" by touch. (Source: Biology 101)"
    },
    {
        "id": 32,
        "english": "It is shameful to buy pads in the open; wrap them in newspaper.",
        "hindi": "",
        "answer": false,
        "fact": "Pads are health products like soap or toothpaste. There is no shame in buying them. (Source: Niine Movement)"
    },
    {
        "id": 33,
        "english": "Heavy bleeding is good; it means you are very fertile.",
        "hindi": "",
        "answer": false,
        "fact": "Excessively heavy bleeding (Menorrhagia) can cause Anemia and should be checked by a doctor. (Source: WHO)"
    },
    {
        "id": 34,
        "english": "You should skip school during your period to rest.",
        "hindi": "",
        "answer": false,
        "fact": "With proper hygiene products, you can and should attend school and learn. (Source: UNESCO)"
    },
    {
        "id": 35,
        "english": "Eating Jaggery (Gur) helps with periods.",
        "hindi": "",
        "answer": true,
        "fact": "Jaggery is rich in iron, which helps replenish the blood loss and prevents anemia. (Source: Nutrition Science)"
    },
    {
        "id": 36,
        "english": "A hot water bottle helps cramps.",
        "hindi": "",
        "answer": true,
        "fact": "Heat relaxes the uterine muscles and increases blood flow, reducing pain. (Source: Healthline)"
    },
    {
        "id": 37,
        "english": "Yoga can cure all menstrual problems.",
        "hindi": "",
        "answer": false,
        "fact": "Yoga helps symptoms, but conditions like Endometriosis or PCOS need medical treatment. (Source: Yoga Journal)"
    },
    {
        "id": 38,
        "english": "Menstruation blood can be used for black magic.",
        "hindi": "",
        "answer": false,
        "fact": "This is a harmful superstition that endangers women. It is just biological waste. (Source: Rationalist Society)"
    },
    {
        "id": 39,
        "english": "If you use a tampon, it can get lost inside your body forever.",
        "hindi": "",
        "answer": false,
        "fact": "The vagina is a cul-de-sac (dead end). You can always reach it. (Source: Tampax)"
    },
    {
        "id": 40,
        "english": "Irregular periods are fine when you are a teenager.",
        "hindi": "",
        "answer": true,
        "fact": "It takes 1-2 years after puberty for the cycle to regulate. However, if it's very erratic, see a doctor. (Source: AAP)"
    },
    {
        "id": 41,
        "english": "Chocolate helps with PMS.",
        "hindi": "",
        "answer": true,
        "fact": "Dark Chocolate contains magnesium which can help relax muscles and improve mood. (Source: Nutritionists)"
    },
    {
        "id": 42,
        "english": "You shouldn't wash your private parts with soap.",
        "hindi": "",
        "answer": true,
        "fact": "The vagina is self-cleaning. Use water only; soap can disturb the pH balance. (Source: Gynae Advice)"
    },
    {
        "id": 43,
        "english": "Sleeping on your stomach reduces cramps.",
        "hindi": "",
        "answer": false,
        "fact": "Sleeping in the fetal position (curled up) is usually best for taking pressure off abdominal muscles. (Source: Sleep Foundation)"
    },
    {
        "id": 44,
        "english": "Sanitary pads cause cancer.",
        "hindi": "",
        "answer": false,
        "fact": "Standard pads are safe. However, changing them frequently is key to preventing bacterial infection. (Source: Cancer Council)"
    },
    {
        "id": 45,
        "english": "You can sync your period with your best friend.",
        "hindi": "",
        "answer": false,
        "fact": "\"Menstrual Synchrony\" is a popular myth but research shows it's mostly coincidence. (Source: Oxford University)"
    },
    {
        "id": 46,
        "english": "A heavy period means you are \"cleaning\" your body better.",
        "hindi": "",
        "answer": false,
        "fact": "The body cleans itself regardless of flow. Heavy flow is often a medical issue. (Source: CDC)"
    },
    {
        "id": 47,
        "english": "You shouldn't start a new job or project on your period (bad luck).",
        "hindi": "",
        "answer": false,
        "fact": "Your capability does not drop when you bleed. Success depends on effort, not cycles. (Source: Common Sense)"
    },
    {
        "id": 48,
        "english": "Girls become \"women\" immediately after their first period and are ready for marriage.",
        "hindi": "",
        "answer": false,
        "fact": "Menarche is just the start of puberty. Emotional and physical maturity takes many more years. (Source: Child Rights)"
    },
    {
        "id": 49,
        "english": "You must wash period stains with hot water.",
        "hindi": "",
        "answer": false,
        "fact": "Hot water sets protein stains (blood). Always use COLD water to wash out blood. (Source: Laundry Science)"
    },
    {
        "id": 50,
        "english": "Every woman hates her period.",
        "hindi": "",
        "answer": false,
        "fact": "Many view it as a sign of health and vitality. Mindset matters! (Source: Body Positivity)"
    }
];

let questions = [];

// DOM Elements (assigned after DOM is ready)
let bgLayer;
let questHindi;
let questEnglish;
let scoreDisplay;
let feedbackOverlay;
let feedbackTitle;
let feedbackDescription;

// Initialize Game
function initGame() {
    questions = [...questionsData];
    shuffleArray(questions);
    score = 0;
    currentQuestionIndex = 0;
    updateScore();
    loadQuestion();
}

// Shuffle function
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Load Question
function loadQuestion() {
    if (currentQuestionIndex >= questions.length) {
        endGame();
        return;
    }

    const q = questions[currentQuestionIndex];
    isAnswered = false;

    // Update Text
    if (q.hindi) {
        questHindi.textContent = q.hindi;
        questHindi.style.display = 'block';
    } else {
        questHindi.style.display = 'none';
        // If Hindi is missing, maybe make English larger?
    }
    questEnglish.textContent = q.english;

    // Generate Dynamic Image
    // Clean the prompt: remove punctuation, extra spaces, and keep it simple
    const cleanText = q.english.replace(/[^\w\s]/gi, '').replace(/\s+/g, '_').substring(0, 80);
    const prompt = `An_illustration_of_rural_India_style_art_depicting_${cleanText}`;
    const imageUrl = `https://image.pollinations.ai/prompt/${prompt}?width=720&height=1280&nologo=true&seed=${Math.floor(Math.random() * 1000)}`;

    console.log("Loading Image:", imageUrl); // Debugging

    // Smooth transition
    const tempImg = new Image();
    tempImg.src = imageUrl;
    tempImg.onload = () => {
        if (bgLayer) {
            bgLayer.style.backgroundImage = `url('${imageUrl}')`;
        }
    };
    // Fallback: if load is slow or fails silently, at least try to set it once
    if (bgLayer) {
        bgLayer.style.backgroundImage = `url('${imageUrl}')`;
    }
}

// Check Answer
function checkAnswer(userSaysTrue) {
    if (isAnswered) return;
    isAnswered = true;

    const q = questions[currentQuestionIndex];

    // Logic: userSaysTrue matches the TRUTH of component?
    // If Question is "Myth X", then 'answer' is false.
    // If User presses "Galat" (False), then userSaysTrue is False.
    // Match? Yes. false == false. Correct.

    const isCorrect = (userSaysTrue === q.answer);

    // Show Feedback
    showFeedback(isCorrect, q.fact);

    if (isCorrect) {
        score++;
        updateScore();
        triggerConfetti();
        playSound('correct');
    } else {
        playSound('wrong');
    }

    // Auto Next after delay
    setTimeout(() => {
        currentQuestionIndex++;
        loadQuestion();
        hideFeedback();
    }, NEXT_QUESTION_DELAY);
}

// Update Score
function updateScore() {
    scoreDisplay.textContent = `${score} / ${questions.length}`;
}

// Confetti Effect
function triggerConfetti() {
    // Only run if the library actually loaded
    if (typeof confetti === 'function') {
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 }
        });
    }
}

function playSound(type) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;

    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'correct') {
        osc.frequency.setValueAtTime(600, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1000, ctx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);

        osc.start();
        osc.stop(ctx.currentTime + 0.3);

    } else {
        osc.frequency.setValueAtTime(300, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(150, ctx.currentTime + 0.2);
        osc.type = 'sawtooth';
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.3);

        osc.start();
        osc.stop(ctx.currentTime + 0.3);
    }
}

// Feedback Overlay Logic
function showFeedback(isCorrect, factText) {
    feedbackOverlay.classList.remove('hidden');
    // Force reflow
    void feedbackOverlay.offsetWidth;
    feedbackOverlay.classList.add('show');

    feedbackTitle.textContent = isCorrect ? "SAHI! 🎉" : "GALAT! ❌";
    feedbackTitle.style.color = isCorrect ? "#2ed573" : "#ff4757";

    feedbackDescription.textContent = factText || "";
}

function hideFeedback() {
    feedbackOverlay.classList.remove('show');
    setTimeout(() => {
        feedbackOverlay.classList.add('hidden');
    }, 300);
}

function endGame() {
    questHindi.style.display = 'block';
    questHindi.textContent = "Game Over!";
    questEnglish.textContent = `Final Score: ${score} / ${questions.length}`;
    document.querySelector('.buttons-container').style.display = 'none';
}

// Start AFTER DOM is fully loaded and buttons exist
window.addEventListener('DOMContentLoaded', () => {
    // Wire DOM references
    bgLayer = document.getElementById('background-layer');
    questHindi = document.getElementById('question-text-hindi');
    questEnglish = document.getElementById('question-text-english');
    scoreDisplay = document.getElementById('score');
    feedbackOverlay = document.getElementById('feedback-overlay');
    feedbackTitle = document.getElementById('feedback-title');
    feedbackDescription = document.getElementById('feedback-description');

    // Attach click handlers to buttons in a safe way
    const btnWrong = document.getElementById('btn-wrong');
    const btnRight = document.getElementById('btn-right');

    if (btnWrong) {
        btnWrong.addEventListener('click', () => checkAnswer(false));
    }
    if (btnRight) {
        btnRight.addEventListener('click', () => checkAnswer(true));
    }

    // Initialize the game
    initGame();
});
