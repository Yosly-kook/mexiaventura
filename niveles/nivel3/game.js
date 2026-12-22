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
const JUMP_POWER = 14;
const GRAVITY = 0.68;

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

  updateHud();

  timerEl.textContent = "20:00";

  endModal.classList.add("hidden");
  pauseModal.classList.add("hidden");
  infoModal.classList.add("hidden");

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

  if (keys.ArrowRight || keys.d) {
    playerX += PLAYER_SPEED;
  }

  if (keys.ArrowLeft || keys.a) {
    playerX -= PLAYER_SPEED;
  }

  playerX = Math.max(
    0,
    Math.min(WORLD_WIDTH - 100, playerX)
  );

  if (!onGround) {
    velocityY -= GRAVITY;
    playerY += velocityY;

    if (playerY <= 0) {
      playerY = 0;
      velocityY = 0;
      onGround = true;
    }
  }

  render();

  const p = rect(player);

  document.querySelectorAll(".hazard").forEach(hazard => {
    const h = rect(hazard);

    if (
      p.right > h.left + 8 &&
      p.left < h.right - 8 &&
      p.bottom > h.top &&
      p.top < h.bottom
    ) {
      damage();

      playerY = 85;
      velocityY = 7;
      onGround = false;
    }
  });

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

      relics++;

      updateHud();

      showDiscovery(index);

      if (relics === 3) {
        setTimeout(() => endGame(true), 250);
      }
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

  if (event.key.toLowerCase() === "p" && !gameOver) {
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