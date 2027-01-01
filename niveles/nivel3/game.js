const worldTrack = document.getElementById("worldTrack");
const player = document.getElementById("player");

const timerEl = document.getElementById("timer");
const livesEl = document.getElementById("lives");
const relicCountEl = document.getElementById("relicCount");

const infoModal = document.getElementById("infoModal");
const pauseModal = document.getElementById("pauseModal");
const endModal = document.getElementById("endModal");

const WORLD_WIDTH = 3200;
const PLAYER_SPEED = 5;
const JUMP_POWER = 20;
const GRAVITY = 0.58;

let playerX = 120;
let playerY = 0;
let velocityY = 0;

let onGround = true;
let keys = {};

let lives = 3;
let relics = 0;
let secondsLeft = 20 * 60;

let paused = false;
let gameOver = false;
let lastTime = performance.now();
let damageLock = false;
let ballX = 1000;
let ballActive = false;

const trapHit = {
    ball: false,
    pendulum: false,
    spikes: false
};

const ballTrap = document.getElementById("ballTrap");
const pendulumTrap = document.getElementById("pendulumTrap");
const spikesTrap = document.getElementById("spikesTrap");
const platforms = [
    document.querySelector(".platform-one"),
    document.querySelector(".platform-two"),
    document.querySelector(".platform-three")
];


const discoveries = [
  {
    title: "El mundo maya",
    text: "La civilización maya se desarrolló durante siglos en Mesoamérica, en territorios que hoy forman parte del sureste de México y de países de Centroamérica.",
    note: "Aprende: los mayas no formaron un único imperio. Existieron numerosas ciudades-estado, con sus propias autoridades y alianzas."
  },
  {
    title: "El sistema de numeración",
    text: "Los mayas utilizaron un sistema vigesimal, es decir, de base 20. Representaban cantidades mediante puntos y barras, y también desarrollaron un símbolo para el cero.",
    note: "Aprende: un punto vale 1, una barra vale 5 y la concha representa el cero."
  },
  {
    title: "Los calendarios mayas",
    text: "Entre sus calendarios destacaron el Tzolk’in, de 260 días, y el Haab’, de 365 días. Ambos servían para organizar distintos aspectos de la vida y el tiempo.",
    note: "Aprende: sus observaciones astronómicas fueron muy avanzadas y se relacionaron con sus calendarios y ceremonias."
  }
];

const relicElements = [...document.querySelectorAll(".relic")];
const collected = new Set();

// =====================================
// SISTEMA DE MINIJUEGOS MAYAS - TEMPLO MISTICO
// =====================================

const minigameOverlay = document.getElementById("minigameOverlay");
const minigameNumber = document.getElementById("minigameNumber");
const minigameProgress = document.getElementById("minigameProgress");
const minigameTitle = document.getElementById("minigameTitle");
const minigameInstructions = document.getElementById("minigameInstructions");
const minigameContent = document.getElementById("minigameContent");
const minigameFeedback = document.getElementById("minigameFeedback");
const minigameContinue = document.getElementById("minigameContinue");
const minigameRetry = document.getElementById("minigameRetry");
const minigameTimer = document.getElementById("minigameTimer");
const minigameTimerBar = document.getElementById("minigameTimerBar");

let currentMinigame = -1;
let miniStep = 0;
let miniSelected = [];
let miniCompleted = false;
let miniSeconds = 60;
let miniTimerInterval = null;
let selectedCalendarPiece = null;

let observatoryLessonIndex = 0;
let observatoryQuestionIndex = 0;
let observatoryPhase = "lesson";
let observatoryAlignment = 0;
let observatoryAnimation = null;
let observatoryAttemptLocked = false;
let observatoryTransitionTimeout = null;

const observatoryLessons = [
    {
        title: "EL SOL ☀",
        image: "☀",
        text: "Los mayas observaron cuidadosamente el movimiento del Sol. Sus conocimientos les permitieron reconocer ciclos solares y relacionarlos con la agricultura y la organización del tiempo.",
        fact: "El Sol era una referencia fundamental para comprender los ciclos de la naturaleza."
    },
    {
        title: "LA LUNA ☾",
        image: "☾",
        text: "Los mayas observaron las fases de la Luna y sus cambios a lo largo del tiempo. Registraron estos ciclos y desarrollaron conocimientos para comprender sus movimientos.",
        fact: "La Luna pasa por distintas fases durante su ciclo."
    },
    {
        title: "VENUS ✦",
        image: "✦",
        text: "Venus llamó especialmente la atención de los observadores mayas. Registraron sus apariciones y desapariciones y estudiaron sus ciclos en relación con sus calendarios.",
        fact: "Venus podía observarse como lucero de la mañana o de la tarde."
    }
];

const observatoryQuestions = [
    {
        question: "¿Qué astro utilizaron como referencia para reconocer ciclos solares?",
        answers: ["La Luna", "El Sol", "Venus"],
        correct: 1,
        explanation: "¡Correcto! El movimiento del Sol ayudaba a reconocer ciclos de la naturaleza."
    },
    {
        question: "¿Qué observaron los mayas en la Luna?",
        answers: ["Sus fases", "Sus anillos", "Sus continentes"],
        correct: 0,
        explanation: "¡Muy bien! Observaron los cambios de apariencia de la Luna."
    },
    {
        question: "¿Cómo podía observarse Venus?",
        answers: ["Solo al mediodía", "Como lucero de la mañana o de la tarde", "Únicamente durante los eclipses"],
        correct: 1,
        explanation: "¡Exactamente! Los mayas registraron las apariciones de Venus."
    }
];


function stopMiniTimer() {
    if (miniTimerInterval) {
        clearInterval(miniTimerInterval);
        miniTimerInterval = null;
    }
}

