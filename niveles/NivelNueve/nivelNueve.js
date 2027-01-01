
// =============================================
// MEXIAVENTURA - NIVEL 9
// LA NOCHE TRISTE
// =============================================

const pablito = document.getElementById("pablito");
const imagenPablito = pablito.querySelector("img");

const imagenCorriendo = "recursos/pablitoCorriendo.png";
const imagenSaltando = "recursos/pablitoSaltando.png";
const escenario = document.getElementById("escenario");
const fondo = document.getElementById("fondo");
const contenedorObstaculos = document.getElementById("obstaculos");
const contenedorPlataformas = document.getElementById("plataformas");

const corazones = document.getElementById("corazones");
const progreso = document.getElementById("progreso");

const tarjeta = document.getElementById("tarjetaHistorica");
const tituloHistorico = document.getElementById("tituloHistorico");
const textoHistorico = document.getElementById("textoHistorico");

// =============================================
// CONFIGURACIÓN
// =============================================

let posicionX = 150;
let saltoY = 0;
let velocidadSalto = 0;

let vidas = 5;
let obstaculosSuperados = 0;

let moviendoDerecha = false;
let moviendoIzquierda = false;

let saltando = false;
let pausado = false;
let invencible = false;
let terminado = false;

const velocidad = 5;
const gravedad = -0.7;
const fuerzaSalto = 18;
const suelo = 80;
// ALTURA ACTUAL DE LA CALZADA
let alturaPiso = 0;

let ultimoTiempo = 0;

// =============================================
// OCHO OBSTÁCULOS
// =============================================

const datosObstaculos = [
    {
        x: 500,
        imagen: "caja.png",
        nombre: "Cajas de madera",
        titulo: "LOS OBSTÁCULOS DEL CAMINO",
        texto: "Durante la huida, los caminos de Tenochtitlan se convirtieron en rutas difíciles de atravesar."
    },
    {
        x: 1000,
        imagen: "rocas.png",
        nombre: "Escombros",
        titulo: "EL CAOS EN LA CIUDAD",
        texto: "La ciudad sufrió graves daños durante los enfrentamientos entre mexicas y españoles."
    },
    {
        x: 1500,
        imagen: "maderas.png",
        nombre: "Maderas atravesadas",
        titulo: "UNA HUIDA COMPLICADA",
        texto: "Los fugitivos intentaban avanzar por las calzadas y superar los obstáculos que encontraban."
    },
    {
        x: 2000,
        imagen: "puente.png",
        nombre: "Puente roto",
        titulo: "LAS CALZADAS",
        texto: "Las calzadas conectaban Tenochtitlan con tierra firme y tenían puentes que permitían el paso sobre los canales."
    },
    {
        x: 2500,
        imagen: "barril.png",
        nombre: "Barril",
        titulo: "EL PELIGRO DEL RECORRIDO",
        texto: "La retirada fue complicada y estuvo marcada por enfrentamientos y dificultades para escapar."
    },
    {
        x: 3000,
        imagen: "puente.png",
        nombre: "Puente deteriorado",
        titulo: "LA RETIRADA",
        texto: "Los españoles y sus aliados intentaron abandonar Tenochtitlan durante la noche del 30 de junio de 1520."
    },
    {
        x: 3500,
        imagen: "rocas.png",
        nombre: "Piedras que caen",
        titulo: "LA RESISTENCIA MEXICA",
        texto: "Los mexicas defendieron su ciudad y atacaron a quienes intentaban escapar."
    },
    {
        x: 3850,
        imagen: "trampas.png",
        nombre: "Gran abertura",
        titulo: "EL FINAL DEL RECORRIDO",
        texto: "La retirada española terminó en una derrota. Este acontecimiento es conocido como la Noche Triste."
    }
];

// =============================================
// PLATAFORMAS Y ESCALONES DE PIEDRA
// =============================================

const datosPlataformas = [
    { x: 650, altura: 45 },
    { x: 820, altura: 90 },

    { x: 1130, altura: 45 },
    { x: 1310, altura: 90 },

    { x: 2130, altura: 45 },
    { x: 2310, altura: 90 },

    { x: 3130, altura: 45 },
    { x: 3310, altura: 90 }
];

// CREAR LAS PLATAFORMAS
datosPlataformas.forEach((dato) => {

    const plataforma = document.createElement("div");

    plataforma.className = "plataforma";

    plataforma.style.left = dato.x + "px";
    plataforma.style.bottom =
        (suelo + dato.altura - 65) + "px";

    contenedorPlataformas.appendChild(plataforma);

    dato.elemento = plataforma;
});

