// EXPLORADORES DE TEOTIHUACÁN — Día 1
// Controles: ← → o A/D para moverse; ESPACIO/↑ para saltar.

const menu = document.getElementById("menu");
const game = document.getElementById("game");
const pauseScreen = document.getElementById("pauseScreen");
const winScreen = document.getElementById("winScreen");
const underworldScreen = document.getElementById("underworldScreen");
const underworldFactTitle = document.getElementById("underworldFactTitle");
const underworldFact = document.getElementById("underworldFact");
const world = document.getElementById("world");
const viewport = document.getElementById("viewport");
const player = document.getElementById("player");
const itemsLayer = document.getElementById("itemsLayer");

const hud = {
  lives: document.getElementById("lives"),
  score: document.getElementById("score"),
  fragments: document.getElementById("fragments"),
  finalScore: document.getElementById("finalScore")
};

const WORLD_WIDTH = 4800;
const PLAYER_WIDTH = 62;
const GROUND_BOTTOM = 22; // porcentaje aproximado del alto del mundo
const GRAVITY = 0.72;
const JUMP_POWER = -14.5;
const SPEED = 4.2;

let x = 100;
let y = 0;
let velocityY = 0;
let onGround = true;
let cameraX = 0;
let score = 0;
let lives = 3;
let fragments = 0;
let running = false;
let paused = false;
let animationId = null;
let keys = {};
let touchLeft = false;
let touchRight = false;
let touchJump = false;
let items = [];
let hazards = [];
let damageCooldown = 0;
let projectiles = [];
let enemy = null;
let enemyFireTimer = 150; // 2.5 segundos
let discoveryTimer = null;
const discoveryCard = document.getElementById("discoveryCard");
const discoveryTitle = document.getElementById("discoveryTitle");
const discoveryFact = document.getElementById("discoveryFact");
const discoveryPoints = document.getElementById("discoveryPoints");

function showDiscovery(item) {
  if (!discoveryCard) return;
  discoveryTitle.textContent = "¡Encontraste " + item.name.toLowerCase() + "!";
  discoveryFact.textContent = item.fact;
  discoveryPoints.textContent = "+100 puntos";
  discoveryCard.classList.remove("hidden");
 discoveryTimer = setTimeout(() => {
  discoveryCard.classList.add("hidden");
}, 1500);
  discoveryTimer = setTimeout(() => discoveryCard.classList.add("hidden"), 4200);
}
// DATOS HISTÓRICOS DEL INFRAMUNDO
const underworldFacts = [
  {
    title: "El misterio de las cuevas",
    fact: "En distintas tradiciones mesoamericanas, las cuevas se relacionaban con el origen de la vida y la fertilidad."
  },
  {
    title: "Los colores de los murales",
    fact: "Los habitantes de Teotihuacán decoraron edificios con murales de colores que nos ayudan a conocer su cultura."
  },
  {
    title: "El valor de la obsidiana",
    fact: "La obsidiana era un vidrio volcánico utilizado para fabricar herramientas y objetos ceremoniales."
  },
  {
    title: "Una ciudad monumental",
    fact: "Teotihuacán fue una de las grandes ciudades de Mesoamérica, famosa por sus enormes pirámides y avenidas."
  },
  {
    title: "Las prácticas funerarias",
    fact: "Los entierros y las ofrendas encontrados por los arqueólogos ayudan a investigar las antiguas costumbres."
  }
];

function showUnderworldScreen() {
  running = false;
  cancelAnimationFrame(animationId);

  clearTimeout(discoveryTimer);
  discoveryCard.classList.add("hidden");

  const randomFact =
    underworldFacts[Math.floor(Math.random() * underworldFacts.length)];

  underworldFactTitle.textContent = randomFact.title;
  underworldFact.textContent = randomFact.fact;

  underworldScreen.classList.remove("hidden");
}
function groundY() {
  return viewport.clientHeight * 0.78 - 105;
}