function startMiniTimer() {
    stopMiniTimer();

    miniSeconds = 60;
    updateMiniTimer();

    miniTimerInterval = setInterval(() => {
        if (miniCompleted) {
            stopMiniTimer();
            return;
        }

        miniSeconds--;
        updateMiniTimer();

        if (miniSeconds <= 0) {
            stopMiniTimer();

            minigameFeedback.textContent =
                "El tiempo terminó. Puedes volver a intentar el desafío.";

            minigameContent.innerHTML = `
                <div class="mini-success">
                    <span>⌛</span>
                    <h2>EL TEMPLO TE ESPERA</h2>
                    <p>Respira, observa las pistas y vuelve a intentarlo.</p>
                </div>
            `;

            minigameRetry.hidden = false;
        }
    }, 1000);
}

function updateMiniTimer() {
    minigameTimer.textContent = `${miniSeconds} s`;
    minigameTimerBar.style.width =
        `${Math.max(0, miniSeconds / 60 * 100)}%`;

    if (miniSeconds <= 15) {
        minigameTimerBar.style.background =
            "linear-gradient(90deg, #e36d54, #f4bd66)";
    } else {
        minigameTimerBar.style.background =
            "linear-gradient(90deg, #36d5b0, #e7bd62)";
    }
}



function startMinigame(index) {
  minigameOverlay.classList.toggle("feather-background", index === 2);
  minigameOverlay.classList.toggle("mask-background", index === 1);
  minigameOverlay.classList.remove("alignment-fullscreen");
    paused = true;

    currentMinigame = index;
    miniStep = 0;
    miniSelected = [];
    miniCompleted = false;
    selectedCalendarPiece = null;

    stopMiniTimer();

    // Detener cualquier narración anterior
    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }

    minigameOverlay.hidden = false;

    const panel = document.querySelector(".minigame-panel");
    panel.classList.add("showing-relic-intro");

    minigameNumber.textContent = `RETO 0${index + 1}`;
    minigameProgress.textContent = `RELIQUIA ${index + 1} DE 3`;

    minigameContinue.hidden = true;
    minigameRetry.hidden = true;
    minigameFeedback.textContent = "";
    minigameTimer.textContent = "--";
    minigameTimerBar.style.width = "100%";

    // Ocultar la instrucción superior para evitar textos duplicados
    minigameInstructions.style.display = "none";

    const relicsInfo = [
        {
            title: "El secreto del calendario maya",
            image: "assets/imagenes/calendario.png",
            fact: "Los mayas desarrollaron calendarios para organizar el tiempo y registrar acontecimientos importantes. Entre ellos destacaron el Tzolk’in, de 260 días, y el Haab’, de 365 días.",
            note: "También utilizaron un sistema de numeración vigesimal: los puntos representaban el uno, las barras el cinco y la concha el cero."
        },
        {
            title: "El misterio de la máscara maya",
            image: "assets/imagenes/mascara.png",
            fact: "Las máscaras tuvieron importancia en distintas ceremonias y expresiones artísticas mesoamericanas. Algunas máscaras mayas fueron elaboradas con mosaicos de jade, concha y obsidiana.",
            note: "Sus materiales y detalles podían representar prestigio y tener un significado ceremonial."
        },
        {
            title: "El legado del penacho",
            image: "assets/imagenes/penacho.png",
            fact: "Las plumas de aves como el quetzal fueron muy apreciadas en Mesoamérica. Se utilizaron para elaborar adornos especiales y objetos de prestigio.",
            note: "El trabajo con plumas requería conocimientos y grandes habilidades artesanales."
        }
    ];

   
if (index === 0) {
    observatoryLessonIndex = 0;
    observatoryQuestionIndex = 0;

    minigameTitle.textContent = "El despertar del Observatorio Maya";
    minigameNumber.textContent = "OBSERVATORIO";
    minigameProgress.textContent = "CONOCIMIENTO ASTRONÓMICO";

    renderObservatoryLesson();
    return;
}

const relic = relicsInfo[index];

minigameTitle.textContent = relic.title;


    minigameContent.innerHTML = `
        <div class="relic-introduction">

            <div class="relic-image-stage">
                <div class="relic-image-glow"></div>
                <img
                    src="${relic.image}"
                    alt="${relic.title}"
                    class="relic-intro-image"
                >
            </div>

            <div class="relic-story">
                <div class="relic-eyebrow">✦ CONOCE SU HISTORIA ✦</div>

                <h2>¿SABÍAS QUE...?</h2>

                <p>${relic.fact}</p>

                <div class="relic-history-note">
                    ✧ ${relic.note}
                </div>
            </div>

            <div class="pablito-narration-status" id="pablitoNarrationStatus">
                <span class="narration-dot"></span>
                PABLITO ESTÁ NARRANDO...
            </div>

            <button
                id="nextMinigameStep"
                class="gold-button"
                hidden
            >
                CONTINUAR ✦
            </button>

        </div>
    `; 
      
// NARRACIÓN DE PABLITO

const narrationText = `${relic.title}. ¿Sabías que...? ${relic.fact} ${relic.note}`;

const button = document.getElementById("nextMinigameStep");
const status = document.getElementById("pablitoNarrationStatus");

let narrationFinished = false;
let narrationFallback;

function revealContinueButton() {
    if (narrationFinished) return;

    narrationFinished = true;
    clearTimeout(narrationFallback);

    button.hidden = false;
    status.textContent = "✦ PABLITO HA TERMINADO SU RELATO ✦";
    status.classList.add("narration-finished");
}

if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();

    const narration = new SpeechSynthesisUtterance(narrationText);

    narration.lang = "es-MX";
    narration.rate = 0.9;
    narration.pitch = 1.15;
    narration.volume = 1;

    narration.onend = revealContinueButton;
    narration.onerror = revealContinueButton;

    window.speechSynthesis.speak(narration);

    // Respaldo por si el navegador no avisa que terminó.
    const estimatedDuration = Math.max(
        9000,
        narrationText.length * 85
    );

    narrationFallback = setTimeout(
        revealContinueButton,
        estimatedDuration
    );

} else {
    status.textContent = "✦ RELATO COMPLETADO ✦";
    revealContinueButton();
}


document.getElementById("nextMinigameStep")
        .addEventListener("click", beginMinigame);
}


