
import * as THREE from
    'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
    import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/GLTFLoader.js';

// ======================================
// CEIBA 3D DE LA SELVA OLMECA
// ======================================

const cargadorCeiba = new GLTFLoader();

// Posiciones de las ceibas: X, Z y escala
const posicionesCeibas = [
    [0, 18, 10],
    [15, 25, 9],
    [-14, 30, 9],
    [20, -10, 8],
    [-20, -15, 8]
];

function cargarCeibas() {

    cargadorCeiba.load(
        '../img/modelos3d/textured.glb',

        function (resultado) {

            const modeloOriginal = resultado.scene;

            posicionesCeibas.forEach(([x, z, escala]) => {

                // Crear una copia del modelo
                const ceiba = modeloOriginal.clone(true);

                ceiba.position.set(x, 0, z);
                ceiba.scale.setScalar(escala);

                // Apoyar la base sobre el terreno
                const caja = new THREE.Box3().setFromObject(ceiba);
                ceiba.position.y -= caja.min.y;

                ceiba.traverse(function (objeto) {

                    if (objeto.isMesh) {
                        objeto.castShadow = true;
                        objeto.receiveShadow = true;
                    }

                });

                escena.add(ceiba);

            });

            console.log('¡Todas las ceibas fueron creadas!');

        },

        undefined,

        function (error) {
            console.error('Error al cargar las ceibas:', error);
        }
    );
}


// ======================================
// 1. CREAR LA ESCENA
// ======================================

const escena = new THREE.Scene();
escena.background = new THREE.Color(0x9bb8a5);
escena.fog = new THREE.Fog(0x9bb8a5, 35, 120);

// ======================================
// 2. RENDERIZADOR
// ======================================

const renderizador = new THREE.WebGLRenderer({
    antialias: true
});

renderizador.setSize(window.innerWidth, window.innerHeight);
renderizador.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderizador.shadowMap.enabled = true;
renderizador.shadowMap.type = THREE.PCFSoftShadowMap;
renderizador.outputColorSpace = THREE.SRGBColorSpace;

document.getElementById('juego').appendChild(renderizador.domElement);

// ======================================
// 3. CÁMARA
// ======================================

const camara = new THREE.PerspectiveCamera(
    70,
    window.innerWidth / window.innerHeight,
    0.1,
    300
);

camara.position.set(0, 5, 10);

// ======================================
// 4. ILUMINACIÓN
// ======================================

const luzAmbiental = new THREE.HemisphereLight(
    0xe5f5e8,
    0x66513b,
    2
);

escena.add(luzAmbiental);

const luzSol = new THREE.DirectionalLight(0xffe0a3, 2.5);
luzSol.position.set(20, 30, 15);
luzSol.castShadow = true;

escena.add(luzSol);

// ======================================
// 5. TERRENO
// ======================================

const terreno = new THREE.Mesh(
    new THREE.PlaneGeometry(500, 500),
    new THREE.MeshStandardMaterial({
        color: 0x718b5d,
        roughness: 1
    })
);

terreno.rotation.x = -Math.PI / 2;
terreno.position.y = -0.1;
terreno.receiveShadow = true;

escena.add(terreno);

// ======================================
// 6. PABLITO (PERSONAJE PROVISIONAL)
// ======================================

const personaje = new THREE.Group();

const cuerpo = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.45, 1, 6, 12),
    new THREE.MeshStandardMaterial({
        color: 0xd49a55
    })
);

cuerpo.position.y = 1.15;
cuerpo.castShadow = true;
personaje.add(cuerpo);

const cabeza = new THREE.Mesh(
    new THREE.SphereGeometry(0.35, 20, 20),
    new THREE.MeshStandardMaterial({
        color: 0xe9bd8c
    })
);

cabeza.position.y = 2;
cabeza.castShadow = true;
personaje.add(cabeza);

escena.add(personaje);