function buildItems() {
  items = [];
  itemsLayer.innerHTML = "";

  const discoveries = [
    { x: 450, height: 110, image: "pluma_preciosa.png", name: "Pluma preciosa",
      fact: "Las plumas de aves vistosas fueron apreciadas en Mesoamérica para adornos y vestimentas ceremoniales." },
    { x: 1350, height: 135, image: "maiz.png", name: "Mazorca de maíz",
      fact: "El maíz fue uno de los cultivos fundamentales para la alimentación de los pueblos mesoamericanos." },
    { x: 2200, height: 115, image: "concha.png", name: "Concha de intercambio",
      fact: "Las conchas marinas podían circular como bienes valiosos en redes de intercambio entre distintas regiones." },
    { x: 3100, height: 135, image: "obsidiana.png", name: "Pieza de obsidiana",
      fact: "La obsidiana es un vidrio volcánico que se trabajaba para fabricar herramientas y objetos ceremoniales." },
    { x: 3950, height: 120, image: "vasija.png", name: "Vasija ceremonial",
      fact: "La cerámica se utilizaba para preparar, almacenar y servir alimentos, además de cumplir funciones rituales." }
  ];

  discoveries.forEach((item, index) => {
    const el = document.createElement("div");
    el.className = "collectible treasure-item";
    const img = document.createElement("img");
    img.src = "assets/" + item.image;
    img.alt = item.name;
    el.appendChild(img);
    el.title = item.name;
    el.style.left = item.x + "px";
    el.style.bottom = `calc(12% + ${item.height}px)`;
    el.style.animationDelay = (index * -0.2) + "s";
    itemsLayer.appendChild(el);
    items.push({ x: item.x, height: item.height, type: "fragment",
      name: item.name, fact: item.fact, el, collected: false });
  });
}


// CREAR TRAMPAS Y GUARDIÁN
function buildHazards() {
  hazards = [];
  projectiles = [];
  enemy = null;
  enemyFireTimer = 150;

  const traps = [760, 1750, 2700, 3650, 4300];

  traps.forEach(position => {
    const el = document.createElement("div");
    el.className = "hazard obsidian-spikes";

    const img = document.createElement("img");
    img.src = "assets/trampa_obsidiana_grande.png";
    img.alt = "Trampa de puntas de obsidiana";

    el.appendChild(img);
    el.style.left = position + "px";

    itemsLayer.appendChild(el);
    hazards.push({
      x: position,
      el
    });
  });

  // GUERRERO ESTÁTICO
  const guardian = document.createElement("div");
  guardian.className = "obsidian-guardian";

  const guardianImg = document.createElement("img");
  guardianImg.src = "assets/guerrero_teotihuacano.png";
  guardianImg.alt = "Guerrero teotihuacano";

  guardian.appendChild(guardianImg);

  const enemyX = 3300;
  guardian.style.left = enemyX + "px";

  itemsLayer.appendChild(guardian);

  enemy = {
    x: enemyX,
    el: guardian
  };
}


function fireObsidianDart() {
  if (!enemy) return;

  const dart = document.createElement("div");
  dart.className = "obsidian-dart";

  const img = document.createElement("img");
  img.src = "assets/flecha_obsidiana.png";
  img.alt = "Flecha de obsidiana";

  dart.appendChild(img);
  dart.style.left = (enemy.x - 25) + "px";

  itemsLayer.appendChild(dart);

  projectiles.push({
    x: enemy.x - 25,
    el: dart
  });
}

function updateProjectiles() {
  if (!enemy) return;

  enemyFireTimer--;

  if (enemyFireTimer <= 0) {
    fireObsidianDart();
    enemyFireTimer = 150;
  }

  const playerCenter = x + PLAYER_WIDTH / 2;

  for (let i = projectiles.length - 1; i >= 0; i--) {
    const arrow = projectiles[i];

    arrow.x -= 7;
    arrow.el.style.left = arrow.x + "px";

    const closeX = Math.abs(playerCenter - arrow.x) < 38;
    const closeY = y < 95;

    if (closeX && closeY && damageCooldown <= 0) {

// DATOS HISTÓRICOS DEL INFRAMUNDO
const underworldFacts = [
  {
    title: "El misterio de las cuevas",
    fact: "En distintas tradiciones mesoamericanas, las cuevas se relacionaban con el origen de la vida y la fertilidad. En Teotihuacán también se han encontrado espacios subterráneos de importancia ritual."
  },
  {
    title: "Los colores de los murales",
    fact: "Los habitantes de Teotihuacán decoraron edificios con murales de colores. Sus pinturas nos permiten conocer aspectos de sus actividades y creencias."
  },
  {
    title: "El valor de la obsidiana",
    fact: "La obsidiana era un vidrio volcánico muy apreciado. Se utilizaba para fabricar herramientas y participaba en las redes de intercambio."
  },
  {
    title: "Una ciudad monumental",
    fact: "Teotihuacán fue una de las grandes ciudades de Mesoamérica. Sus enormes pirámides y avenidas muestran una organización urbana impresionante."
  },
  {
    title: "Las prácticas funerarias",
    fact: "Los entierros y las ofrendas encontrados por los arqueólogos ayudan a investigar las costumbres y creencias de los antiguos habitantes."
  }
];

function showUnderworldScreen() {
  running = false;
  cancelAnimationFrame(animationId);

  clearTimeout(discoveryTimer);
  discoveryCard.classList.add("hidden");

  const randomFact =
    underworldFacts[Math.floor(Math.random() * underworldFacts.length)];

  underworldFactTitle.textContent = randomFact.title;
  underworldFact.textContent = randomFact.fact;

  underworldScreen.classList.remove("hidden");
}

      damagePlayer();
      arrow.el.remove();
      projectiles.splice(i, 1);
      continue;
    }

    if (arrow.x < cameraX - 100 || arrow.x < 0) {
      arrow.el.remove();
      projectiles.splice(i, 1);
    }
  }
}




  