function renderObservatoryLesson() {
    const lesson = observatoryLessons[observatoryLessonIndex];

    minigameContent.innerHTML = `
        <div class="observatory-screen">
            <div class="observatory-sky">
                <div class="observatory-stars">✦　·　✧　　·　✦</div>
                <div class="observatory-astro">
    <img src="${lesson.image}" alt="${lesson.title}">
</div>
                <div class="observatory-name">${lesson.title}</div>
            </div>

            <div class="observatory-card">
                <span class="observatory-kicker">CÓDICE ASTRONÓMICO</span>
                <h2>${lesson.title}</h2>
                <p>${lesson.text}</p>
                <div class="observatory-fact">
                    ✧ ${lesson.fact}
                </div>
                <div class="observatory-counter">
                    CONOCIMIENTO ${observatoryLessonIndex + 1} DE 3
                </div>
                <button id="observatoryNext" class="gold-button">
                    ${observatoryLessonIndex === 2
                        ? "COMENZAR PRUEBA ✦"
                        : "SIGUIENTE ASTRO →"}
                </button>
            </div>
        </div>
    `;

    document.getElementById("observatoryNext")
        .addEventListener("click", () => {
            observatoryLessonIndex++;

            if (observatoryLessonIndex < observatoryLessons.length) {
                renderObservatoryLesson();
            } else {
                observatoryQuestionIndex = 0;
                startMiniTimer();
                renderObservatoryQuestion();
            }
        });
}


function renderObservatoryQuestion() {
    const q = observatoryQuestions[observatoryQuestionIndex];

    observatoryAttemptLocked = false;

    minigameTitle.textContent = "El conocimiento de los astros";
    minigameProgress.textContent =
        `PREGUNTA ${observatoryQuestionIndex + 1} DE ${observatoryQuestions.length}`;

    minigameFeedback.textContent = "";

    minigameContent.innerHTML = `
        <div class="observatory-quiz observatory-question-enter">

            <div class="observatory-quiz-symbol">✧</div>

            <span class="observatory-kicker">
                PRUEBA DEL OBSERVATORIO
            </span>

            <h2 class="observatory-question-text">
                ${q.question}
            </h2>

            <div class="observatory-answers">
                ${q.answers.map((answer, index) => `
                    <button
                        class="observatory-answer observatory-answer-pop"
                        data-answer="${index}"
                        style="--answer-delay: ${index * 0.18}s"
                    >
                        <span>${["I", "II", "III"][index]}</span>
                        ${answer}
                    </button>
                `).join("")}
            </div>

        </div>
    `;

    minigameContent.querySelectorAll("[data-answer]")
        .forEach(button => {
            button.addEventListener("click", () => {
                checkObservatoryAnswer(
                    Number(button.dataset.answer),
                    button
                );
            });
        });
}


function checkObservatoryAnswer(answer, selectedButton) {
    if (
        miniCompleted ||
        miniSeconds <= 0 ||
        observatoryAttemptLocked
    ) return;

    const q = observatoryQuestions[observatoryQuestionIndex];

    // RESPUESTA INCORRECTA
    if (answer !== q.correct) {

        selectedButton.classList.remove("observatory-answer-wrong");

        // Reinicia la animación si vuelve a equivocarse.
        void selectedButton.offsetWidth;

        selectedButton.classList.add("observatory-answer-wrong");

        minigameFeedback.textContent =
            "✧ Aún no es correcto. Recuerda lo aprendido e inténtalo de nuevo.";

        setTimeout(() => {
            selectedButton.classList.remove("observatory-answer-wrong");
        }, 650);

        return;
    }

    // RESPUESTA CORRECTA
    observatoryAttemptLocked = true;

    const answerButtons =
        minigameContent.querySelectorAll(".observatory-answer");

    selectedButton.classList.add("observatory-answer-correct");
    selectedButton.disabled = true;

    answerButtons.forEach(button => {
        if (button !== selectedButton) {
            button.disabled = true;
            button.classList.add("observatory-answer-exit");
        }
    });

    minigameFeedback.textContent = q.explanation;
    minigameFeedback.classList.add("observatory-feedback-success");

    // Esperar a que desaparezcan las respuestas anteriores.
    setTimeout(() => {

        const answersContainer =
            minigameContent.querySelector(".observatory-answers");

        if (answersContainer) {
            answersContainer.remove();
        }

        const nextButton = document.createElement("button");

        nextButton.className =
            "gold-button observatory-next-question";

        const isLastQuestion =
            observatoryQuestionIndex === observatoryQuestions.length - 1;

        nextButton.textContent = isLastQuestion
            ? "CONTINUAR AL DESAFÍO ✦"
            : "SIGUIENTE PREGUNTA →";

        minigameContent.appendChild(nextButton);

        nextButton.addEventListener("click", () => {

            minigameFeedback.classList.remove(
                "observatory-feedback-success"
            );

            if (isLastQuestion) {
                showObservatoryInstructions();
            } else {
                observatoryQuestionIndex++;
                renderObservatoryQuestion();
            }

        });

    }, 650);
}  

// INSTRUCCIONES AUTOMÁTICAS DEL DESAFÍO
function showObservatoryInstructions() {
    observatoryPhase = "instructions";

    minigameTitle.textContent = "El último secreto del observatorio";
    minigameProgress.textContent = "INSTRUCCIONES DEL DESAFÍO";

    minigameFeedback.textContent = "";

    minigameContent.innerHTML = `
        <div class="observatory-instructions">
            <div class="instruction-symbol">☀ ✧ ☾</div>
            <span class="observatory-kicker">PRUEBA FINAL</span>
            <h2>ALINEA LOS ASTROS</h2>

            <p>
                Los antiguos mecanismos esperan el momento preciso.
                Observa el movimiento de los astros y activa el mecanismo
                cuando el Sol y la Luna estén en el centro.
            </p>

            <div class="instruction-control">
                <span class="alignment-key">ESPACIO</span>
                <span>Presiona cuando ambos astros coincidan con el círculo dorado.</span>
            </div>

            <div class="instruction-countdown">
                EL DESAFÍO COMENZARÁ AUTOMÁTICAMENTE
            </div>
        </div>
    `;

    observatoryTransitionTimeout = setTimeout(() => {
        if (miniCompleted || miniSeconds <= 0) return;
        startObservatoryAlignment();
    }, 5000);
}

