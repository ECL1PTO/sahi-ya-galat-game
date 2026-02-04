// Game Configuration
const CONFETTI_DURATION = 2000;
const NEXT_QUESTION_DELAY = 4000; // Time to read explanation

// State
let currentQuestionIndex = 0;
let score = 0;
let questions = []; // Populated below
let isAnswered = false;

// DOM Elements
const bgLayer = document.getElementById('background-layer');
const questHindi = document.getElementById('question-text-hindi');
const questEnglish = document.getElementById('question-text-english');
const scoreDisplay = document.getElementById('score');
const feedbackOverlay = document.getElementById('feedback-overlay');
const feedbackTitle = document.getElementById('feedback-title');
const feedbackDescription = document.getElementById('feedback-description');

// Full Data
const questionsData = [
    {
        "id": 1,
        "english": "If a menstruating girl touches a jar of pickles (Achaar), they will rot.",
        "hindi": "",
        "answer": false,
        "fact": "Pickles spoil due to moisture or bacteria, not period blood. (Source: UNICEF)"
    },
    { "id": 2, "english": "Menstrual blood is 'dirty blood' or toxins leaving the body.", "answer": false, "fact": "Period blood is just blood, tissue, and nutrients. It is not toxic. (Source: WHO)" },
    { "id": 3, "english": "You should not wash your hair during your period.", "answer": false, "fact": "Washing hair is hygienic and warm water helps relieve cramps. (Source: UNFPA)" },
    { "id": 4, "english": "If you water a Tulsi plant while on your period, it will die.", "answer": false, "fact": "Plants thrive on water and care. Menstruation has no effect on plants. (Source: UNICEF India)" },
    { "id": 5, "english": "You must sleep on a separate mat on the floor during your period.", "answer": false, "fact": "You need comfort and rest, not isolation. (Source: United Nations)" },
    { "id": 6, "english": "Eating Papaya causes heavy bleeding or miscarriage during periods.", "answer": false, "fact": "Ripe papaya is safe and rich in vitamins. (Source: Medical Consensus)" },
    { "id": 7, "english": "You cannot enter a kitchen or cook food while menstruating.", "answer": false, "fact": "As long as hands are washed, you can cook safely for anyone. (Source: Ministry of Health)" },
    { "id": 8, "english": "Menstrual pain (cramps) is just in your head; ignore it.", "answer": false, "fact": "Severe pain needs medical attention. Dysmenorrhea is real. (Source: ACOG)" },
    { "id": 9, "english": "You cannot exercise or play sports during your period.", "answer": false, "fact": "Light exercise releases endorphins which reduce cramps. (Source: UNICEF)" },
    { "id": 10, "english": "Using a tampon will take away your virginity.", "answer": false, "fact": "Virginity is a social concept. Tampons are hygiene products. (Source: Planned Parenthood)" },
    { "id": 11, "english": "Eating curd (Dahi) or sour foods increases blood flow.", "answer": false, "fact": "Sour foods do not affect the uterus. Curd is good for you. (Source: IMA)" },
    { "id": 12, "english": "PMS is not real; women just act crazy.", "answer": false, "fact": "Hormonal shifts affect brain chemistry, causing genuine mood changes. (Source: Mayo Clinic)" },
    { "id": 13, "english": "You cannot get pregnant if you have sex during your period.", "answer": false, "fact": "Sperm can survive for 5 days. You absolutely can get pregnant. (Source: NHS)" },
    { "id": 14, "english": "Period blood smells because it is rotten.", "answer": false, "fact": "It only smells when exposed to air/bacteria. Change pads often. (Source: UNICEF)" },
    { "id": 15, "english": "You should not touch cows or livestock.", "answer": false, "fact": "Animals are not affected by human menstruation. (Source: Veterinary Science)" },
    { "id": 16, "english": "You must bury used pads to prevent 'Black Magic'.", "answer": false, "fact": "Dispose properly for hygiene, not magic. (Source: MHA India)" },
    { "id": 17, "english": "Walking barefoot causes cramps.", "answer": false, "fact": "Warmth helps, but walking barefoot doesn't cause cramps. (Source: Medical News Today)" },
    { "id": 18, "english": "A normal period cycle is exactly 28 days.", "answer": false, "fact": "21 to 35 days is normal. Every body is different. (Source: OWH)" },
    { "id": 19, "english": "You should not look in a mirror during your period.", "answer": false, "fact": "Superstition. You look the same as always. (Source: Cultural Myth)" },
    { "id": 20, "english": "Drinking cold water makes blood clot inside you.", "answer": false, "fact": "The stomach is separate from the uterus. (Source: Medical Mythbusters)" },
    { "id": 21, "english": "You are 'impure' and cannot enter temples.", "answer": false, "fact": "Purity is character, not biology. Menstruation is natural. (Source: Social Reform)" },
    { "id": 22, "english": "Only women get periods.", "answer": false, "fact": "Trans men and non-binary people can also menstruate. (Source: LGBTQ+ Health)" },
    { "id": 23, "english": "Periods stop swimming from being safe.", "answer": false, "fact": "You can swim safely with a tampon/cup. Sharks don't care. (Source: Marine Biology)" },
    { "id": 24, "english": "Cloth pads are unhygienic.", "answer": false, "fact": "Clean, sun-dried cotton cloth is safe and eco-friendly. (Source: Eco-Femme)" },
    { "id": 25, "english": "A missed period always means pregnancy.", "answer": false, "fact": "Stress, illness, or PCOS can also delay periods. (Source: WebMD)" },
    { "id": 26, "english": "Girls who start early are sexually active.", "answer": false, "fact": "Menarche is genetic/nutritional, unrelated to sex. (Source: UNICEF)" },
    { "id": 27, "english": "You lose a dangerous amount of blood.", "answer": false, "fact": "Average loss is only 2-3 tablespoons (30-50ml). (Source: PubMed)" },
    { "id": 28, "english": "A menstrual cup will make your uterus fall out.", "answer": false, "fact": "Your cervix prevents anything from getting lost or pulling organs. (Source: OBGYN)" },
    { "id": 29, "english": "Painkillers affect fertility.", "answer": false, "fact": "OTC painkillers are safe when used as directed. (Source: Doctors)" },
    { "id": 30, "english": "White discharge before a period is infection.", "answer": false, "fact": "It is a normal self-cleaning mechanism. (Source: Cleveland Clinic)" },
    { "id": 31, "english": "Touching boys affects their health.", "answer": false, "fact": "Menstruation is not contagious. (Source: Biology 101)" },
    { "id": 32, "english": "It is shameful to buy pads.", "answer": false, "fact": "Pads are health products like soap. No shame. (Source: Niine)" },
    { "id": 33, "english": "Heavy bleeding means you are very fertile.", "answer": false, "fact": "Heavy bleeding (Menorrhagia) can cause Anemia. See a doctor. (Source: WHO)" },
    { "id": 34, "english": "You should skip school to rest.", "answer": false, "fact": "You can and should attend school with proper products. (Source: UNESCO)" },
    // TRUE FACTS (Answer: True)
    { "id": 35, "english": "Eating Jaggery (Gur) helps with periods.", "answer": true, "fact": "True! Jaggery is rich in iron and prevents anemia. (Source: Nutrition Science)" },
    { "id": 36, "english": "A hot water bottle helps cramps.", "answer": true, "fact": "True! Heat relaxes muscles and increases blood flow. (Source: Healthline)" },
    { "id": 37, "english": "Yoga can cure all menstrual problems.", "answer": false, "fact": "Yoga helps symptoms, but cannot cure conditions like Endometriosis. (Source: Yoga Journal)" },
    { "id": 38, "english": "Period blood can be used for black magic.", "answer": false, "fact": "Harmful superstition. It is just biological waste. (Source: Rationalist Society)" },
    { "id": 39, "english": "A tampon can get lost inside you forever.", "answer": false, "fact": "False. The vagina ends at the cervix. You can reach it. (Source: Tampax)" },
    { "id": 40, "english": "Irregular periods are fine for teenagers.", "answer": true, "fact": "True! It takes 1-2 years to regulate after puberty. (Source: AAP)" },
    { "id": 41, "english": "Chocolate helps with PMS.", "answer": true, "fact": "True! Dark chocolate has magnesium which relaxes muscles. (Source: Nutritionists)" },
    { "id": 42, "english": "You shouldn't wash inside with soap.", "answer": true, "fact": "True. The vagina is self-cleaning. Water is enough. (Source: Gynae Advice)" },
    { "id": 43, "english": "Sleeping on your stomach reduces cramps.", "answer": false, "fact": "Fetal position (curled up) is better for cramps. (Source: Sleep Foundation)" },
    { "id": 44, "english": "Sanitary pads cause cancer.", "answer": false, "fact": "Standard pads are safe. Change frequently to prevent infection. (Source: Cancer Council)" },
    { "id": 45, "english": "You can sync periods with friends.", "answer": false, "fact": "Research shows this is mostly coincidence. (Source: Oxford University)" },
    { "id": 46, "english": "Heavy period means better cleaning.", "answer": false, "fact": "No. The body cleans itself regardless. Heavy flow is a medical issue. (Source: CDC)" },
    { "id": 47, "english": "Bad luck to start a job on your period.", "answer": false, "fact": "Success depends on effort, not your cycle. (Source: Common Sense)" },
    { "id": 48, "english": "First period means ready for marriage.", "answer": false, "fact": "It is just the start of puberty. Maturity takes years. (Source: Child Rights)" },
    { "id": 49, "english": "Wash period stains with hot water.", "answer": false, "fact": "False! Hot water sets blood stains. Use COLD water. (Source: Laundry Science)" },
    { "id": 50, "english": "Every woman hates her period.", "answer": false, "fact": "Many view it as a sign of health and vitality. (Source: Body Positivity)" }
];