// ======================================
// 7. INTERFAZ DE RECOLECCIÓN
// ======================================

const estilos = document.createElement('style');

estilos.textContent = `
    #contadorPiezas {
    position: fixed;
    top: 22px;
    right: 30px;
    width: 300px;
    height: 155px;

    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    box-sizing: border-box;

    background-image: url("../img/interfaz/recolección.png");
    background-size: contain;
    background-position: center;
    background-repeat: no-repeat;
    background-position: center;
    background-repeat: no-repeat;
    background-color: transparent;

    border: none;
    outline: none;
    box-shadow: none;

    color: #fff0c5;
    font-family: Georgia, serif;
    font-size: 17px;
    font-weight: bold;
    text-shadow: 0 2px 3px #633519;

    z-index: 10;
    pointer-events: none;
}
`;

document.head.appendChild(estilos);

const contador = document.createElement('div');
contador.id = 'contadorPiezas';
contador.textContent = '0 / 10';
contador.style.position = 'fixed';
contador.style.display = 'flex';
contador.style.alignItems = 'center';
contador.style.justifyContent = 'center';
contador.style.textAlign = 'center';
contador.style.backgroundImage = 'url("../img/interfaz/recolección.png")';
contador.style.backgroundSize = '100% 100%';
contador.style.backgroundRepeat = 'no-repeat';
contador.style.backgroundPosition = 'center';
contador.style.width = '370px';
contador.style.height = '155px';
contador.style.boxSizing = 'border-box';
contador.style.padding = '0';
document.body.appendChild(contador);

const aviso = document.createElement('div');
aviso.id = 'avisoRecolectar';
aviso.textContent = 'Presiona E para recolectar';
document.body.appendChild(aviso);
// ======================================
// CRONÓMETRO DE LA MISIÓN
// ======================================

const cronometro = document.createElement('div');

cronometro.id = 'cronometro';
cronometro.textContent = '03:00';

document.body.appendChild(cronometro);

const estiloCronometro = document.createElement('style');

estiloCronometro.textContent = `
    #cronometro {
    position: fixed;
    top: 20px;
    left: 22px;

    width: 280px;
    height: 125px;

    display: none;
    align-items: center;
    justify-content: center;
    text-align: center;
    box-sizing: border-box;

    padding: 0;
    margin: 0;

    background-image: url("../img/interfaz/cronómetro.png");
    background-size: contain;
    background-position: center;
    background-repeat: no-repeat;

    background-color: transparent;
    border: none;
    box-shadow: none;

    color: #fff0c5;
    font-family: Georgia, serif;
    font-size: 22px;
    font-weight: bold;
    text-shadow: 0 2px 3px #633519;

    z-index: 10;
    pointer-events: none;
}
`;

document.head.appendChild(estiloCronometro);

// Estado de la misión

let misionIniciada = false;
let tiempoRestante = 180;
let misionTerminada = false;


// ======================================
// PANTALLAS DE VICTORIA Y DERROTA
// ======================================

const pantallaFinal = document.createElement('div');
pantallaFinal.id = 'pantallaFinal';

pantallaFinal.innerHTML = `
    <div class="panelFinal">
        <h1 id="tituloFinal"></h1>
        <p id="mensajeFinal"></p>
        <button id="botonReintentar">VOLVER A JUGAR</button>
    </div>
`;

document.body.appendChild(pantallaFinal);

const estilosFinal = document.createElement('style');