function startObservatoryAlignment() {
    observatoryPhase = "alignment";
    observatoryAttemptLocked = false;

    // Activar pantalla completa del desafío
    minigameOverlay.classList.add("alignment-fullscreen");

    minigameTitle.textContent = "";
    minigameProgress.textContent = "";
    minigameFeedback.textContent = "";

    minigameContent.innerHTML = `
        <div class="alignment-fullscreen-scene">

            <div class="alignment-stars"></div>

            <div class="alignment-top">
                <span>✦ MEXiAVENTURA · CÁMARA DEL ECLIPSE ✦</span>
                <h1>EL DESPERTAR DEL OBSERVATORIO</h1>
                <p>El conocimiento de los astros revelará el secreto del templo.</p>
            </div>

            <div class="alignment-center">
                <div class="alignment-target">
                    <span>✧</span>
                </div>

                <div class="alignment-track">

                    <div class="alignment-astro sun" id="alignmentSun">
                        <img src="assets/imagenes/sol.png" alt="Sol">
                    </div>

                    <div class="alignment-astro moon" id="alignmentMoon">
                        <img src="assets/imagenes/luna.png" alt="Luna">
                    </div>

                    <div class="alignment-astro venus" id="alignmentVenus">
                        <img src="assets/imagenes/venus.png" alt="Venus">
                    </div>

                </div>
            </div>

            <div class="alignment-bottom">
                <div class="alignment-labels">
                    <span>☀ SOL</span>
                    <span>☾ LUNA</span>
                    <span>✦ VENUS</span>
                </div>

                <div class="alignment-instruction">
                    <span class="alignment-key">ESPACIO</span>
                    <span>Presiona cuando el Sol y la Luna coincidan con el centro dorado.</span>
                </div>
            </div>

        </div>
    `;

    const sun = document.getElementById("alignmentSun");
    const moon = document.getElementById("alignmentMoon");
    const venus = document.getElementById("alignmentVenus");

    let startTime = performance.now();

    function animateAlignment(now) {
        if (
            observatoryPhase !== "alignment" ||
            miniCompleted ||
            miniSeconds <= 0
        ) return;

        const elapsed = (now - startTime) / 1000;

        const sunX = 50 + 42 * Math.sin(elapsed * 1.35);
        const moonX = 50 + 42 * Math.sin(elapsed * 1.35 + 0.22);
        const venusX = 50 + 42 * Math.sin(elapsed * 0.9 + 1.2);

        sun.style.left = `${sunX}%`;
        moon.style.left = `${moonX}%`;
        venus.style.left = `${venusX}%`;

        observatoryAlignment = {
            sun: sunX,
            moon: moonX
        };

        observatoryAnimation = requestAnimationFrame(animateAlignment);
    }

    observatoryAnimation = requestAnimationFrame(animateAlignment);

    document.addEventListener("keydown", observatorySpaceHandler);
}
                

   

function observatorySpaceHandler(event) {
    if (event.code !== "Space") return;
    if (observatoryPhase !== "alignment") return;

    event.preventDefault();
    attemptAlignment();
}

function attemptAlignment() {
    if (
        observatoryPhase !== "alignment" ||
        observatoryAttemptLocked ||
        miniCompleted ||
        miniSeconds <= 0
    ) return;

    const { sun, moon } = observatoryAlignment;

    if (
        Math.abs(sun - 50) <= 13 &&
        Math.abs(moon - 50) <= 13
    ) {
        finishObservatoryAlignment();
        return;
    }

    observatoryAttemptLocked = true;

    minigameFeedback.textContent =
        "✧ ¡Casi! Los astros todavía no están alineados. Inténtalo de nuevo.";

    setTimeout(() => {
        observatoryAttemptLocked = false;
    }, 650);
}

function finishObservatoryAlignment() {
    observatoryPhase = "completed";

    if (observatoryAnimation) {
        cancelAnimationFrame(observatoryAnimation);
        observatoryAnimation = null;
    }

    document.removeEventListener("keydown", observatorySpaceHandler);

    completeMinigame(
        "¡El observatorio ha despertado!",
        "Pablito logró alinear los astros y activar el antiguo mecanismo maya."
    );

    
}

function beginMinigame() {
    minigameFeedback.textContent = "";

    if (currentMinigame === 0) {
        renderCalendarGame();
        startMiniTimer();

    } else if (currentMinigame === 1) {
        startMaskRevealScene();

    } else if (currentMinigame === 2) {
        renderFeatherGame();
        startMiniTimer();
    }
}
   

    

     
    


    

  

  

// =====================================
// RETO 1: CALENDARIO MAYA
// ARRASTRAR O SELECCIONAR
// =====================================

const calendarSequence = ["PUNTO", "BARRA", "CONCHA"];

const calendarLabels = {
    PUNTO: "•",
    BARRA: "━━━━",
    CONCHA: "◉"
};