function damagePlayer() {
  if (damageCooldown > 0) return;

  lives--;
  damageCooldown = 90;
  x = Math.max(0, x - 65);

  player.classList.add("hurt");
  updateHud();
if (lives <= 0) {
  showUnderworldScreen();
}
 
}


function checkHazards() {
  if (damageCooldown > 0) return;

  hazards.forEach(hazard => {
    const playerLeft = x;
    const playerRight = x + PLAYER_WIDTH;

    const trapLeft = hazard.x;
    const trapRight = hazard.x + 90;

    // Comprobar si Pablito está sobre la trampa horizontalmente
    const overlapX =
      playerRight > trapLeft &&
      playerLeft < trapRight;

    // Si está suficientemente cerca del suelo,
    // las puntas pueden alcanzarlo.
    const touchingSpikes = y < 75;

    if (overlapX && touchingSpikes) {
      damagePlayer();
    }
  });
}




// Decoración animada del escenario: aves, mariposas, banderines y habitantes.
// Estos elementos son decorativos; no alteran colisiones ni la lógica de recolección.
function buildAmbientScene() {
  const layer = document.getElementById("ambientLayer");
  if (!layer || layer.dataset.ready === "true") return;
  layer.dataset.ready = "true";

  const decorations = [
    { emoji: "🦋", left: 250, top: "32%", className: "ambient-butterfly butterfly-a" },
    { emoji: "🦋", left: 720, top: "48%", className: "ambient-butterfly butterfly-b" },
    { emoji: "🦋", left: 1510, top: "35%", className: "ambient-butterfly butterfly-c" },
    { emoji: "🦋", left: 2850, top: "42%", className: "ambient-butterfly butterfly-d" },
    { emoji: "🐦", left: 3550, top: "17%", className: "ambient-bird bird-d" },
    { emoji: "🌺", left: 4200, top: "74%", className: "ambient-flower flower-c" },
    { emoji: "🐦", left: 560, top: "15%", className: "ambient-bird bird-a" },
    { emoji: "🕊️", left: 1260, top: "22%", className: "ambient-bird bird-b" },
    { emoji: "🐦", left: 1950, top: "18%", className: "ambient-bird bird-c" },
    { emoji: "🌺", left: 930, top: "73%", className: "ambient-flower flower-a" },
    { emoji: "🌼", left: 1680, top: "75%", className: "ambient-flower flower-b" },
    { emoji: "🧺", left: 1130, top: "72%", className: "ambient-market market-a" },
    { emoji: "🧑🏽‍🌾", left: 1190, top: "66%", className: "ambient-person person-a" },
    { emoji: "🧑🏾‍🍳", left: 430, top: "66%", className: "ambient-person person-b" }
  ];

  decorations.forEach(item => {
    const el = document.createElement("span");
    el.className = item.className;
    el.textContent = item.emoji;
    el.style.left = item.left + "px";
    el.style.top = item.top;
    layer.appendChild(el);
  });

  // Banderines pequeños que se mueven con el viento.
  [350, 1040, 1840, 2600, 3350, 4200].forEach((left, i) => {
    const flag = document.createElement("span");
    flag.className = "ambient-flag flag-" + i;
    flag.style.left = left + "px";
    flag.style.top = (i % 2 ? "28%" : "38%");
    flag.textContent = "☀";
    layer.appendChild(flag);
  });
}


