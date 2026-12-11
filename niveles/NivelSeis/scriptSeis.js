
console.log("NUEVO NIVEL 6 CARGADO");
const canvas = document.getElementById("canvasJuego");
const ctx = canvas.getContext("2d");

const pantallaInicio = document.getElementById("pantallaInicio");
const escenario = document.getElementById("escenario");
const botonComenzar = document.getElementById("botonComenzar");
const contadorRecuerdos = document.getElementById("recuerdos");

let ancho, alto;
let iniciado = false;
let camara = { x: 0, y: 0 };

const mundo = {
    ancho: 2200,
    alto: 1600
};

const jugador = {
    x: 1050,
    y: 780,
    ancho: 34,
    alto: 48,
    velocidad: 4,
    direccion: "abajo"
};

const teclas = {};

let ecosActivos = false;
let recuerdosEncontrados = 0;

const recuerdos = [
    { x: 500, y: 450, encontrado: false },
    { x: 1500, y: 650, encontrado: false },
    { x: 1100, y: 1250, encontrado: false }
];

const personajes = [
    { x: 750, y: 650, nombre: "Habitante de Tlaxcala" },
    { x: 1600, y: 1100, nombre: "Consejero tlaxcalteca" }
];

// =====================================
// CONTROLES
// =====================================

window.addEventListener("keydown", (e) => {
    const tecla = e.key.toLowerCase();

    if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(tecla)) {
        e.preventDefault();
    }

    if (e.repeat) return;

    teclas[tecla] = true;

    if (!iniciado) return;

    if (tecla === "q") {
        ecosActivos = !ecosActivos;
    }

    if (tecla === "e") {
        interactuar();
    }
});

window.addEventListener("keyup", (e) => {
    teclas[e.key.toLowerCase()] = false;
});

// =====================================
// INICIO
// =====================================

botonComenzar.addEventListener("click", () => {
    pantallaInicio.classList.add("oculto");
    escenario.classList.remove("oculto");

    iniciado = true;
    ajustarCanvas();

    requestAnimationFrame(bucle);
});

function ajustarCanvas() {
    ancho = window.innerWidth;
    alto = window.innerHeight;

    canvas.width = ancho;
    canvas.height = alto;
}

window.addEventListener("resize", () => {
    if (iniciado) ajustarCanvas();
});

// =====================================
// MOVIMIENTO DE PABLITO
// =====================================

function moverJugador() {
    let dx = 0;
    let dy = 0;

    if (teclas["a"] || teclas["arrowleft"]) dx--;
    if (teclas["d"] || teclas["arrowright"]) dx++;
    if (teclas["w"] || teclas["arrowup"]) dy--;
    if (teclas["s"] || teclas["arrowdown"]) dy++;

    if (dx !== 0 || dy !== 0) {
        const longitud = Math.hypot(dx, dy);

        dx /= longitud;
        dy /= longitud;

        jugador.x += dx * jugador.velocidad;
        jugador.y += dy * jugador.velocidad;

        if (Math.abs(dx) > Math.abs(dy)) {
            jugador.direccion = dx > 0 ? "derecha" : "izquierda";
        } else {
            jugador.direccion = dy > 0 ? "abajo" : "arriba";
        }
    }

    jugador.x = Math.max(0, Math.min(mundo.ancho - jugador.ancho, jugador.x));
    jugador.y = Math.max(0, Math.min(mundo.alto - jugador.alto, jugador.y));
}

// =====================================
// CÁMARA
// =====================================

function actualizarCamara() {
    camara.x = jugador.x + jugador.ancho / 2 - ancho / 2;
    camara.y = jugador.y + jugador.alto / 2 - alto / 2;

    camara.x = Math.max(0, Math.min(camara.x, mundo.ancho - ancho));
    camara.y = Math.max(0, Math.min(camara.y, mundo.alto - alto));
}

// =====================================
// ESCENARIO
// =====================================

function dibujarEscenario() {
    ctx.fillStyle = "#71865c";
    ctx.fillRect(0, 0, mundo.ancho, mundo.alto);

    // Caminos
    ctx.fillStyle = "#b69b72";
    ctx.fillRect(0, 720, mundo.ancho, 150);
    ctx.fillRect(1000, 0, 160, mundo.alto);

    // Plaza ceremonial
    ctx.fillStyle = "#c3a77c";
    ctx.fillRect(850, 550, 470, 420);

    // Construcción central
    ctx.fillStyle = "#94734e";
    ctx.fillRect(990, 640, 190, 180);

    ctx.fillStyle = "#d0b17d";
    ctx.fillRect(1010, 660, 150, 145);

    // Escalones
    ctx.fillStyle = "#795c40";
    ctx.fillRect(1040, 805, 90, 35);

    // Vegetación
    for (let x = 100; x < mundo.ancho; x += 270) {
        for (let y = 120; y < mundo.alto; y += 300) {
            if (Math.abs(x - 1080) < 330 &&
                Math.abs(y - 760) < 300) continue;

            dibujarArbol(x, y);
        }
    }

    // Bordes del mundo
    ctx.strokeStyle = "#344d35";
    ctx.lineWidth = 18;
    ctx.strokeRect(0, 0, mundo.ancho, mundo.alto);
}