// CREAR OBSTÁCULOS CON IMÁGENES
datosObstaculos.forEach((dato, indice) => {
    const obstaculo = document.createElement("div");
    obstaculo.className = "obstaculo";

    // Identificar las piedras que caerán
    if (dato.nombre === "Piedras que caen") {
        obstaculo.classList.add("piedras");
        dato.cayendo = false;
    }

    const imagen = document.createElement("img");
    imagen.src = "recursos/" + dato.imagen;
    imagen.alt = dato.nombre;

    obstaculo.appendChild(imagen);
    obstaculo.style.left = dato.x + "px";
    obstaculo.dataset.indice = indice;

    contenedorObstaculos.appendChild(obstaculo);

    dato.elemento = obstaculo;
    dato.superado = false;
    dato.golpeado = false;
});

// =============================================
// CONTROLES
// =============================================

document.addEventListener("keydown", (evento) => {

    if (
        ["ArrowRight", "ArrowLeft", "Space"].includes(evento.code)
    ) {
        evento.preventDefault();
    }

    if (terminado || pausado) return;

    if (evento.code === "ArrowRight") {
        moviendoDerecha = true;
    }

    if (evento.code === "ArrowLeft") {
        moviendoIzquierda = true;
    }

    if (evento.code === "Space" && !saltando) {
        velocidadSalto = fuerzaSalto;
        saltando = true;
    }

});

document.addEventListener("keyup", (evento) => {

    if (evento.code === "ArrowRight") {
        moviendoDerecha = false;
    }

    if (evento.code === "ArrowLeft") {
        moviendoIzquierda = false;
    }

});

// =============================================
// ACTUALIZAR VIDAS
// =============================================

function actualizarVidas() {

    corazones.textContent =
        "❤️ ".repeat(vidas) || "💔";
}

// =============================================
// RECIBIR DAÑO
// =============================================

function recibirDano() {

    if (invencible || terminado) return;

    vidas--;

    actualizarVidas();

    invencible = true;

    pablito.style.opacity = "0.4";

    setTimeout(() => {
        invencible = false;
        pablito.style.opacity = "1";
    }, 1200);

    if (vidas <= 0) {
        finalizarJuego(false);
    }
}

// =============================================
// MOSTRAR TARJETA HISTÓRICA
// =============================================

function mostrarTarjeta(dato) {

    pausado = true;

    moviendoDerecha = false;
    moviendoIzquierda = false;

    tituloHistorico.textContent = dato.titulo;
    textoHistorico.textContent = dato.texto;

    tarjeta.style.display = "block";
}

// =============================================
// COMPROBAR OBSTÁCULOS
// =============================================

function comprobarObstaculos() {
    // ACTIVAR CAÍDA DE PIEDRAS
    datosObstaculos.forEach((dato) => {

        if (
            dato.nombre === "Piedras que caen" &&
            !dato.cayendo &&
            posicionX + 120 >= dato.x - 180
        ) {

            dato.cayendo = true;

            dato.elemento.style.transition = "bottom 0.7s ease-in";

            dato.elemento.style.bottom = "100px";
        }

    });

    const rectPablito = pablito.getBoundingClientRect();

    datosObstaculos.forEach((dato) => {

        if (dato.superado || terminado) return;

        const rectObstaculo =
            dato.elemento.getBoundingClientRect();

        // Comprobar colisión real entre ambos elementos
        const colision =
            rectPablito.right > rectObstaculo.left + 10 &&
            rectPablito.left < rectObstaculo.right - 10 &&
            rectPablito.bottom > rectObstaculo.top + 10 &&
            rectPablito.top < rectObstaculo.bottom - 10;

        // Solo recibe daño cuando está demasiado cerca del suelo
        if (colision && saltoY < 35) {

            recibirDano();

        }

        // Registrar el obstáculo cuando Pablito lo supera
        if (rectPablito.left > rectObstaculo.right) {

            dato.superado = true;

            obstaculosSuperados++;

            progreso.textContent =
                obstaculosSuperados + " / 8";

            dato.elemento.style.opacity = "0.35";

            mostrarTarjeta(dato);
        }

    });
}


// =============================================
// CÁMARA
// =============================================

function actualizarCamara() {

    const anchoEscenario = 4200;

    const desplazamientoMaximo =
        anchoEscenario - window.innerWidth;

    let camaraX = posicionX - window.innerWidth * 0.35;

    camaraX = Math.max(0, camaraX);

    camaraX = Math.min(desplazamientoMaximo, camaraX);

    escenario.style.transform =
        `translateX(-${camaraX}px)`;

    fondo.style.transform = `translateX(-${camaraX}px)`;
}

// =============================================
// FINALIZAR JUEGO
// =============================================