function resetGame() {
  x = 100;
  y = 0;
  velocityY = 0;
  onGround = true;
  cameraX = 0;

  score = 0;
  lives = 3;
  fragments = 0;
  keys = {};

  paused = false;
  running = true;
  damageCooldown = 0;

  player.style.left = x + "px";
  player.style.bottom = "12%";
  player.classList.remove("facing-left", "jumping", "walking", "hurt");

  buildItems();
  buildHazards();
  buildAmbientScene();
  updateHud();

  menu.classList.add("hidden");
  pauseScreen.classList.add("hidden");
  winScreen.classList.add("hidden");
  underworldScreen.classList.add("hidden");
  game.classList.remove("hidden");

  cancelAnimationFrame(animationId);
  loop();
}



function updateHud() {
  hud.lives.textContent = lives;
  hud.score.textContent = score;
  hud.fragments.textContent = fragments + "/5";

}

function jump() {
  if (!running || paused || !onGround) return;
  velocityY = JUMP_POWER;
  onGround = false;
  player.classList.add("jumping");
}

function collectNearby() {
  const playerCenter = x + PLAYER_WIDTH / 2;

  items.forEach(item => {
    if (item.collected) return;

    const closeX = Math.abs(playerCenter - item.x) < 48;
    const closeY = Math.abs(y - item.height) < 60;

    if (closeX && closeY) {
      item.collected = true;
      item.el.remove();

      fragments++;
      score += 100;
      showDiscovery(item);

      if (fragments === 5) {
        // Con los cinco objetos, continúa hasta el altar al final del recorrido.
      }

      updateHud();
    }
  });
}

function updatePlayer() {
  const left = keys.ArrowLeft || keys.a || touchLeft;
  const right = keys.ArrowRight || keys.d || touchRight;
  if (left) {
    x -= SPEED;
    player.classList.add("facing-left");
  }
  if (right) {
    x += SPEED;
    player.classList.remove("facing-left");
  }
  x = Math.max(0, Math.min(WORLD_WIDTH - PLAYER_WIDTH, x));

  if (!onGround) {
    velocityY += GRAVITY;
    y -= velocityY;
    if (y <= 0) {
      y = 0;
      velocityY = 0;
      onGround = true;
      player.classList.remove("jumping");
    }
  }

  player.style.left = x + "px";
  player.style.bottom = `calc(12% + ${y}px)`;
  player.classList.toggle("walking", !!(left || right) && onGround);
  if (damageCooldown > 0) {
  damageCooldown--;

  if (damageCooldown === 0) {
    player.classList.remove("hurt");
  }
}

checkHazards();
updateProjectiles();
  collectNearby();

  cameraX = Math.max(0, Math.min(WORLD_WIDTH - viewport.clientWidth, x - viewport.clientWidth * 0.35));
  world.style.transform = `translateX(${-cameraX}px)`;

  if (fragments === 5 && x > WORLD_WIDTH - 260) {
    finishGame();
  }
}

function loop() {
  if (!running || paused) return;
  updatePlayer();
  animationId = requestAnimationFrame(loop);
}

function finishGame() {
  running = false;
  hud.finalScore.textContent = score;
  winScreen.classList.remove("hidden");
  cancelAnimationFrame(animationId);
}

function pauseGame() {
  if (!running) return;
  paused = true;
  pauseScreen.classList.remove("hidden");
  cancelAnimationFrame(animationId);
}

function resumeGame() {
  if (!running) return;
  paused = false;
  pauseScreen.classList.add("hidden");
  loop();
}

document.getElementById("startBtn").addEventListener("click", resetGame);
document.getElementById("pauseBtn").addEventListener("click", pauseGame);
document.getElementById("resumeBtn").addEventListener("click", resumeGame);
document.getElementById("restartBtn").addEventListener("click", resetGame);
document.getElementById("playAgainBtn").addEventListener("click", resetGame);
document.getElementById("underworldRetryBtn")
  .addEventListener("click", resetGame);

document.addEventListener("keydown", event => {
  const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
  if (["ArrowLeft","ArrowRight","ArrowUp"," "].includes(event.key)) event.preventDefault();
  keys[key] = true;
  if (event.key === " " || event.key === "ArrowUp" || key === "w") jump();
  if (event.key === "Escape" && !game.classList.contains("hidden")) {
    paused ? resumeGame() : pauseGame();
  }
});
document.addEventListener("keyup", event => {
  const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
  keys[key] = false;
});