estilosFinal.textContent = `
    #pantallaFinal {
        position: fixed;
        inset: 0;
        display: none;
        justify-content: center;
        align-items: center;
        background: rgba(3, 15, 11, 0.88);
        z-index: 100;
        font-family: Georgia, serif;
    }

    .panelFinal {
        width: min(90%, 500px);
        padding: 40px 30px;
        text-align: center;
        color: #fff0bd;
        background: linear-gradient(145deg, #193b2c, #081b15);
        border: 2px solid #c69b43;
        border-radius: 18px;
        box-shadow: 0 0 35px rgba(198, 155, 67, 0.35);
    }

    .panelFinal h1 {
        margin-bottom: 20px;
        font-size: 32px;
    }

    .panelFinal p {
        margin-bottom: 28px;
        font-size: 17px;
        line-height: 1.6;
    }

    #botonReintentar {
        padding: 14px 28px;
        color: #fff0bd;
        background: #79532c;
        border: 2px solid #d5b64c;
        border-radius: 9px;
        font-size: 16px;
        font-weight: bold;
        cursor: pointer;
        transition: 0.3s;
    }

    #botonReintentar:hover {
        background: #a8793e;
        transform: scale(1.05);
    }
`;

document.head.appendChild(estilosFinal);

// Mostrar resultado de la misión
function mostrarFinal(ganada) {

    misionTerminada = true;
    aviso.style.display = 'none';

    const titulo = document.getElementById('tituloFinal');
    const mensaje = document.getElementById('mensajeFinal');

    if (ganada) {
        titulo.textContent = '¡MISIÓN COMPLETADA!';
        mensaje.textContent =
            'Has reunido los 10 fragmentos de piedra. ¡El legado olmeca está en tus manos!';
    } else {
        titulo.textContent = '¡TIEMPO AGOTADO!';
        mensaje.textContent =
            'No lograste reunir todos los fragmentos. ¡Inténtalo nuevamente!';
    }

    pantallaFinal.style.display = 'flex';
}

// Reiniciar la misión
function reiniciarMision() {

    piezasRecolectadas = 0;
    tiempoRestante = 180;

    piezas.forEach((pieza, indice) => {

        pieza.userData.recolectada = false;

        pieza.position.set(
            posicionesPiezas[indice][0],
            0.85,
            posicionesPiezas[indice][2]
        );

        escena.add(pieza);
    });

    personaje.position.set(0, 0, 0);

    contador.textContent = 'PIEZAS: 0 / 10';
    cronometro.textContent = '03:00';

    aviso.style.display = 'none';
    pantallaFinal.style.display = 'none';
misionTerminada = false;
misionIniciada = false;

pantallaFinal.style.display = 'none';
cronometro.style.display = 'none';

iniciarCuentaRegresiva();
}

document.getElementById('botonReintentar')
    .addEventListener('click', reiniciarMision);


// ======================================
// CUENTA REGRESIVA CINEMATOGRÁFICA
// ======================================

let cuentaRegresivaActiva = false;

const pantallaCuenta = document.createElement('div');
pantallaCuenta.id = 'pantallaCuenta';

pantallaCuenta.innerHTML = `
    <div id="fuegoParticulas"></div>
    <div id="textoCuenta">3</div>
    <div id="textoComienza">PREPÁRATE PARA LA AVENTURA</div>
`;

document.body.appendChild(pantallaCuenta);

const estiloCuenta = document.createElement('style');