function initGame() {
    questions = [...questionsData];
    shuffleArray(questions);
    score = 0;
    currentQuestionIndex = 0;
    updateScore();
    loadQuestion();
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function loadQuestion() {
    if (currentQuestionIndex >= questions.length) {
        endGame();
        return;
    }

    const q = questions[currentQuestionIndex];
    isAnswered = false;

    // Set Text
    if (q.hindi) {
        questHindi.textContent = q.hindi;
        questHindi.style.display = 'block';
    } else {
        questHindi.style.display = 'none';
    }
    questEnglish.textContent = q.english;

    // GENERATE IMAGE WITH ROBUST FALLBACK
    const cleanPrompt = q.english.replace(/[^\w\s]/gi, '').split(' ').slice(0, 10).join('_');
    const imageUrl = `https://image.pollinations.ai/prompt/illustration_of_${cleanPrompt}?width=720&height=1280&nologo=true&seed=${Math.floor(Math.random() * 99999)}`;

    // Attempt to load image
    const imgObj = new Image();
    imgObj.src = imageUrl;

    // Loading State (optional, can keep previous background)

    imgObj.onload = () => {
        bgLayer.style.backgroundImage = `url('${imageUrl}')`;
        bgLayer.style.opacity = '1';
    };

    imgObj.onerror = () => {
        console.warn("AI Image failed to load. Switching to Dynamic Photo Search (LoremFlickr).");

        // Extract a simple keyword for search (e.g., "pickles", "hair", "cow")
        // Get longest word in the sentence as a proxy for "topic"
        const words = q.english.replace(/[^\w\s]/gi, '').split(' ');
        const keyword = words.sort((a, b) => b.length - a.length)[0] || 'india';

        // Use LoremFlickr as a reliable fallback
        const fallbackUrl = `https://loremflickr.com/720/1280/india,${keyword}/all?lock=${currentQuestionIndex}`;

        bgLayer.style.backgroundImage = `url('${fallbackUrl}')`;
        bgLayer.style.opacity = '1';
    };
}

function checkAnswer(userSaysTrue) {
    if (isAnswered) return;
    isAnswered = true;

    const q = questions[currentQuestionIndex];
    const isCorrect = (userSaysTrue === q.answer);

    // Update UI
    showFeedback(isCorrect, q.fact);

    if (isCorrect) {
        score++;
        updateScore();
        triggerConfetti();
        // playSound('correct'); // Optional
    } else {
        // playSound('wrong'); // Optional
    }

    // Next Question
    setTimeout(() => {
        currentQuestionIndex++;
        loadQuestion();
        hideFeedback();
    }, NEXT_QUESTION_DELAY);
}

function updateScore() {
    scoreDisplay.textContent = `${score} / ${questions.length}`;
}

function triggerConfetti() {
    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 }
    });
}

function showFeedback(isCorrect, factText) {
    feedbackOverlay.classList.remove('hidden');
    // Force Reflow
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
    questEnglish.textContent = `Completed! Final Score: ${score} / ${questions.length}`;
    document.querySelector('.buttons-container').style.display = 'none';
}

// Start Game
initGame();
