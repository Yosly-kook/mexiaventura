
import * as THREE from
    'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

// ======================================
// 1. CREAR LA ESCENA
// ======================================

const escena = new THREE.Scene();

escena.background = new THREE.Color(0x9bb8a5);

escena.fog = new THREE.Fog(0x9bb8a5, 35, 120);


// ======================================
// 2. CONFIGURAR EL RENDERIZADOR
// ======================================

const renderizador = new THREE.WebGLRenderer({
    antialias: true
});

renderizador.setSize(
    window.innerWidth,
    window.innerHeight
);

renderizador.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
);

renderizador.shadowMap.enabled = true;
renderizador.shadowMap.type = THREE.PCFSoftShadowMap;

renderizador.outputColorSpace = THREE.SRGBColorSpace;

document.getElementById('juego').appendChild(renderizador.domElement);


// ======================================
// 3. CREAR LAS CÁMARAS
// ======================================

const camara = new THREE.PerspectiveCamera(
    70,
    window.innerWidth / window.innerHeight,
    0.1,
    300
);

// Posición inicial
camara.position.set(0, 5, 10);


// ======================================
// 4. CONFIGURAR LA ILUMINACIÓN
// ======================================

const luzAmbiental = new THREE.HemisphereLight(
    0xe5f5e8,
    0x66513b,
    2
);

escena.add(luzAmbiental);

const luzSol = new THREE.DirectionalLight(
    0xffe0a3,
    2.5
);

luzSol.position.set(20, 30, 15);

luzSol.castShadow = true;

escena.add(luzSol);


// ======================================
// 5. CREAR UN TERRENO PROVISIONAL
// ======================================

const geometriaTerreno = new THREE.PlaneGeometry(
    200,
    200
);

const materialTerreno = new THREE.MeshStandardMaterial({
    color: 0x718b5d,
    roughness: 1
});

const terreno = new THREE.Mesh(
    geometriaTerreno,
    materialTerreno
);

terreno.rotation.x = -Math.PI / 2;
terreno.position.y = -0.1;

terreno.receiveShadow = true;

escena.add(terreno);


// ======================================
// 6. PERSONAJE PROVISIONAL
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
// 7. CONFIGURACIÓN DE CÁMARA
// ======================================

let primeraPersona = false;

let anguloHorizontal = 0;
let anguloVertical = 0.25;

let distanciaCamara = 13;

const objetivoCamara = new THREE.Vector3();


// ======================================
// 8. ACTUALIZAR LA CÁMARA
// ======================================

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

    }

    camara.lookAt(objetivoCamara);
}


// ======================================
// 9. CAMBIAR PERSPECTIVA CON F5
// ======================================

window.addEventListener('keydown', (evento) => {

    if (evento.code === 'F5') {

        evento.preventDefault();

        primeraPersona = !primeraPersona;
    }

});


// ======================================
// 10. ANIMACIÓN
// ======================================

function animar() {

    requestAnimationFrame(animar);

    actualizarCamara();

    renderizador.render(escena, camara);

}

animar();


// ======================================
// 11. ADAPTAR A LA VENTANA
// ======================================

window.addEventListener('resize', () => {

    camara.aspect =
        window.innerWidth / window.innerHeight;

    camara.updateProjectionMatrix();

    renderizador.setSize(
        window.innerWidth,
        window.innerHeight
    );

});