estiloCuenta.textContent = `
    
#pantallaCuenta {
    position: fixed;
    inset: 0;
    display: none;
    flex-direction: column;
    justify-content: center;
    align-items: center;

    /* FONDO OLMECA */
    background-image:
        linear-gradient(
            rgba(4, 10, 7, 0.55),
            rgba(4, 10, 7, 0.72)
        ),
        url("../img/fondocontador.png");

    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;

    z-index: 90;
    font-family: Georgia, serif;
}

/* NÚMEROS EN LLAMAS */

/* NÚMERO DE LA CUENTA REGRESIVA */

#textoCuenta {
    position: relative;
    isolation: isolate;
    color: #fff2bd;
    font-size: clamp(120px, 25vw, 220px);
    font-weight: bold;
    z-index: 1;

    background: linear-gradient(
        to bottom,
        #fffbd1 5%,
        #ffed82 25%,
        #ff9d24 55%,
        #e83b08 85%
    );

    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;

    filter: drop-shadow(0 0 12px #ff7817);
}

/* LLAMAS EXTERIORES */

#textoCuenta::before {
    content: "";
    position: absolute;
    z-index: -1;

    width: 110%;
    height: 115%;
    left: 50%;
    bottom: -5%;

    transform: translateX(-50%);

    background: linear-gradient(
        to top,
        #e52b08,
        #ff6a00 45%,
        #ffc13d 75%,
        transparent
    );

    clip-path: polygon(
        0 100%, 8% 60%, 17% 82%,
        26% 25%, 35% 70%, 47% 0,
        58% 65%, 70% 18%, 80% 75%,
        91% 35%, 100% 100%
    );

    filter: blur(7px);
    animation: llamas 0.65s ease-in-out infinite alternate;
}

/* LLAMAS INTERIORES */

#textoCuenta::after {
    content: "";
    position: absolute;
    z-index: -1;

    width: 75%;
    height: 75%;
    left: 50%;
    bottom: 0;

    transform: translateX(-50%);

    background: linear-gradient(
        to top,
        #ff4b00,
        #ffb21c,
        transparent
    );

    clip-path: polygon(
        0 100%, 15% 45%, 30% 80%,
        45% 5%, 60% 75%, 78% 25%,
        100% 100%
    );

    filter: blur(5px);
    animation: llamas 0.4s ease-in-out infinite alternate-reverse;
}

/* MOVIMIENTO NATURAL DEL FUEGO */

@keyframes llamas {
    0% {
        transform: translateX(-50%) scaleY(0.85);
        opacity: 0.75;
    }

    100% {
        transform: translateX(-50%) scaleY(1.12);
        opacity: 1;
    }
}


/* MOVIMIENTO DEL FUEGO */

@keyframes fuego {

    0% {
        transform: scale(1) skewX(-2deg);
        filter: brightness(1.1);
    }

    50% {
        transform: scale(1.04) skewX(2deg);
        filter: brightness(1.4);
    }

    100% {
        transform: scale(0.98) skewX(-1deg);
        filter: brightness(1.2);
    }
}

/* TEXTO INFERIOR */

#textoComienza {
    margin-top: 25px;

    color: #ffe5a0;
    font-size: clamp(15px, 3vw, 25px);
    letter-spacing: 4px;
    text-align: center;

    text-shadow:
        0 0 8px #ff9d28,
        0 0 18px #e75b13;
}

/* APARICIÓN DE LOS NÚMEROS */

.animarNumero {
    animation: aparecerNumero 0.8s ease;
}

@keyframes aparecerNumero {

    0% {
        opacity: 0;
        transform: scale(2);
    }

    60% {
        opacity: 1;
        transform: scale(0.9);
    }

    100% {
        opacity: 1;
        transform: scale(1);
    }
        #fuegoParticulas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    z-index: 0;
    pointer-events: none;
}

#fuegoParticulas canvas {
    display: block;
}

#textoCuenta,
#textoComienza {
    position: relative;
    z-index: 1;
}
}
`;


document.head.appendChild(estiloCuenta);

// ======================================
// EFECTO DE BRASAS CON TSPARTICLES
// ======================================

let fuegoCuentaIniciado = false;