function renderCalendarGame() {
    minigameContent.innerHTML = `
        <div class="calendar-slots">
            ${calendarSequence.map((symbol, index) => `
                <div class="calendar-slot"
                     data-slot="${index}"
                     aria-label="Espacio ${index + 1}">
                    <span>PIEZA ${index + 1}</span>
                    <strong>?</strong>
                </div>
            `).join("")}
        </div>

        <p class="mini-progress">
            SÍMBOLOS COLOCADOS: ${miniStep} DE 3
        </p>

        <div class="calendar-bank">
            <button class="calendar-piece" draggable="true" data-piece="CONCHA">
                ◉ CONCHA
            </button>

            <button class="calendar-piece" draggable="true" data-piece="PUNTO">
                • PUNTO
            </button>

            <button class="calendar-piece" draggable="true" data-piece="BARRA">
                ━━━ BARRA
            </button>
        </div>

        <p class="mini-progress">
            Arrastra una pieza o selecciónala y toca su espacio.
        </p>
    `;

    const pieces = minigameContent.querySelectorAll("[data-piece]");
    const slots = minigameContent.querySelectorAll("[data-slot]");

    pieces.forEach(piece => {
        piece.addEventListener("click", () => {
            if (piece.classList.contains("used")) return;

            selectedCalendarPiece = piece.dataset.piece;

            minigameFeedback.textContent =
                `Seleccionaste: ${selectedCalendarPiece}. Ahora toca un espacio.`;

            pieces.forEach(item => {
                item.style.outline = "";
            });

            piece.style.outline = "3px solid #75e7cc";
        });

        piece.addEventListener("dragstart", event => {
            if (piece.classList.contains("used")) {
                event.preventDefault();
                return;
            }

            event.dataTransfer.setData(
                "text/plain",
                piece.dataset.piece
            );

            selectedCalendarPiece = piece.dataset.piece;
        });
    });

    slots.forEach(slot => {
        slot.addEventListener("dragover", event => {
            event.preventDefault();
        });

        slot.addEventListener("drop", event => {
            event.preventDefault();

            const symbol = event.dataTransfer.getData("text/plain");

            if (symbol) {
                placeCalendarPiece(symbol, Number(slot.dataset.slot));
            }
        });

        slot.addEventListener("click", () => {
            if (selectedCalendarPiece) {
                placeCalendarPiece(
                    selectedCalendarPiece,
                    Number(slot.dataset.slot)
                );
            }
        });
    });
}

function placeCalendarPiece(symbol, slotIndex) {
    if (miniCompleted || miniSeconds <= 0) return;

    if (miniSelected.includes(slotIndex)) {
        minigameFeedback.textContent =
            "Ese espacio ya tiene una pieza. Elige otro.";
        return;
    }

    if (symbol !== calendarSequence[slotIndex]) {
        minigameFeedback.textContent =
            "Ese símbolo no corresponde a este espacio. ¡Observa el orden!";
        return;
    }

    miniSelected.push(slotIndex);
    miniStep++;

    const slot = minigameContent.querySelector(
        `[data-slot="${slotIndex}"]`
    );

    slot.classList.add("filled");
    slot.innerHTML = `
        <span>PIEZA ${slotIndex + 1}</span>
        <strong>${calendarLabels[symbol]}</strong>
    `;

    const piece = minigameContent.querySelector(
        `[data-piece="${symbol}"]`
    );

    if (piece) {
        piece.classList.add("used");
        piece.disabled = true;
    }

    const progress = minigameContent.querySelector(".mini-progress");

    if (progress) {
        progress.textContent = `SÍMBOLOS COLOCADOS: ${miniStep} DE 3`;
    }

    selectedCalendarPiece = null;
    minigameFeedback.textContent = "¡Excelente! La inscripción comienza a iluminarse.";

    if (miniStep === 3) {
        completeMinigame(
            "¡Calendario reconstruido!",
            "Los mayas utilizaron puntos para representar el 1, barras para el 5 y una concha para el cero. Su sistema de numeración era vigesimal."
        );
    }
}

// =====================================
// RETO 2: EL TEMPLO DE LA MÁSCARA PERDIDA
// =====================================

let maskRunnerInterval = null;
let maskRunnerY = 0;
let maskRunnerVelocity = 0;
let maskRunnerJumping = false;
let maskRunnerLives = 3;
let maskRunnerGlyphs = 0;
let maskRunnerObjects = [];
let maskRunnerActive = false;

function startMaskRunnerGame() {
    

    minigameTitle.textContent = "El templo de la Máscara Perdida";
    minigameInstructions.textContent = "Prepara tu aventura";

    minigameContent.innerHTML = `
        <div class="mask-intro">

            <div class="mask-intro-art">
                <div class="mask-intro-sun">☀</div>
                <div class="mask-intro-temple">𓂀</div>
                <img src="assets/pablito.png" alt="Pablito">
            </div>

            <div class="mask-intro-info">
                <span class="mask-intro-label">✦ MISIÓN MAYA · RETO 02 ✦</span>

                <h2>EL TEMPLO DE LA<br>MÁSCARA PERDIDA</h2>

                <p>
                    ¡Pablito necesita tu ayuda! Entra al antiguo templo,
                    supera sus trampas y recupera los tres glifos
                    que abrirán la cámara de la máscara.
                </p>

                <div class="mask-objectives">
                    <div>🪨 <span>Esquiva las trampas del templo.</span></div>
                    <div>✦ <span>Recoge los tres glifos sagrados.</span></div>
                    <div>❤️ <span>Conserva tus tres vidas.</span></div>
                </div>

                <div class="mask-key-guide">
                    <div><b>← →</b><span>Moverse</span></div>
                    <div><b>ESPACIO</b><span>Saltar</span></div>
                </div>

                <button class="mask-start-button" id="maskStartButton">
                    COMENZAR RETO ✦
                </button>
            </div>
        </div>
    `;

    document.getElementById("maskStartButton").onclick = () => {
        miniCompleted = false;
        miniSeconds = 60;
        minigameFeedback.textContent = "";
        startMaskRunnerGame();
        startMiniTimer();
    };
}
   // =====================================
// ESCENA CINEMATOGRÁFICA DE LA MÁSCARA
// =====================================

let maskRevealTimeout = null;

