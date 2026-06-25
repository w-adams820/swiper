const animals = [
    { name: "TIGER", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBHbyyI8I8ZpHio4taeF7UhCT1YliaV3lV0zX69qTZUoXj7_fP6l8cTWMrFLwdKaLlt4dz3FviuE3AXfsuAR66Jb4GW8pL5KaV7muU1eGaZjiIXN3CowIP4I67jeXokJWdtBTZPjqXS_DqOyoO-xH6z2-DKuLxa4n-8-wcF7LVb0aWyFuqLUruLdIrQ9DA4AUBH8acepwSc3F7XwWscSE6nmNcJtPNRzZVxnOfE-jHi4ZlHfsHpeff3RmtE26zM7_U_KBTaN84aKZg" },
    { name: "ZEBRA", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCnF-oBDdXqBYtFUtwRLeXeaj69mDFjkydVGf1ugk1C1m0ozyJHFf3I8y2ZcZyEDM4Gdya0znZBjmom1upki5fbhxvPl2UzmW-Aoz8-EtcERoA0Kqk3BG62lP3O8_IAuwz1zaSQ3yDGM9PuDdgePQz3OFVstIIA3BV8Nj-U8LNTMCrm1wuagd9XO0iv6sA4JZPQrQRp3U31kQy7e8B-1N_pzy8MjWedR1bP8lYNtYVrsv7LzIfumG-aX56d8nR6r1dpUHITcg9zWnY" },
    { name: "MONKEY", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAlIw_DtxoW74q6TRaI08N8Cqr2qfed5CS9zfihcT3PAGNtJepDq2tHWljxJqdM1V-3ad3JuzSYtxxP42w5qXj60VClhnZjwtXwt-QS8e6c6wx-oVFmXAa21HJTIU0VVpNprGsWcm7sp3L6arQ7vG1kR8gsiTdNgqo0XAxKXJ9CpWNKhZ2OJaIkLFdYLGyHLD_wT3qbE4BViOQdUI27yiYzT-1mN3gphiGPE6pSaiyDeE8VS3wM3o-rszcoSS8jsnGMzM8ZX4xRCKs" },
    { name: "KANGAROO", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuApqiFZjLGQYr2bVU8JK6ZLSSb_S-Jmki7HHn10hrGmIJfWjBUwcjgZN9sgLwxQp2A7CbSpsu7OFKsMVO49xSdrqX-27QThiwsmU_PUsFSB8D-fclAQKY2S3m2VHtrjb-mILutQTKsVopoxzVmHUppyWpmqpmhMR-SK_IBoP-g2ac6SAy7zeWV2Xa-9VErGIJnLxWLjvqhNLbenK3BPCayRcKI8uPh9T9OR4YEtZz8r-KJA5W2d5dE_sYK4_WkK0S6IzcrWBmsWp4g" },
    { name: "PENGUIN", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBeaSVaftb5A0WxFPy9DmlFb1_EKceUsIhKc9KpOt9KJQ-ed4X_O34UvmqM182SafAIK5nGU37NC2KXW__hwZh0V-vMghEe-_tYhzRPxwxHY1Kxgl21iTkbE1u92JEtVDeHgynta9QgcG9YVry6dyf1RKnjDw_-EXx1eYcC8CyWlbAnwkyTX3twkVbpULC-1j8EqSb9niQhsyGe8T-eMClC7oVitHm45x8HRFV0qPMUu3nArMon2DA6R_oTx7li15u7sLnWFp7PNjU" },
    { name: "DOLPHIN", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCpfPlmCWLWhrAEvi3Z2_1Dmd5qbg5c1i0FqeGbTItO3T28jKJtSU233SWdZSNDP4qBjW3-4f_b4UmyuF1Z607PFtbjECbA2egAVD-E8ezkS2G1Uu4zNbpl13AqUYS9QJTZCRSk6x63RyFUT65q_6kU4JDGXz2YeVOBRdAyJ1go4kMij_28DuBwrHPOuPLAJvlpS34hmT4z9hk9scXFSYFc87PcVyjysHA8QnFt1TcbFrJ-bw0NTnoA3bnxPo8VrQr1eASSTmO5800" },
    { name: "ELEPHANT", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQU0_NxVH1VgNv78N1Ng7FCZPCuePwtRUnnOq4bzq74cHdTe6cyS_wVx23okoTnYNHWQmd4Psa6ukcnEclJcD9DiwUtDjFNYI_GsjUVVVrx1yrmm1_dr-s-XV4PrgKblDnBrvCCeRsVZ4X3k2eK41DkY8dJ_xPcuDq311_QsSCsS7gGtVuQYIxPT4s2QDMiudTsXuQn-3hND8ekdA20odY0T7UUik6uhMGJwNX1YTHn18TYjMGLjha8VVV0GUwl-K7PMDcbgDuvsU" },
    { name: "GIRAFFE", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBKpLf_wpc2R_cXF2t9-xHClILKLlO6qmbtonNGBdGq9BcJmYVLoW-FCnJp4bKitPQfORNdQLh97xj4xtLJgyPPyXYPosID7RlHvJOwt_iRXAOjkP1icUrrRxJ2erQdCLsAYEwaJHr6tXAx2V__2XFL6st9x9oXnNxGReNvhgkSt5_VTfA105q1fZFLdEm_zHNuUlwE_kIxkWVSvd2XtjJq2im6nM0usUtSQRu24WHbPr_NiV3HuTW8ouaTo0f8136kWPivdXvJOLg" },
    { name: "RABBIT", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCB7vaaQGQIgbnfeSxTf449Wt25kEaSKvHq2-ilp9Ti6HSNDDPHKcEZFrYs2RQMrcFLJdeoEEEnAd1U8nF2HZQdGqo79vOj_z3aOLzHKO6B8wkrlduczGXmZecv4TpBHPdRAzJpfaK4J0kCBQpdVQHJ4b_38adyehKFiJ-YjGhJobJRt_YoJJgMXGKMC4cx8ofJ12I7jUyiWXASrKVZSRqhS6-bGrQ_dX8vVq5Gmbz8wFbbU4gxSLG6Ia7H4eAJeLNdlCChIIiQNGE" },
    { name: "CROCODILE", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQNQ6tqbD5LoZ28_vDbT7PEjyaidjqWKIbXUnAhu1-Bh8Rk5LnNJVGnYLsRFFQ3tj-cNpuyA63X5w4AuIGQjCByyDSaIomvwTnZF9xFNf393Qabs2UeT47qQDMfEFoy8Jg1bv1A9aepJaMZEvJAL9G1sW_JtRW7CvzpfZxnK5KtIEPNraoXVAG88WKSYuD9k-a2efJtvL6yO4NOMFUEj75y1rVCsahuBPNUQNxa_wiHoEL2wexE8yaPA3Az5pEo6Jx2X3hRDQ5bsI" }
];

const stack = document.getElementById('card-stack');
const spellingContainer = document.getElementById('spelling-container');
const hiddenInput = document.getElementById('hidden-input');
const attemptIndicator = document.getElementById('attempt-indicator');
const scoreIndicator = document.getElementById('score-indicator');
const hintCountUI = document.getElementById('hint-count');
const btnHint = document.getElementById('btn-hint');

const successModal = document.getElementById('success-modal');
const failureModal = document.getElementById('failure-modal');
const resultsModal = document.getElementById('results-modal');

const modalBtnContinue = document.getElementById('modal-btn-continue');
const modalBtnReplay = document.getElementById('modal-btn-replay');
const modalBtnRetry = document.getElementById('modal-btn-retry');
const modalBtnSkip = document.getElementById('modal-btn-skip');
const btnPlayAgain = document.getElementById('btn-play-again');

let currentIndex = 0;
let isDragging = false;
let startX = 0;
let currentX = 0;
let startY = 0;
let currentGuess = "";
let attempts = 0;
const MAX_ATTEMPTS = 2;
let isLocked = false;
let hintsUsed = 0; // Per animal hint tracker

let score = 0;
let completedAnimals = new Set();
let viewedIndices = new Set();

function createCard(animal, index, depthIndex) {
    const card = document.createElement('div');
    card.className = `swipe-card rounded-[32px] overflow-hidden shadow-2xl bg-surface-container-highest border border-white/5`;
    card.style.zIndex = 100 - depthIndex;
    
    if (depthIndex > 0) {
        card.style.transform = `translateY(${depthIndex * 12}px) scale(${1 - depthIndex * 0.05})`;
        card.style.opacity = depthIndex === 1 ? '0.6' : '0.3';
    }

    card.innerHTML = `
        <div class="relative w-full h-full bg-surface-container">
            <img src="${animal.image}" class="w-full h-full object-cover pointer-events-none select-none" alt="${animal.name}">
            <div class="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>
            <div class="action-overlay absolute inset-0 flex items-center justify-center bg-primary/10 text-primary-fixed-dim back-indicator">
                 <span class="material-symbols-outlined text-[100px] font-thin">arrow_back</span>
            </div>
            <div class="action-overlay absolute inset-0 flex items-center justify-center bg-primary/10 text-primary-fixed-dim next-indicator">
                 <span class="material-symbols-outlined text-[100px] font-thin">arrow_forward</span>
            </div>
        </div>
    `;
    return card;
}

function initSpelling() {
    const name = animals[currentIndex].name;
    spellingContainer.innerHTML = '';
    currentGuess = "";
    hiddenInput.value = "";
    attempts = 0;
    hintsUsed = 0;
    isLocked = false;
    
    updateAttemptUI();
    updateScoreUI();
    updateHintUI();
    
    successModal.classList.add('hidden');
    failureModal.classList.add('hidden');

    // Dynamically size boxes based on word length to ensure they fit
    const boxSizeClass = name.length > 8 ? 'w-8 h-8 text-lg' : 'w-10 h-10 md:w-12 md:h-12 text-headline-lg-mobile';

    for (let i = 0; i < name.length; i++) {
        const box = document.createElement('div');
        box.className = `letter-box ${boxSizeClass} flex items-center justify-center rounded-lg bg-surface-container-high border-2 border-outline-variant uppercase font-bold`;
        box.id = `box-${i}`;
        spellingContainer.appendChild(box);
    }
    
    hiddenInput.focus();
}

function updateHintUI() {
    const remaining = 1 - hintsUsed;
    hintCountUI.textContent = remaining;
    btnHint.disabled = remaining <= 0 || isLocked || completedAnimals.has(currentIndex);
}

function updateAttemptUI() {
    attemptIndicator.textContent = `Tries: ${attempts}/${MAX_ATTEMPTS}`;
    attemptIndicator.classList.toggle('text-error', attempts >= MAX_ATTEMPTS);
}

function updateScoreUI() {
    scoreIndicator.textContent = `Score: ${score}/10`;
}

function updateSpellingUI() {
    const name = animals[currentIndex].name;
    const boxes = spellingContainer.querySelectorAll('.letter-box');
    const isCorrect = currentGuess === name;
    const isFull = currentGuess.length === name.length;
    
    boxes.forEach((box, i) => {
        const letter = currentGuess[i] || "";
        box.textContent = letter;
        
        box.classList.remove('border-primary-fixed-dim', 'text-primary-fixed-dim', 'border-error', 'text-error', 'shake', 'bg-primary/10', 'bg-error/10', 'border-on-surface-variant');
        box.classList.add('border-outline-variant');

        if (letter !== "") {
            box.classList.remove('border-outline-variant');
            if (isFull && isCorrect) {
                box.classList.add('border-primary-fixed-dim', 'text-primary-fixed-dim', 'bg-primary/10');
            } else if (isFull && !isCorrect) {
                box.classList.add('border-error', 'text-error', 'bg-error/10', 'shake');
            } else {
                box.classList.add('border-on-surface-variant');
            }
        }
    });

    if (isFull) {
        if (isCorrect) {
            isLocked = true;
            if (!completedAnimals.has(currentIndex)) {
                completedAnimals.add(currentIndex);
                score++;
                updateScoreUI();
            }
            // Auto-advance after 1 second delay
            setTimeout(() => {
                swipeCard(1);
            }, 1000);
        } else {
            if (!isLocked) {
                isLocked = true;
                attempts++;
                updateAttemptUI();
                
                setTimeout(() => {
                    if (attempts < MAX_ATTEMPTS) {
                        resetAttempt();
                    } else {
                        failureModal.classList.remove('hidden');
                    }
                }, 1000);
            }
        }
    }
}

function handleInput(e) {
    if (isLocked) return;
    
    const name = animals[currentIndex].name;
    let val = e.target.value.toUpperCase().replace(/[^A-Z]/g, '');
    
    if (val.length > name.length) {
        val = val.substring(0, name.length);
    }
    
    currentGuess = val;
    hiddenInput.value = val;
    updateSpellingUI();
}

function resetAttempt() {
    isLocked = false;
    currentGuess = "";
    hiddenInput.value = "";
    updateSpellingUI();
    hiddenInput.focus();
}

function initStack() {
    stack.innerHTML = '';
    viewedIndices.add(currentIndex);
    
    for (let i = 0; i < 3; i++) {
        const animalIdx = (currentIndex + i) % animals.length;
        const card = createCard(animals[animalIdx], animalIdx, i);
        stack.appendChild(card);
    }
    initSpelling();
    bindEvents();
}

function bindEvents() {
    const topCard = stack.firstElementChild;
    if (!topCard) return;

    topCard.addEventListener('touchstart', dragStart, { passive: true });
    topCard.addEventListener('mousedown', dragStart);

    window.addEventListener('touchmove', dragMove, { passive: false });
    window.addEventListener('mousemove', dragMove);

    window.addEventListener('touchend', dragEnd);
    window.addEventListener('mouseup', dragEnd);
}

function dragStart(e) {
    isDragging = true;
    startX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
    startY = e.type.includes('touch') ? e.touches[0].clientY : e.clientY;
    const topCard = stack.firstElementChild;
    if (topCard) topCard.style.transition = 'none';
}

function dragMove(e) {
    if (!isDragging) return;
    
    currentX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
    const diffX = currentX - startX;
    const rotation = diffX / 25;
    const topCard = stack.firstElementChild;

    if (topCard) {
        topCard.style.transform = `translateX(${diffX}px) rotate(${rotation}deg)`;
        const nextInd = topCard.querySelector('.next-indicator');
        const backInd = topCard.querySelector('.back-indicator');
        const ratio = Math.min(Math.abs(diffX) / 150, 1);
        if (diffX > 0) { nextInd.style.opacity = ratio; backInd.style.opacity = 0; }
        else { backInd.style.opacity = ratio; nextInd.style.opacity = 0; }
    }
}

function dragEnd(e) {
    if (!isDragging) return;
    isDragging = false;
    const diffX = currentX - startX;
    const threshold = 100;
    const topCard = stack.firstElementChild;

    if (Math.abs(diffX) > threshold) {
        swipeCard(diffX > 0 ? 1 : -1);
    } else if (topCard) {
        topCard.style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
        topCard.style.transform = '';
        topCard.querySelector('.next-indicator').style.opacity = 0;
        topCard.querySelector('.back-indicator').style.opacity = 0;
    }
    currentX = 0;
    hiddenInput.focus();
}

function swipeCard(direction) {
    const topCard = stack.firstElementChild;
    if (!topCard) return;

    topCard.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.5s ease';
    const offScreenX = direction * (window.innerWidth + 300);
    const rotation = direction * 45;
    topCard.style.transform = `translateX(${offScreenX}px) rotate(${rotation}deg)`;
    topCard.style.opacity = '0';

    setTimeout(() => {
        if (direction === 1) currentIndex = (currentIndex + 1) % animals.length;
        else currentIndex = (currentIndex - 1 + animals.length) % animals.length;
        
        if (viewedIndices.size === animals.length && currentIndex === 0) showResults();
        else initStack();
    }, 300);
}

function showResults() {
    document.getElementById('final-score-text').textContent = `${score}/10 Completed`;
    resultsModal.classList.remove('hidden');
}

function resetGame() {
    score = 0;
    completedAnimals.clear();
    viewedIndices.clear();
    currentIndex = 0;
    resultsModal.classList.add('hidden');
    initStack();
}

// Event Listeners
document.getElementById('btn-pass').addEventListener('click', () => swipeCard(-1));
document.getElementById('btn-like').addEventListener('click', () => swipeCard(1));

btnHint.addEventListener('click', () => {
    if (isLocked || hintsUsed >= 1) return;
    const name = animals[currentIndex].name;
    currentGuess = name[0];
    hiddenInput.value = currentGuess;
    hintsUsed++;
    updateHintUI();
    updateSpellingUI();
    hiddenInput.focus();
});

modalBtnContinue.addEventListener('click', () => {
    successModal.classList.add('hidden');
    swipeCard(1);
});

modalBtnReplay.addEventListener('click', () => {
    successModal.classList.add('hidden');
    initSpelling();
});

modalBtnRetry.addEventListener('click', () => {
    failureModal.classList.add('hidden');
    attempts = 0;
    updateAttemptUI();
    resetAttempt();
});

modalBtnSkip.addEventListener('click', () => {
    failureModal.classList.add('hidden');
    swipeCard(1);
});

btnPlayAgain.addEventListener('click', resetGame);
hiddenInput.addEventListener('input', handleInput);

document.addEventListener('click', (e) => {
    if (successModal.classList.contains('hidden') && 
        failureModal.classList.contains('hidden') && 
        resultsModal.classList.contains('hidden')) {
        hiddenInput.focus();
    }
});

window.addEventListener('keydown', (e) => {
    if (resultsModal.classList.contains('hidden')) {
        if (e.key === 'ArrowLeft') swipeCard(-1);
        if (e.key === 'ArrowRight') swipeCard(1);
    }
});

// Start Game
initStack();