async function activarFuegoCuenta() {

    // Evita cargar el efecto varias veces
    if (fuegoCuentaIniciado) return;

    // Registrar las funciones básicas
    await window.loadBasic(window.tsParticles);

    // Crear las partículas
    await window.tsParticles.load({
        id: "fuegoParticulas",

        options: {
            fullScreen: {
                enable: false
            },

            background: {
                color: "transparent"
            },

            particles: {
                number: {
                    value: 75,
                    density: {
                        enable: true
                    }
                },

                color: {
                    value: [
                        "#ff3300",
                        "#ff6600",
                        "#ff9900",
                        "#ffcc33"
                    ]
                },

                shape: {
                    type: "circle"
                },

                opacity: {
                    value: 0.85,
                    random: true,
                    animation: {
                        enable: true,
                        speed: 1,
                        minimumValue: 0.1,
                        sync: false
                    }
                },

                size: {
                    value: 5,
                    random: true,
                    animation: {
                        enable: true,
                        speed: 4,
                        minimumValue: 0.5,
                        sync: false
                    }
                },

                move: {
                    enable: true,
                    direction: "top",
                    speed: 2,
                    random: true,
                    straight: false,
                    outModes: {
                        default: "out"
                    }
                }
            },

            detectRetina: true
        }
    });

    fuegoCuentaIniciado = true;
}
// Ejecutar cuenta regresiva
activarFuegoCuenta();
function iniciarCuentaRegresiva() {

    if (cuentaRegresivaActiva || misionTerminada) return;

    cuentaRegresivaActiva = true;

    pantallaCuenta.style.display = 'flex';

    let numero = 3;

    function mostrarNumero() {

        const texto = document.getElementById('textoCuenta');

        texto.textContent = numero;
        texto.classList.remove('animarNumero');

        void texto.offsetWidth;

        texto.classList.add('animarNumero');

        if (numero === 0) {

            document.getElementById('textoComienza').textContent =
                '¡COMIENZA LA AVENTURA!';

            setTimeout(() => {

                pantallaCuenta.style.display = 'none';

                cuentaRegresivaActiva = false;

                comenzarPartida();

            }, 800);

            return;
        }

        numero--;

        setTimeout(mostrarNumero, 1000);
    }

    mostrarNumero();
}


// Comenzar oficialmente la partida

function comenzarPartida() {

    tiempoRestante = 180;

    cronometro.textContent = '03:00';
    cronometro.style.display = 'flex';

    misionIniciada = true;
    misionTerminada = false;

    teclas['KeyW'] = false;
    teclas['KeyA'] = false;
    teclas['KeyS'] = false;
    teclas['KeyD'] = false;

    reloj.start();
}

// ======================================
// INICIAR MISIÓN
// ======================================
const botonComenzar = document.getElementById('comenzarMision');
const pantallaMision = document.getElementById('pantallaMision');

botonComenzar.addEventListener('click', () => {

    if (misionIniciada || cuentaRegresivaActiva) return;

    pantallaMision.style.display = 'none';

    iniciarCuentaRegresiva();

});

// ======================================
// 8. CREAR LAS DIEZ PIEZAS
// ======================================

const piezas = [];
const posicionesPiezas = [
    [-28, 0, -25],
    [ 22, 0, -34],
    [ 37, 0,  -8],
    [-39, 0,  12],
    [  8, 0,  39],
    [-15, 0,  27],
    [ 34, 0,  31],
    [-42, 0, -38],
    [  5, 0, -18],
    [ 43, 0,  18]
];
const materialPiedra = new THREE.MeshStandardMaterial({
    color: 0x8c826c,
    roughness: 0.85,
    emissive: 0x174d43,
    emissiveIntensity: 0.35
});

const materialBrillo = new THREE.MeshBasicMaterial({
    color: 0x54e8c3
});

posicionesPiezas.forEach((posicion, indice) => {

    const pieza = new THREE.Group();

    const fragmento = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.55, 0),
        materialPiedra
    );

    fragmento.scale.set(1, 1.25, 0.75);
    fragmento.rotation.set(
        Math.random() * 0.5,
        Math.random() * Math.PI,
        Math.random() * 0.5
    );

    pieza.add(fragmento);

    const aro = new THREE.Mesh(
        new THREE.TorusGeometry(0.72, 0.025, 6, 24),
        materialBrillo
    );

    aro.rotation.x = Math.PI / 2;
    pieza.add(aro);

    pieza.position.set(
        posicion[0],
        0.85,
        posicion[2]
    );

    pieza.userData.indice = indice;
    pieza.userData.recolectada = false;

    escena.add(pieza);
    piezas.push(pieza);
});
// ======================================
// ÁRBOLES DE LA SELVA OLMECA
// ======================================