function finalizarJuego(victoria) {

    terminado = true;

    moviendoDerecha = false;
    moviendoIzquierda = false;

    document.getElementById("pantallaFinal").style.display = "flex";

    document.getElementById("tituloFinal").textContent =
        victoria ? "¡LO LOGRASTE, PABLITO!" : "¡INTÉNTALO DE NUEVO!";

    document.getElementById("mensajeFinal").textContent =
        victoria
        ? "Has superado los ocho obstáculos de la Noche Triste."
        : "Pablito se ha quedado sin vidas. ¡Puedes volver a intentarlo!";
}

// =============================================
// BUCLE PRINCIPAL
// =============================================

function actualizarJuego(tiempo) {

    if (!ultimoTiempo) ultimoTiempo = tiempo;

    const diferencia = Math.min(
        (tiempo - ultimoTiempo) / 16.67,
        2
    );

    ultimoTiempo = tiempo;

    if (!pausado && !terminado) {

        if (moviendoDerecha) {
            posicionX += velocidad * diferencia;
        }

        if (moviendoIzquierda) {
            posicionX -= velocidad * diferencia;
        }

        posicionX = Math.max(0, Math.min(4080, posicionX));

        // RECORDAR LA ALTURA ANTES DEL MOVIMIENTO
        const alturaAnterior = suelo + alturaPiso + saltoY;

        // =============================================
        // SALTO Y ATERRIZAJE EN PLATAFORMAS
        // =============================================

        if (saltando) {

            saltoY += velocidadSalto * diferencia;

            velocidadSalto += gravedad * diferencia;

            // Detectar aterrizaje cuando Pablito está cayendo
            if (velocidadSalto <= 0) {

                const alturaActual = suelo + alturaPiso + saltoY;
                let aterrizo = false;

                datosPlataformas.forEach((dato) => {

                    const hayEspacio =
                        posicionX + 120 > dato.x &&
                        posicionX < dato.x + 180;

                    const alturaPlataforma = suelo + dato.altura;

                    if (
                        hayEspacio &&
                        alturaAnterior >= alturaPlataforma &&
                        alturaActual <= alturaPlataforma
                    ) {

                        alturaPiso = dato.altura;
                        saltoY = 0;
                        velocidadSalto = 0;
                        saltando = false;
                        aterrizo = true;
                    }

                });

                // Si llega al suelo normal
                if (!aterrizo && alturaActual <= suelo) {

                    alturaPiso = 0;
                    saltoY = 0;
                    velocidadSalto = 0;
                    saltando = false;

                }
            }
        }

        pablito.style.left = posicionX + "px";

        // =============================================
        // CAER AL SALIR DE UNA PLATAFORMA
        // =============================================

        if (!saltando && alturaPiso > 0) {

            const sigueSobrePlataforma = datosPlataformas.some((dato) =>
                posicionX + 120 > dato.x &&
                posicionX < dato.x + 180 &&
                alturaPiso === dato.altura
            );

            if (!sigueSobrePlataforma) {
                saltando = true;
                velocidadSalto = 0;
            }
        }

        pablito.style.bottom = (suelo + alturaPiso + saltoY) + "px";
        // CAMBIAR ANIMACIÓN DE PABLITO
        let nuevaImagen;

        if (saltando) {
            nuevaImagen = imagenSaltando;
        } else if (moviendoDerecha || moviendoIzquierda) {
            nuevaImagen = imagenCorriendo;
        } else {
            nuevaImagen = "recursos/pablito-quieto.png";
        }

        if (imagenPablito.getAttribute("src") !== nuevaImagen) {
            imagenPablito.src = nuevaImagen;
        }

        actualizarCamara();

        comprobarObstaculos();

        if (
            posicionX >= 4080 &&
            obstaculosSuperados === 8 &&
            !terminado
        ) {
            finalizarJuego(true);
        }
    }

    requestAnimationFrame(actualizarJuego);
}

// =============================================
// BOTONES
// =============================================

document.getElementById("botonPausa").addEventListener("click", () => {

    if (terminado) return;

    pausado = true;

    document.getElementById("pantallaPausa").style.display = "flex";
});

document.getElementById("reanudar").addEventListener("click", () => {

    document.getElementById("pantallaPausa").style.display = "none";

    pausado = false;
});

document.getElementById("continuarHistorico").addEventListener("click", () => {

    tarjeta.style.display = "none";

    pausado = false;
});

document.getElementById("reiniciar").addEventListener("click", () => {
    location.reload();
});

document.getElementById("volverJugar").addEventListener("click", () => {
    location.reload();
});

// REGRESAR AL MAPA DE NIVELES
document.getElementById("volverMapa").addEventListener("click", () => {
    sessionStorage.setItem("regresarAlMapa", "true");
    window.location.href = "../../Index.html";
});

// =============================================
// INICIAR
// =============================================

actualizarVidas();

requestAnimationFrame(actualizarJuego);