function startMaskRevealScene() {
    stopMiniTimer();
    miniCompleted = false;

    const panel = document.querySelector(".minigame-panel");

    panel.classList.add("mask-reveal-mode");

    minigameTitle.textContent = "";
    minigameInstructions.style.display = "none";
    minigameFeedback.textContent = "";

    minigameContinue.hidden = true;
    minigameRetry.hidden = true;

    minigameContent.innerHTML = `
        <section class="mask-reveal-scene" id="maskRevealScene">

            <div class="mask-reveal-temple"></div>
            <div class="mask-reveal-darkness"></div>

            <div class="mask-reveal-heading">
                <span>✦ CÁMARA DEL ECLIPSE ✦</span>
                <h2>EL SECRETO HA SIDO REVELADO</h2>
            </div>

            <div class="mask-reflection" id="maskReflection" hidden>
                <img src="assets/pablito.png" alt="Pablito">

                <div class="mask-reflection-card">
                    <span>✦ PABLITO ✦</span>
                    <p id="maskReflectionText"></p>
                </div>
            </div>

            <div class="mask-final-message" id="maskFinalMessage" hidden>
                <span>✧ CONOCIMIENTO DESCUBIERTO ✧</span>
                <h2>EL LEGADO DE LA MÁSCARA</h2>
                <p>
                    Las máscaras mayas nos permiten conocer parte de sus
                    creencias, ceremonias y extraordinarias habilidades artesanales.
                </p>
                <div class="mask-final-stars">✦ ☀ ✦</div>
            </div>

        </section>
    `;

    const scene = document.getElementById("maskRevealScene");

    // La escena comienza completamente oscura.
    maskRevealTimeout = setTimeout(() => {
        scene.classList.add("temple-lit");
    }, 500);

    // Después aparece la reflexión de Pablito.
    maskRevealTimeout = setTimeout(() => {
        const reflection = document.getElementById("maskReflection");
        const reflectionText = document.getElementById("maskReflectionText");

        reflection.hidden = false;

        reflectionText.textContent =
    "¡Lo conseguimos! Hemos descubierto el secreto de la máscara maya. " +
    "Los antiguos mayas elaboraban algunas máscaras utilizando materiales " +
    "como jade, concha y obsidiana. Sus colores, formas y detalles podían " +
    "representar creencias y tener un significado ceremonial. " +
    "Estas piezas no eran simples adornos: también reflejaban la historia, " +
    "las tradiciones y las creencias de esta gran civilización. " +
    "¡Hoy hemos descubierto una pequeña parte de su extraordinario legado!";

        const narration = reflectionText.textContent;

        if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();

            const voice = new SpeechSynthesisUtterance(narration);
            voice.lang = "es-MX";
            voice.rate = 0.9;
            voice.pitch = 1.15;

            voice.onend = showMaskFinalMessage;
            voice.onerror = showMaskFinalMessage;

            window.speechSynthesis.speak(voice);

            // Respaldo por si el navegador no termina la narración.
            maskRevealTimeout = setTimeout(
                showMaskFinalMessage,
                Math.max(12000, narration.length * 85)
            );
        } else {
            maskRevealTimeout = setTimeout(showMaskFinalMessage, 10000);
        }

    }, 3500);
}

function showMaskFinalMessage() {
    clearTimeout(maskRevealTimeout);

    const reflection = document.getElementById("maskReflection");
    const finalMessage = document.getElementById("maskFinalMessage");

    if (!finalMessage || miniCompleted) return;

    reflection.hidden = true;
    finalMessage.hidden = false;

    miniCompleted = true;

    minigameContinue.textContent = "CONTINUAR ✦";
    minigameContinue.hidden = false;
    minigameRetry.hidden = true;
} 
   

// =====================================
// RETO 3: EL LEGADO DEL PENACHO
// =====================================

let featherMistakes = 0;
const totalFeathers = 8;

function renderFeatherGame() {
    featherMistakes = 0;

    const featherImages = Array.from(
        { length: totalFeathers },
        (_, i) => i + 1
    );

    featherImages.sort(() => Math.random() - 0.5);

    minigameContent.innerHTML = `
        <div class="feather-game">

            <h2>EL LEGADO DEL PENACHO</h2>

            <p class="feather-instructions">
                Arrastra las ocho plumas hasta los espacios vacíos
                para reconstruir el penacho.
            </p>

            <div class="feather-stage">

                <img
                    class="incomplete-headdress"
                    src="assets/imagenes/incompleto.png"
                    alt="Penacho incompleto"
                >

                <div class="feather-targets">
                    ${Array.from({length: 8}, (_, i) => `
                        <div class="feather-slot"
                             data-slot="${i + 1}">
                            ${i + 1}
                        </div>
                    `).join("")}
                </div>

            </div>

            <p class="feather-counter">
                PLUMAS COLOCADAS:
                <strong id="featherCount">0 / 8</strong>
            </p>

            <div class="feather-bank">
                ${featherImages.map(number => `
                    <img
                        class="draggable-feather"
                        src="assets/plumas/pluma${number}.png"
                        data-feather="${number}"
                        draggable="true"
                        alt="Pluma ${number}"
                    >
                `).join("")}
            </div>

        </div>
    `;

    activateFeatherDrag();
}

function activateFeatherDrag() {

    const feathers = minigameContent.querySelectorAll(
        ".draggable-feather"
    );

    const slots = minigameContent.querySelectorAll(
        ".feather-slot"
    );

    feathers.forEach(feather => {

        feather.addEventListener("dragstart", event => {
            if (miniCompleted) {
                event.preventDefault();
                return;
            }

            event.dataTransfer.setData(
                "text/plain",
                feather.dataset.feather
            );
        });

    });

    slots.forEach(slot => {

        slot.addEventListener("dragover", event => {
            event.preventDefault();
            slot.classList.add("slot-hover");
        });

        slot.addEventListener("dragleave", () => {
            slot.classList.remove("slot-hover");
        });

        slot.addEventListener("drop", event => {

            event.preventDefault();
            slot.classList.remove("slot-hover");

            if (miniCompleted || slot.classList.contains("filled")) {
                return;
            }

            const number = event.dataTransfer.getData("text/plain");

            const feather = minigameContent.querySelector(
                `.draggable-feather[data-feather="${number}"]`
            );

            if (!feather) return;

            if (Number(number) !== Number(slot.dataset.slot)) {

                featherMistakes++;

                minigameFeedback.textContent =
                    "✦ Esa pluma no corresponde a este espacio. ¡Intenta otra vez!";

                slot.classList.add("slot-wrong");

                setTimeout(() => {
                    slot.classList.remove("slot-wrong");
                }, 600);

                return;
            }

            const placed = document.createElement("img");

            placed.src = feather.src;
            placed.className = "placed-feather";
            placed.alt = "Pluma colocada";

            slot.innerHTML = "";
            slot.appendChild(placed);
            slot.classList.add("filled");

            feather.classList.add("feather-used");

            const count = minigameContent.querySelector("#featherCount");
            const completed = minigameContent.querySelectorAll(
                ".feather-slot.filled"
            ).length;

            count.textContent = `${completed} / 8`;

            minigameFeedback.textContent =
                "✧ ¡Muy bien! Una pluma más en su lugar.";

            if (completed === totalFeathers) {

                completeMinigame(
                    "¡El penacho ha sido reconstruido!",
                    "¡Excelente trabajo! Las plumas de aves como el quetzal fueron muy apreciadas en distintas culturas mesoamericanas. Se utilizaron en adornos y objetos de gran valor."
                );
            }

        });

    });
}
  






    


  