function dibujarArbol(x, y) {
    ctx.fillStyle = "#64452c";
    ctx.fillRect(x - 9, y, 18, 38);

    ctx.fillStyle = "#28543a";
    ctx.beginPath();
    ctx.arc(x, y - 8, 34, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#47744a";
    ctx.beginPath();
    ctx.arc(x - 15, y - 20, 20, 0, Math.PI * 2);
    ctx.fill();
}

// =====================================
// PABLITO
// =====================================

function dibujarJugador() {
    const x = jugador.x;
    const y = jugador.y;

    // Sombra
    ctx.fillStyle = "rgba(0,0,0,0.2)";
    ctx.beginPath();
    ctx.ellipse(x + 17, y + 45, 18, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cuerpo
    ctx.fillStyle = "#b77b42";
    ctx.fillRect(x + 5, y + 17, 25, 22);

    // Cabeza
    ctx.fillStyle = "#dca779";
    ctx.beginPath();
    ctx.arc(x + 17, y + 11, 12, 0, Math.PI * 2);
    ctx.fill();

    // Cabello
    ctx.fillStyle = "#39271e";
    ctx.fillRect(x + 6, y + 1, 23, 7);

    // Piernas
    ctx.fillStyle = "#47352a";
    ctx.fillRect(x + 7, y + 37, 8, 10);
    ctx.fillRect(x + 20, y + 37, 8, 10);

    // Indicador de dirección
    ctx.fillStyle = "#fff4d5";
    ctx.beginPath();

    if (jugador.direccion === "arriba") {
        ctx.arc(x + 17, y - 5, 3, 0, Math.PI * 2);
    } else if (jugador.direccion === "abajo") {
        ctx.arc(x + 17, y + 24, 3, 0, Math.PI * 2);
    } else if (jugador.direccion === "derecha") {
        ctx.arc(x + 34, y + 23, 3, 0, Math.PI * 2);
    } else {
        ctx.arc(x, y + 23, 3, 0, Math.PI * 2);
    }

    ctx.fill();
}

// =====================================
// ECOS DEL PASADO
// =====================================

function dibujarRecuerdos() {
    recuerdos.forEach((recuerdo) => {
        if (recuerdo.encontrado) return;

        if (!ecosActivos) return;

        ctx.save();

        ctx.shadowBlur = 25;
        ctx.shadowColor = "#ffe58a";
        ctx.fillStyle = "#f4d77b";

        ctx.beginPath();
        ctx.arc(recuerdo.x, recuerdo.y, 19, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0;
        ctx.fillStyle = "#684b25";
        ctx.font = "bold 19px Georgia";
        ctx.textAlign = "center";
        ctx.fillText("✦", recuerdo.x, recuerdo.y + 7);

        ctx.restore();
    });
}

// =====================================
// PERSONAJES
// =====================================

function dibujarPersonajes() {
    personajes.forEach((personaje) => {
        ctx.fillStyle = "#8c503b";
        ctx.fillRect(personaje.x, personaje.y + 15, 30, 32);

        ctx.fillStyle = "#dca779";
        ctx.beginPath();
        ctx.arc(personaje.x + 15, personaje.y + 10, 12, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#f5e6bd";
        ctx.font = "13px Georgia";
        ctx.textAlign = "center";
        ctx.fillText("¡", personaje.x + 15, personaje.y - 12);
    });
}

// =====================================
// INTERACCIONES
// =====================================

function interactuar() {
    if (ecosActivos) {
        for (const recuerdo of recuerdos) {
            const distancia = Math.hypot(
                jugador.x - recuerdo.x,
                jugador.y - recuerdo.y
            );

            if (!recuerdo.encontrado && distancia < 65) {
                recuerdo.encontrado = true;
                recuerdosEncontrados++;

                contadorRecuerdos.textContent =
                    `RECUERDOS: ${recuerdosEncontrados} / 3`;

                alert("¡Has descubierto un recuerdo histórico!");
                return;
            }
        }
    }

    for (const personaje of personajes) {
        const distancia = Math.hypot(
            jugador.x - personaje.x,
            jugador.y - personaje.y
        );

        if (distancia < 75) {
            alert("¡Hola, viajero! Hay acontecimientos importantes que debes conocer sobre Tlaxcala.");
            return;
        }
    }
}

// =====================================
// BUCLE DEL JUEGO
// =====================================

function bucle() {
    if (!iniciado) return;

    moverJugador();
    actualizarCamara();

    ctx.clearRect(0, 0, ancho, alto);

    ctx.save();
    ctx.translate(-camara.x, -camara.y);

    dibujarEscenario();
    dibujarRecuerdos();
    dibujarPersonajes();
    dibujarJugador();

    ctx.restore();

    ctx.fillStyle = "#fff1ae";
    ctx.font = "bold 15px Georgia";
    ctx.textAlign = "center";

    ctx.fillText(
        ecosActivos ? "ECOS DEL PASADO ACTIVADOS" : "Presiona Q para activar los Ecos del Pasado",
        ancho / 2,
        alto - 65
    );

    requestAnimationFrame(bucle);
}