function crearArbol(x, z, escala = 1) {

    const arbol = new THREE.Group();

    // Tronco
    const tronco = new THREE.Mesh(
        new THREE.CylinderGeometry(0.25, 0.4, 3, 8),
        new THREE.MeshStandardMaterial({
            color: 0x70452a,
            roughness: 1
        })
    );

    tronco.position.y = 1.5;
    tronco.castShadow = true;
    tronco.receiveShadow = true;
    arbol.add(tronco);

    // Copas del árbol
    const colores = [0x245c35, 0x347a3e, 0x477d38];

    for (let i = 0; i < 3; i++) {

        const copa = new THREE.Mesh(
            new THREE.SphereGeometry(1.2 - i * 0.12, 8, 7),
            new THREE.MeshStandardMaterial({
                color: colores[i],
                roughness: 1
            })
        );

        copa.position.set(
            (i - 1) * 0.55,
            3 + (i % 2) * 0.45,
            0
        );

        copa.scale.set(1.2, 1, 1.1);
        copa.castShadow = true;

        arbol.add(copa);
    }

    arbol.position.set(x, 0, z);
    arbol.scale.setScalar(escala);

    escena.add(arbol);
}
// ======================================
// DISTRIBUCIÓN DE ÁRBOLES VISIBLES
// ======================================

crearArbol(-7, 8, 2.5);
crearArbol(7, 8, 2.5);

crearArbol(-11, 17, 2.2);
crearArbol(11, 17, 2.2);

crearArbol(-17, 4, 2);
crearArbol(17, 4, 2);

crearArbol(-20, 25, 2.5);
crearArbol(20, 25, 2.5);

// CEIBAS DE LA SELVA OLMECA
cargarCeibas();

console.log("Árboles creados:", 8);
// ======================================
// 9. SISTEMA DE RECOLECCIÓN
// ======================================

let piezasRecolectadas = 0;
let piezaCercana = null;

function actualizarRecoleccion() {

    piezaCercana = null;

    let distanciaMenor = 2.5;

    piezas.forEach((pieza) => {

        if (pieza.userData.recolectada) return;

        const distancia = Math.hypot(
            personaje.position.x - pieza.position.x,
            personaje.position.z - pieza.position.z
        );

        if (distancia < distanciaMenor) {
            distanciaMenor = distancia;
            piezaCercana = pieza;
        }

    });

    aviso.style.display = piezaCercana ? 'block' : 'none';
}

function recolectarPieza() {
    if (!misionIniciada || misionTerminada) return;
    if (!piezaCercana) return;

    piezaCercana.userData.recolectada = true;

    escena.remove(piezaCercana);

    piezasRecolectadas++;

    contador.textContent =
        `PIEZAS: ${piezasRecolectadas} / 10`;

    piezaCercana = null;
    aviso.style.display = 'none';

if (piezasRecolectadas === 10) {

    contador.textContent = '¡10 / 10 PIEZAS COMPLETADAS!';

    mostrarFinal(true);

}
}

// ======================================
// 10. MOVIMIENTO DE PABLITO
// ======================================

const teclas = {};
window.addEventListener('keydown', (evento) => {
   console.log('Tecla detectada:', evento.code);
});

window.addEventListener('keyup', (evento) => {
    teclas[evento.code] = false;
});
let velocidad = 5;
const reloj = new THREE.Clock();

window.addEventListener('keydown', (evento) => {

    teclas[evento.code] = true;

    if (evento.code === 'KeyE' && !evento.repeat) {
        recolectarPieza();
    }

    if (evento.code === 'F5') {
        evento.preventDefault();
        primeraPersona = !primeraPersona;
    }

});

window.addEventListener('keyup', (evento) => {
    teclas[evento.code] = false;
});