function holdButton(id, setter) {
  const btn = document.getElementById(id);
  const start = e => { e.preventDefault(); setter(true); };
  const end = e => { e.preventDefault(); setter(false); };
  btn.addEventListener("pointerdown", start);
  ["pointerup","pointerleave","pointercancel"].forEach(type => btn.addEventListener(type, end));
}
holdButton("leftBtn", value => touchLeft = value);
holdButton("rightBtn", value => touchRight = value);
document.getElementById("jumpBtn").addEventListener("pointerdown", event => {
  event.preventDefault(); jump();
});

// Si agregas tu imagen, guárdala como assets/pablito.png.
// El juego la detecta automáticamente; mientras tanto muestra un personaje provisional.
const pablitoImage = new Image();
pablitoImage.onload = () => player.classList.add("with-image");
pablitoImage.onerror = () => console.info("Agrega assets/pablito.png para usar tu personaje.");
pablitoImage.src = "assets/pablito.png";
const cinematicIntro = document.getElementById("cinematicIntro");
const cinematicImage = document.getElementById("cinematicImage");
const cinematicText = document.getElementById("cinematicText");



const introScenes = [
  {
    position: "0% 0%",
    text: "Hace siglos, una gran ciudad dominaba el Valle de México..."
  },
  {
    position: "100% 0%",
    text: "Sus caminos conectaban templos y grandes misterios."
  },
  {
    position: "0% 100%",
    text: "Sus habitantes dejaron huellas de una civilización extraordinaria."
  },
  {
    position: "100% 100%",
    text: "Ahora, sus secretos esperan ser descubiertos..."
  }
];

let introTimer;
let currentScene = 0;

function showIntroScene() {
  if (currentScene >= introScenes.length) {
    finishIntro();
    return;
  }

  const scene = introScenes[currentScene];

  cinematicText.style.opacity = "0";

  setTimeout(() => {
    cinematicImage.style.backgroundPosition = scene.position;
    cinematicImage.style.transform = "scale(1.18)";
    cinematicText.textContent = scene.text;
    cinematicText.style.opacity = "1";

    currentScene++;
    introTimer = setTimeout(showIntroScene, 5000);
  }, 800);
}

function finishIntro() {
  clearTimeout(introTimer);
  cinematicIntro.classList.add("hidden");
  menu.classList.remove("hidden");
}


showIntroScene();
const botonIniciarOlmeca = document.getElementById("iniciar-neon");
const escenaVideoNivel1 = document.getElementById("escenaVideoNivel1");
const videoCinematicoNivel1 = document.getElementById("videoNivel1");

if (botonIniciarOlmeca) {

    botonIniciarOlmeca.addEventListener("click", async function () {
       
        // Comprobar qué nivel seleccionó el jugador
        const nivel = window.nivelSeleccionado;

        // ACCESO DIRECTO AL NIVEL 5
        if (nivel === 5) {

            // Cerrar la tarjeta del nivel
            cerrarNivel();

            // Abrir el archivo del Nivel 5
            window.location.href = "Niveles/NivelCinco/NivelCinco.html";

            return;
        }

        // Mantener el acceso actual al Nivel 1
        if (nivel !== 1) {
            alert("¡Este nivel estará disponible muy pronto!");
            return;
        }

        // Comprobar que existen los elementos de la cinemática
        if (!escenaVideoNivel1 || !videoCinematicoNivel1) {
            console.error("No se encontró el contenedor o el video.");
            return;
        }

        // Mostrar la escena de video
        escenaVideoNivel1.style.display = "flex";

        // Preparar el video
        videoCinematicoNivel1.pause();
        videoCinematicoNivel1.currentTime = 0;
        videoCinematicoNivel1.loop = false;

        // Cuando termine la cinemática, entrar al Nivel 1
        videoCinematicoNivel1.onended = function () {

            escenaVideoNivel1.style.display = "none";

            window.location.href = "Niveles/NivelUno.html";
        };

        // Si el video falla
        videoCinematicoNivel1.onerror = function () {

            console.error("No se pudo cargar la cinemática.");

            escenaVideoNivel1.style.display = "none";

            document.getElementById("pantallaMapa").style.display = "block";

            alert("No se pudo cargar el video. Revisa su ubicación y formato.");
        };

        // Reproducir la cinemática
        try {

            await videoCinematicoNivel1.play();

        } catch (error) {

            console.error("Error al reproducir la cinemática:", error);

            escenaVideoNivel1.style.display = "none";

            document.getElementById("pantallaMapa").style.display = "block";

            alert("No se pudo reproducir el video.");
        }

    });

}