function completeMinigame(title, explanation) {
    if (miniCompleted) return;

    miniCompleted = true;
    stopMiniTimer();

    minigameTitle.textContent = "Reto completado";
    minigameInstructions.textContent = explanation;

    minigameContent.innerHTML = `
        <div class="mini-success maya-final-screen">

            <div class="maya-final-symbol">✦</div>

            <span class="maya-final-subtitle">
                CÁMARA DEL ECLIPSE
            </span>

            <h2>¡RETO SUPERADO!</h2>

            <div class="maya-final-line"></div>

            <p>
                Has demostrado tus conocimientos
                y superado este desafío maya.
            </p>

            <span class="maya-final-stars">✧ ☀ ✧</span>

        </div>
    `;

    minigameFeedback.textContent = "";

    minigameContinue.hidden = false;
    minigameRetry.hidden = true;
}
   
    function closeMinigame() {
    clearTimeout(maskRevealTimeout);

    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }

    document.querySelector(".minigame-panel")
        .classList.remove("mask-reveal-mode");

    stopMiniTimer();
    stopMiniTimer();

    if (observatoryAnimation) {
        cancelAnimationFrame(observatoryAnimation);
        observatoryAnimation = null;
    }

    clearTimeout(observatoryTransitionTimeout);

    document.removeEventListener(
        "keydown",
        observatorySpaceHandler
    );

    observatoryPhase = "lesson";
    observatoryAttemptLocked = false;

    minigameOverlay.hidden = true;
    minigameOverlay.classList.remove("alignment-fullscreen");

    minigameContinue.hidden = true;
    minigameRetry.hidden = true;

    minigameInstructions.style.display = "none";

    paused = false;
    lastTime = performance.now();
}    


                    
    



function updateHud() {
  livesEl.textContent = "♥ ".repeat(lives).trim() || "—";
  relicCountEl.textContent = `${relics} / 3`;
}

function formatTime(value) {
  const minutes = Math.floor(value / 60).toString().padStart(2, "0");
  const seconds = Math.floor(value % 60).toString().padStart(2, "0");

  return `${minutes}:${seconds}`;
}

function showDiscovery(index) {
  paused = true;

  document.getElementById("infoTitle").textContent =
    discoveries[index].title;

  document.getElementById("infoText").textContent =
    discoveries[index].text;

  document.getElementById("learnNote").textContent =
    discoveries[index].note;

  infoModal.classList.remove("hidden");
}

function closeDiscovery() {
  infoModal.classList.add("hidden");
  paused = false;
  lastTime = performance.now();
}

function endGame(won) {
  gameOver = true;
  paused = true;

  document.getElementById("endTitle").textContent = won
    ? "¡La cámara se ha iluminado!"
    : "La cámara aún guarda sus secretos";

  document.getElementById("endText").textContent = won
    ? "Reuniste las tres reliquias y descubriste nuevos conocimientos sobre la civilización maya. ¡Excelente exploración!"
    : "Inténtalo de nuevo. Observa las trampas y calcula bien tus saltos.";

  endModal.classList.remove("hidden");
}

function damage() {
  if (damageLock || gameOver) return;

  damageLock = true;
  lives--;

  updateHud();

  player.style.filter = "brightness(2) sepia(1) saturate(5)";

  setTimeout(() => {
    player.style.filter = "";
    damageLock = false;
  }, 850);

  if (lives <= 0) {
    endGame(false);
  }
}

function resetGame() {
  playerX = 120;
  playerY = 0;
  velocityY = 0;
  onGround = true;

  lives = 3;
  relics = 0;
  secondsLeft = 1200;

  paused = false;
  gameOver = false;

  collected.clear();

  relicElements.forEach(element => {
    element.classList.remove("collected");
  });
  ballX = 1000;
  ballTrap.style.left = "1000px";
ballActive = false;

ballTrap.classList.remove("active");

trapHit.ball = false;
trapHit.pendulum = false;
trapHit.spikes = false;

  updateHud();

  timerEl.textContent = "20:00";

  endModal.classList.add("hidden");
  pauseModal.classList.add("hidden");
  infoModal.classList.add("hidden");
  stopMiniTimer();
  
  cancelAnimationFrame(observatoryAnimation);
observatoryAnimation = null;

document.removeEventListener("keydown", observatorySpaceHandler);

observatoryPhase = "lesson";
observatoryAlignment = 0;
observatoryAttemptLocked = false;
observatoryLessonIndex = 0;
observatoryQuestionIndex = 0;

minigameOverlay.hidden = true;
minigameContinue.hidden = true;
minigameRetry.hidden = true;

currentMinigame = -1;
miniStep = 0;
miniSelected = [];
miniCompleted = false;
selectedCalendarPiece = null;

currentMinigame = -1;
miniStep = 0;
miniSelected = [];
miniCompleted = false;

  lastTime = performance.now();

  render();
}

function render() {
  const viewportWidth = window.innerWidth;

  const maxCamera = WORLD_WIDTH - viewportWidth;

  const cameraX = Math.max(
    0,
    Math.min(maxCamera, playerX - viewportWidth * 0.34)
  );

  worldTrack.style.transform = `translateX(${-cameraX}px)`;

  player.style.left = `${playerX}px`;

  player.style.bottom =
    `calc(7% + 60px + ${playerY}px)`;

  if (!onGround) {
    player.classList.add("jumping");
  } else {
    player.classList.remove("jumping");
  }
}