function actualizarMovimiento(delta) {
    if (!misionIniciada || misionTerminada) return;
    const direccion = new THREE.Vector3();

// Movimiento con WASD y flechas

if (teclas['KeyW'] || teclas['ArrowUp'])
    direccion.z += 1;

if (teclas['KeyS'] || teclas['ArrowDown'])
    direccion.z -= 1;

if (teclas['KeyD'] || teclas['ArrowLeft'])
    direccion.x += 1;

if (teclas['KeyA'] || teclas['ArrowRight'])
    direccion.x -= 1;

    if (direccion.lengthSq() > 0) {

        direccion.normalize();

        personaje.position.x += direccion.x * velocidad * delta;
        personaje.position.z += direccion.z * velocidad * delta;

        personaje.rotation.y = Math.atan2(
            direccion.x,
            direccion.z
        );
    }

    actualizarRecoleccion();
}

// ======================================
// 11. CONFIGURACIÓN DE CÁMARA
// ======================================

let primeraPersona = false;

let anguloHorizontal = 0;
let anguloVertical = 0.25;

let distanciaCamara = 13;

const objetivoCamara = new THREE.Vector3();

function actualizarCamara() {

    const alturaOjos = 1.7;

    const objetivo = new THREE.Vector3(
        personaje.position.x,
        personaje.position.y + alturaOjos,
        personaje.position.z
    );

    objetivoCamara.lerp(objetivo, 0.12);

    if (primeraPersona) {

        camara.position.copy(objetivoCamara);

        camara.lookAt(
            objetivoCamara.x + Math.sin(anguloHorizontal),
            objetivoCamara.y,
            objetivoCamara.z + Math.cos(anguloHorizontal)
        );

    } else {

        const distanciaHorizontal =
            distanciaCamara * Math.cos(anguloVertical);

        const desplazamientoX =
            Math.sin(anguloHorizontal) * distanciaHorizontal;

        const desplazamientoZ =
            Math.cos(anguloHorizontal) * distanciaHorizontal;

        const posicionDeseada = new THREE.Vector3(
            objetivoCamara.x - desplazamientoX,
            objetivoCamara.y + distanciaCamara * Math.sin(anguloVertical),
            objetivoCamara.z - desplazamientoZ
        );

        camara.position.lerp(posicionDeseada, 0.12);
        camara.lookAt(objetivoCamara);
    }
}
// ======================================
// ACTUALIZAR CRONÓMETRO
// ======================================

function actualizarCronometro(delta) {

    if (!misionIniciada || misionTerminada) return;

    tiempoRestante -= delta;

    if (tiempoRestante <= 0) {

        tiempoRestante = 0;

        cronometro.textContent = '00:00';

        mostrarFinal(false);

        return;
    }

    const minutos = Math.floor(tiempoRestante / 60);
    const segundos = Math.floor(tiempoRestante % 60);

    cronometro.textContent =
        `${String(minutos).padStart(2, '0')}:${String(segundos).padStart(2, '0')}`;
}
// ======================================
// 12. ANIMACIÓN
// ======================================

function animar() {

    requestAnimationFrame(animar);

    // Obtener el tiempo transcurrido entre fotogramas
    const delta = reloj.getDelta();

    actualizarMovimiento(delta);
    actualizarCamara();
    actualizarCronometro(delta);

    piezas.forEach((pieza) => {

        if (pieza.userData.recolectada) return;

        pieza.rotation.y += delta * 0.5;

        pieza.position.y = 0.85 + Math.sin(
            performance.now() * 0.002 + pieza.userData.indice
        ) * 0.12;

    });

    renderizador.render(escena, camara);
}

animar();
// ======================================
// 13. ADAPTAR A LA VENTANA
// ======================================

window.addEventListener('resize', () => {

    camara.aspect = window.innerWidth / window.innerHeight;

    camara.updateProjectionMatrix();

    renderizador.setSize(
        window.innerWidth,
        window.innerHeight
    );

});
