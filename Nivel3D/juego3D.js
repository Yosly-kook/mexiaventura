
import * as THREE from
    'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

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
    new THREE.PlaneGeometry(200, 200),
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
        right: 24px;
        padding: 12px 20px;
        color: #f8e4a0;
        background: rgba(5, 20, 15, 0.85);
        border: 1px solid #b9a34e;
        border-radius: 10px;
        font-family: Georgia, serif;
        font-size: 17px;
        letter-spacing: 1px;
        box-shadow: 0 0 14px rgba(191, 167, 65, 0.35);
        z-index: 10;
        pointer-events: none;
    }

    #avisoRecolectar {
        position: fixed;
        bottom: 12%;
        left: 50%;
        transform: translateX(-50%);
        padding: 12px 24px;
        color: #fff1bd;
        background: rgba(5, 20, 15, 0.9);
        border: 1px solid #d5b64c;
        border-radius: 8px;
        font-family: Georgia, serif;
        font-size: 15px;
        box-shadow: 0 0 16px rgba(212, 177, 65, 0.45);
        display: none;
        z-index: 10;
        pointer-events: none;
    }
`;

document.head.appendChild(estilos);

const contador = document.createElement('div');
contador.id = 'contadorPiezas';
contador.textContent = 'PIEZAS: 0 / 10';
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
        top: 22px;
        left: 24px;
        padding: 15px 35px;

        color: #fff0bd;
        background: rgba(5, 20, 15, 0.9);

        border: 2px solid #c69b43;
        border-radius: 12px;

        font-family: Georgia, serif;
        font-size: 25px;
        font-weight: bold;

        z-index: 10;
        display: none;
    }
`;

document.head.appendChild(estiloCronometro);

// Estado de la misión

let misionIniciada = false;
let tiempoRestante = 180;
let misionTerminada = false;
// ======================================
// INICIAR MISIÓN
// ======================================

const botonComenzar = document.getElementById('comenzarMision');
const pantallaMision = document.getElementById('pantallaMision');

botonComenzar.addEventListener('click', () => {

    if (misionIniciada) return;

    pantallaMision.style.display = 'none';

    cronometro.style.display = 'block';

    misionIniciada = true;

    tiempoRestante = 180;

    reloj.start();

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

        aviso.textContent = '¡Has reunido todos los fragmentos!';

        aviso.style.display = 'block';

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
let velocidad = 7;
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
        misionTerminada = true;

        aviso.textContent = '¡Se terminó el tiempo!';
        aviso.style.display = 'block';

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

    const delta = Math.min(reloj.getDelta(), 0.05);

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