function rect(element) {
  const r = element.getBoundingClientRect();

  return {
    left: r.left,
    right: r.right,
    top: r.top,
    bottom: r.bottom
  };
}

function update(dt) {
  if (paused || gameOver) return;

 if (keys.ArrowRight || keys.d || keys.D) {
    playerX += PLAYER_SPEED;
}

if (keys.ArrowLeft || keys.a || keys.A) {
    playerX -= PLAYER_SPEED;
}

  playerX = Math.max(
    0,
    Math.min(WORLD_WIDTH - 100, playerX)
  );
  // COMPROBAR SI PABLITO SIGUE SOBRE UNA PLATAFORMA
render();

if (onGround && playerY > 0) {
    const feet = rect(player);

    const supported = platforms.some(platform => {
        if (!platform) return false;

        const r = rect(platform);

        return (
            feet.right > r.left &&
            feet.left < r.right &&
            Math.abs(feet.bottom - r.top) <= 8
        );
    });

    if (!supported) {
        onGround = false;
        velocityY = 0;
    }
}
// MOVIMIENTO VERTICAL Y COLISIONES CON PLATAFORMAS
const previousBottom = rect(player).bottom;

if (!onGround) {
    velocityY -= GRAVITY;
    playerY += velocityY;

    // Evitar atravesar el suelo
    if (playerY <= 0) {
        playerY = 0;
        velocityY = 0;
        onGround = true;
    }
}

// Actualizar la posición antes de comprobar aterrizajes
render();

if (!onGround && velocityY < 0) {
    const currentPlayer = rect(player);

    platforms.forEach(platform => {
        if (!platform) return;

        const platformRect = rect(platform);

        const horizontalCollision =
            currentPlayer.right > platformRect.left &&
            currentPlayer.left < platformRect.right;

        const landingCollision =
            previousBottom <= platformRect.top + 8 &&
            currentPlayer.bottom >= platformRect.top &&
            currentPlayer.bottom <= platformRect.bottom + 12;

        if (horizontalCollision && landingCollision) {
            playerY += platformRect.top - currentPlayer.bottom;
            velocityY = 0;
            onGround = true;
        }
    });
}
  

  render();

  const p = rect(player);

  // ACTIVAR LA PELOTA
  if (playerX > 650 && !ballActive) {
    ballActive = true;
    ballTrap.classList.add("active");
  }

  // LA PELOTA RUEDA HACIA PABLITO
  if (ballActive) {
    ballX -= 8 * dt;
    ballTrap.style.left = `${ballX}px`;
  }
// DETECTAR COLISIONES CON LAS TRAMPAS
function checkTrap(element, name) {
    if (!element) return;

    const h = rect(element);

    const touching =
        p.right > h.left + 10 &&
        p.left < h.right - 10 &&
        p.bottom > h.top + 10 &&
        p.top < h.bottom - 10;

    // Si Pablito se aleja, la trampa vuelve a estar disponible
    if (!touching) {
        trapHit[name] = false;
        return;
    }

    if (!trapHit[name] && !damageLock) {
        trapHit[name] = true;
        damage();
    }
}




// RECOLECTAR RELIQUIAS Y ABRIR MINIJUEGOS
relicElements.forEach((element, index) => {
    if (collected.has(index)) return;

    const r = rect(element);

    if (
        p.right > r.left &&
        p.left < r.right &&
        p.bottom > r.top &&
        p.top < r.bottom
    ) {
        collected.add(index);
        element.classList.add("collected");

        startMinigame(index);
    }
});
}

    







    


function loop(now) {
  const dt = Math.min((now - lastTime) / 16.67, 2);

  lastTime = now;

  update(dt);

  requestAnimationFrame(loop);
}

function jump() {
  if (!paused && onGround && !gameOver) {
    velocityY = JUMP_POWER;
    onGround = false;
  }
}

document.addEventListener("keydown", event => {

    if (
        ["ArrowLeft", "ArrowRight", "ArrowUp", " "].includes(event.key)
    ) {
        event.preventDefault();
    }

    keys[event.key] = true;

    if (
        event.key === " " ||
        event.key === "ArrowUp" ||
        event.key === "w"
    ) {
        jump();
    }

    if (event.key === "Escape" || event.key === "p") {
        togglePause();
    }

});
    




document.addEventListener("keyup", event => {
  keys[event.key] = false;
});

function togglePause() {
  if (
    gameOver ||
    !infoModal.classList.contains("hidden")
  ) {
    return;
  }

  paused = !paused;

  pauseModal.classList.toggle("hidden", !paused);

  lastTime = performance.now();
}

document.getElementById("pauseBtn")
  .addEventListener("click", togglePause);
  minigameContinue.onclick = closeMinigame;

document.getElementById("resumeBtn")
  .addEventListener("click", togglePause);

document.getElementById("continueBtn")
  .addEventListener("click", closeDiscovery);

document.getElementById("restartBtn")
  .addEventListener("click", resetGame);

function bindHold(buttonId, key) {
  const button = document.getElementById(buttonId);

  button.addEventListener("pointerdown", event => {
    event.preventDefault();
    keys[key] = true;
  });

  ["pointerup", "pointerleave", "pointercancel"].forEach(type => {
    button.addEventListener(type, () => {
      keys[key] = false;
    });
  });
}

bindHold("leftBtn", "ArrowLeft");
bindHold("rightBtn", "ArrowRight");

document.getElementById("jumpBtn")
  .addEventListener("pointerdown", event => {
    event.preventDefault();
    jump();
  });

setInterval(() => {
  if (paused || gameOver) return;

  secondsLeft--;

  timerEl.textContent = formatTime(secondsLeft);

  if (secondsLeft <= 0) {
    endGame(false);
  }
}, 1000);

updateHud();
render();
requestAnimationFrame(loop);