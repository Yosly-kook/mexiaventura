
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js';

// ========================================
// VARIABLES GLOBALES DE LAS PISTAS
// ========================================

let estrellaPista = null;
let estrellaCasa = null;

let pista2Descubierta = false;
let pista5Descubierta = false;

// ========================================
// GRAN TENOCHTITLAN
// ========================================

let granTenochtitlan = null;

console.log("¡Three.js está funcionando en MEXI AVENTURA!");

const contenedor = document.getElementById("escena3D");

if (contenedor) {

    // 1. CREAR ESCENA
    const escena = new THREE.Scene();
    escena.background = new THREE.Color(0x87ceeb);

    // 2. CREAR CÁMARA
    const camara = new THREE.PerspectiveCamera(
        65,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );

    camara.position.set(0, 5, 10);
    camara.lookAt(0, 0, 0);

    // 3. CREAR RENDERIZADOR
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

    contenedor.appendChild(renderizador.domElement);

    // 4. ILUMINACIÓN
    const luz = new THREE.DirectionalLight(0xffffff, 2);
    luz.position.set(5, 10, 5);
    escena.add(luz);

    const luzAmbiente = new THREE.AmbientLight(0xffffff, 1);
    escena.add(luzAmbiente);

    // 5. CREAR TERRENO DE 500 X 500
    const geometriaTerreno = new THREE.PlaneGeometry(500, 500);

    const materialTerreno = new THREE.MeshStandardMaterial({
        color: 0x397d32
    });

    const terreno = new THREE.Mesh(
        geometriaTerreno,
        materialTerreno
    );

    terreno.rotation.x = -Math.PI / 2;
    escena.add(terreno);


    // ========================================
    // CAMINO DE TIERRA
    // ========================================

    const geometriaCamino = new THREE.PlaneGeometry(5, 500);

    const materialCamino = new THREE.MeshStandardMaterial({
        color: 0x9b754b,
        roughness: 1
    });

    const camino = new THREE.Mesh(
        geometriaCamino,
        materialCamino
    );

    camino.rotation.x = -Math.PI / 2;
    camino.position.set(0, 0.03, 0);

    escena.add(camino);


    // ========================================
    // LAGO DE TEXCOCO - PISTA 2
    // ========================================

    const lago = new THREE.Group();
    const relojLago = new THREE.Clock();

    // AGUA
    const geometriaAgua = new THREE.CircleGeometry(65, 80);

    const materialAgua = new THREE.MeshStandardMaterial({
        color: 0x168fa8,
        roughness: 0.25,
        metalness: 0.15,
        transparent: true,
        opacity: 0.88
    });

    const agua = new THREE.Mesh(
        geometriaAgua,
        materialAgua
    );

    agua.rotation.x = -Math.PI / 2;
    agua.position.y = 0.08;

    lago.add(agua);

    // ORILLA DE ARENA
    const geometriaOrilla = new THREE.RingGeometry(65, 72, 80);

    const materialOrilla = new THREE.MeshStandardMaterial({
        color: 0xc2a16a,
        roughness: 1
    });

    const orilla = new THREE.Mesh(
        geometriaOrilla,
        materialOrilla
    );

    orilla.rotation.x = -Math.PI / 2;
    orilla.position.y = 0.06;

    lago.add(orilla);

    // LAGO EN LA PARTE SUPERIOR DERECHA
    lago.position.set(100, 0, -130);

    escena.add(lago);


// ========================================
// 🏛️ GRAN TENOCHTITLAN - PLATAFORMA
// ========================================

// Crear grupo principal de la ciudad
granTenochtitlan = new THREE.Group();

// Material de piedra para la plataforma
const materialPlataformaCiudad = new THREE.MeshStandardMaterial({
    color: 0xb69a70,
    roughness: 1
});

// Base de la ciudad
const plataformaCiudad = new THREE.Mesh(
    new THREE.BoxGeometry(100, 1, 100),
    materialPlataformaCiudad
);

// Elevar ligeramente la superficie
plataformaCiudad.position.set(0, -0.48, 0);

granTenochtitlan.add(plataformaCiudad);

// Ubicar la ciudad frente al lago
granTenochtitlan.position.set(100, 0, -270);

// Incorporar la ciudad a la escena
escena.add(granTenochtitlan);
// ========================================
// 🏛️ ENTRADA PRINCIPAL DE TENOCHTITLAN
// ========================================

const materialEntrada = new THREE.MeshStandardMaterial({
    color: 0x9b7955,
    roughness: 1
});

// Dos columnas de la entrada
const columnaIzquierda = new THREE.Mesh(
    new THREE.BoxGeometry(3, 9, 3),
    materialEntrada
);

columnaIzquierda.position.set(-12, 4.5, 48);
granTenochtitlan.add(columnaIzquierda);

const columnaDerecha = new THREE.Mesh(
    new THREE.BoxGeometry(3, 9, 3),
    materialEntrada
);

columnaDerecha.position.set(12, 4.5, 48);
granTenochtitlan.add(columnaDerecha);

// Arco superior
const arcoEntrada = new THREE.Mesh(
    new THREE.BoxGeometry(27, 3, 4),
    materialEntrada
);

arcoEntrada.position.set(0, 10, 48);
granTenochtitlan.add(arcoEntrada);

// Camino de entrada
const caminoEntrada = new THREE.Mesh(
    new THREE.BoxGeometry(24, 0.15, 22),
    new THREE.MeshStandardMaterial({
        color: 0xc5a77b,
        roughness: 1
    })
);

// ========================================
// 🏛️ TEMPLO MAYOR DE TENOCHTITLAN
// ========================================

const materialTemplo = new THREE.MeshStandardMaterial({
    color: 0xb99a70,
    roughness: 1
});

const materialEscalinata = new THREE.MeshStandardMaterial({
    color: 0x806348,
    roughness: 1
});

// Primer nivel
const nivel1 = new THREE.Mesh(
    new THREE.BoxGeometry(34, 5, 30),
    materialTemplo
);
nivel1.position.set(0, 2.6, 0);
granTenochtitlan.add(nivel1);

// Segundo nivel
const nivel2 = new THREE.Mesh(
    new THREE.BoxGeometry(27, 5, 24),
    materialTemplo
);
nivel2.position.set(0, 7.6, 0);
granTenochtitlan.add(nivel2);

// Tercer nivel
const nivel3 = new THREE.Mesh(
    new THREE.BoxGeometry(20, 4, 18),
    materialTemplo
);
nivel3.position.set(0, 12.1, 0);
granTenochtitlan.add(nivel3);

// Santuario superior
const santuario = new THREE.Mesh(
    new THREE.BoxGeometry(12, 7, 10),
    new THREE.MeshStandardMaterial({
        color: 0x9c6845,
        roughness: 1
    })
);
santuario.position.set(0, 17.6, 0);
granTenochtitlan.add(santuario);

// Escalinata frontal
const escalinata = new THREE.Mesh(
    new THREE.BoxGeometry(9, 8, 12),
    materialEscalinata
);
escalinata.position.set(0, 4, 21);
granTenochtitlan.add(escalinata);

console.log("Templo Mayor construido");

caminoEntrada.position.set(0, 0.1, 35);
granTenochtitlan.add(caminoEntrada);

console.log("Entrada de Gran Tenochtitlan creada");

console.log("🏛️ Plataforma de Gran Tenochtitlan creada");

// ========================================
// 🏛️ TEMPLOS SECUNDARIOS
// ========================================

function crearTemploSecundario(x, z, escala = 1) {

    const templo = new THREE.Group();

    const materialBase = new THREE.MeshStandardMaterial({
        color: 0xa88a65,
        roughness: 1
    });

    const materialSuperior = new THREE.MeshStandardMaterial({
        color: 0x966b49,
        roughness: 1
    });

    // Base del templo
    const base = new THREE.Mesh(
        new THREE.BoxGeometry(16 * escala, 3 * escala, 14 * escala),
        materialBase
    );
    base.position.y = 1.5 * escala;
    templo.add(base);

    // Cuerpo superior
    const cuerpo = new THREE.Mesh(
        new THREE.BoxGeometry(11 * escala, 5 * escala, 10 * escala),
        materialBase
    );
    cuerpo.position.y = 5.5 * escala;
    templo.add(cuerpo);

    // Santuario
    const santuario = new THREE.Mesh(
        new THREE.BoxGeometry(8 * escala, 5 * escala, 7 * escala),
        materialSuperior
    );
    santuario.position.y = 10.5 * escala;
    templo.add(santuario);

    templo.position.set(x, 0, z);
    granTenochtitlan.add(templo);
}

// Colocar los dos templos alrededor del Templo Mayor
crearTemploSecundario(-32, -12, 0.85);
crearTemploSecundario(32, -12, 0.85);

console.log("Templos secundarios construidos");

// ========================================
// 🏠 VIVIENDAS DE GRAN TENOCHTITLAN
// ========================================

function crearViviendaCiudad(x, z, escala = 1) {

    const vivienda = new THREE.Group();

    const materialPared = new THREE.MeshStandardMaterial({
        color: 0xc49a6c,
        roughness: 1
    });

    const materialTecho = new THREE.MeshStandardMaterial({
        color: 0x806044,
        roughness: 1
    });

    const materialPuerta = new THREE.MeshStandardMaterial({
        color: 0x503b2b,
        roughness: 1
    });

    // Paredes
    const paredes = new THREE.Mesh(
        new THREE.BoxGeometry(12 * escala, 7 * escala, 10 * escala),
        materialPared
    );

    paredes.position.y = 3.5 * escala;
    vivienda.add(paredes);

    // Techo plano
    const techo = new THREE.Mesh(
        new THREE.BoxGeometry(13 * escala, 0.8 * escala, 11 * escala),
        materialTecho
    );

    techo.position.y = 7.4 * escala;
    vivienda.add(techo);

    // Puerta frontal
    const puerta = new THREE.Mesh(
        new THREE.BoxGeometry(2.5 * escala, 4 * escala, 0.3 * escala),
        materialPuerta
    );

    puerta.position.set(0, 2 * escala, 5.1 * escala);
    vivienda.add(puerta);

    vivienda.position.set(x, 0, z);
    granTenochtitlan.add(vivienda);
}

// Distribución de viviendas alrededor del centro ceremonial
crearViviendaCiudad(-38, 30, 1);
crearViviendaCiudad(-58, 30, 0.9);
crearViviendaCiudad(38, 30, 1);
crearViviendaCiudad(58, 30, 0.9);

crearViviendaCiudad(-55, -35, 0.9);
crearViviendaCiudad(55, -35, 0.9);

crearViviendaCiudad(-35, 55, 0.85);
crearViviendaCiudad(35, 55, 0.85);

console.log("Viviendas de Gran Tenochtitlan construidas");

// ========================================
// 🌊 CANALES DE GRAN TENOCHTITLAN
// ========================================

const materialAguaCiudad = new THREE.MeshStandardMaterial({
    color: 0x287f9b,
    roughness: 0.25,
    metalness: 0.1
});

// Canal horizontal
const canalHorizontal = new THREE.Mesh(
    new THREE.BoxGeometry(100, 0.12, 5),
    materialAguaCiudad
);

canalHorizontal.position.set(0, 0.08, -45);
granTenochtitlan.add(canalHorizontal);

// Canal vertical
const canalVertical = new THREE.Mesh(
    new THREE.BoxGeometry(5, 0.12, 100),
    materialAguaCiudad
);

canalVertical.position.set(-45, 0.09, 0);
granTenochtitlan.add(canalVertical);

console.log("Canales de Gran Tenochtitlan construidos");

// ========================================
// 🌳 ÁREAS VERDES Y ÁRBOLES
// ========================================

const materialTierraVerde = new THREE.MeshStandardMaterial({
    color: 0x527d3b,
    roughness: 1
});

const materialTroncoCiudad = new THREE.MeshStandardMaterial({
    color: 0x70452b,
    roughness: 1
});

const materialHojasCiudad = new THREE.MeshStandardMaterial({
    color: 0x286b36,
    roughness: 1
});

// Crear jardines
function crearJardinCiudad(x, z) {
    const jardin = new THREE.Mesh(
        new THREE.BoxGeometry(12, 0.18, 10),
        materialTierraVerde
    );

    jardin.position.set(x, 0.12, z);
    granTenochtitlan.add(jardin);
}

// Crear árboles
function crearArbolCiudad(x, z, escala = 1) {
    const arbol = new THREE.Group();

    const tronco = new THREE.Mesh(
        new THREE.CylinderGeometry(
            0.6 * escala,
            0.9 * escala,
            5 * escala,
            8
        ),
        materialTroncoCiudad
    );

    tronco.position.y = 2.5 * escala;
    arbol.add(tronco);

    const copa = new THREE.Mesh(
        new THREE.SphereGeometry(3.5 * escala, 8, 8),
        materialHojasCiudad
    );

    copa.position.y = 6 * escala;
    arbol.add(copa);

    arbol.position.set(x, 0.2, z);
    granTenochtitlan.add(arbol);
}

// Jardines
crearJardinCiudad(-43, 5);
crearJardinCiudad(43, 5);
crearJardinCiudad(-45, 45);
crearJardinCiudad(45, 45);

// Árboles decorativos
crearArbolCiudad(-43, 5, 0.8);
crearArbolCiudad(43, 5, 0.8);
crearArbolCiudad(-45, 45, 0.8);
crearArbolCiudad(45, 45, 0.8);

console.log("Áreas verdes de Gran Tenochtitlan construidas");

// ========================================
// 🌉 PUENTES DE GRAN TENOCHTITLAN
// ========================================

const materialPuente = new THREE.MeshStandardMaterial({
    color: 0x98734f,
    roughness: 1
});

function crearPuenteCiudad(x, z, ancho, largo, rotacion = 0) {

    const puente = new THREE.Mesh(
        new THREE.BoxGeometry(ancho, 0.5, largo),
        materialPuente
    );

    puente.position.set(x, 0.35, z);
    puente.rotation.y = rotacion;

    granTenochtitlan.add(puente);
}

// Puentes sobre el canal horizontal
crearPuenteCiudad(-25, -45, 9, 8);
crearPuenteCiudad(25, -45, 9, 8);

// Puentes sobre el canal vertical
crearPuenteCiudad(-45, -25, 9, 8, Math.PI / 2);
crearPuenteCiudad(-45, 25, 9, 8, Math.PI / 2);

console.log("Puentes de Gran Tenochtitlan construidos");


    // ========================================
    // ROCA NATURAL ANTIGUA - PISTA 3
    // ========================================

    const rocaPista3 = new THREE.Group();

    const materialRoca3 = new THREE.MeshStandardMaterial({
        color: 0x716b60,
        roughness: 1,
        flatShading: true
    });

    const geometriaRoca3 = new THREE.IcosahedronGeometry(3.2, 2);
    const verticesRoca3 = geometriaRoca3.attributes.position;

    for (let i = 0; i < verticesRoca3.count; i++) {
        const x = verticesRoca3.getX(i);
        const y = verticesRoca3.getY(i);
        const z = verticesRoca3.getZ(i);

        const deformacion =
            1 +
            0.10 * Math.sin(x * 1.7 + y * 0.8) *
            Math.cos(z * 1.4) +
            0.06 * Math.sin(z * 2.1 + x * 0.7);

        verticesRoca3.setXYZ(
            i,
            x * deformacion,
            y * deformacion,
            z * deformacion
        );
    }

    geometriaRoca3.computeVertexNormals();
    geometriaRoca3.computeBoundingBox();

    geometriaRoca3.translate(
        0,
        -geometriaRoca3.boundingBox.min.y,
        0
    );

    const rocaPrincipal3 = new THREE.Mesh(
        geometriaRoca3,
        materialRoca3
    );

    rocaPrincipal3.scale.set(1.15, 0.85, 1.1);
    rocaPrincipal3.position.y = 0.04;

    rocaPista3.add(rocaPrincipal3);

    // ROCA EN EL LADO DERECHO
    rocaPista3.position.set(180, 0, 100);

    escena.add(rocaPista3);


    // ========================================
    // PIRÁMIDE MEXICA 3D
    // ========================================

    const piramide = new THREE.Group();

    const piedra = new THREE.MeshStandardMaterial({
        color: 0x8B6545,
        roughness: 1
    });

    const piedraOscura = new THREE.MeshStandardMaterial({
        color: 0x5C3D2E,
        roughness: 1
    });

    const temploMaterial = new THREE.MeshStandardMaterial({
        color: 0x70452F,
        roughness: 1
    });

    // FUNCIÓN PARA CREAR NIVELES
    function crearNivel(ancho, profundidad, altura, y) {

        const geometria = new THREE.BoxGeometry(
            ancho,
            altura,
            profundidad
        );

        const nivel = new THREE.Mesh(geometria, piedra);

        nivel.position.y = y;
        piramide.add(nivel);
    }

    // CREAR LOS CUATRO NIVELES
    crearNivel(28, 28, 3, 1.5);
    crearNivel(22, 22, 3, 4.5);
    crearNivel(16, 16, 3, 7.5);
    crearNivel(10, 10, 2.5, 10.25);

    // TEMPLO SUPERIOR
    const templo = new THREE.Mesh(
        new THREE.BoxGeometry(8, 4, 7),
        temploMaterial
    );

    templo.position.y = 13.5;
    piramide.add(templo);

    // TECHO DEL TEMPLO
    const techo = new THREE.Mesh(
        new THREE.ConeGeometry(6, 3, 4),
        piedraOscura
    );

    techo.position.set(0, 17, 0);
    techo.rotation.y = Math.PI / 4;
    piramide.add(techo);

    // ESCALINATA
    for (let i = 0; i < 10; i++) {

        const escalon = new THREE.Mesh(
            new THREE.BoxGeometry(2, 0.5, 5),
            piedraOscura
        );

        escalon.position.set(
            16 + i * 1.1,
            2.95 - i * 0.3,
            0
        );

        piramide.add(escalon);
    }

    // PIRÁMIDE EN LA PARTE IZQUIERDA INFERIOR
    piramide.position.set(-150, 0, 100);

    escena.add(piramide);


    // ========================================
    // VEGETACIÓN DEL ESCENARIO
    // ========================================

    const materialTronco = new THREE.MeshStandardMaterial({
        color: 0x654321
    });

    const materialHojas = new THREE.MeshStandardMaterial({
        color: 0x286b32
    });

    const materialArbusto = new THREE.MeshStandardMaterial({
        color: 0x438b38
    });


    // ========================================
    // FUNCIÓN PARA CREAR ÁRBOLES
    // ========================================

    function crearArbol(x, z, tamaño = 1) {

        const arbol = new THREE.Group();

        const tronco = new THREE.Mesh(
            new THREE.CylinderGeometry(
                0.18 * tamaño,
                0.25 * tamaño,
                2 * tamaño,
                8
            ),
            materialTronco
        );

        tronco.position.y = tamaño;
        arbol.add(tronco);

        const copa = new THREE.Mesh(
            new THREE.SphereGeometry(1 * tamaño, 10, 8),
            materialHojas
        );

        copa.position.y = 2.3 * tamaño;
        arbol.add(copa);

        arbol.position.set(x, 0, z);
        escena.add(arbol);
    }


// ========================================
// FUNCIÓN PARA CREAR ARBUSTOS
// ========================================

function crearArbusto(x, z, tamaño = 1) {

    const arbusto = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.5 * tamaño, 1),
        materialArbusto
    );

    arbusto.position.set(x, 0.35 * tamaño, z);
    arbusto.scale.y = 0.8;

    escena.add(arbusto);
}


// ========================================
// ÁRBOLES INICIALES
// DISTRIBUIDOS EN EL TERRENO 500 X 500
// ========================================

// Zona izquierda
crearArbol(-220, -180, 1.5);
crearArbol(-190, -130, 1.3);
crearArbol(-220, -70, 1.7);
crearArbol(-190, -20, 1.5);
crearArbol(-220, 50, 1.2);
crearArbol(-190, 180, 1.6);

// Zona superior
crearArbol(-130, -210, 1.4);
crearArbol(-70, -220, 1.5);
crearArbol(0, -220, 1.5);
crearArbol(60, -210, 1.3);
crearArbol(190, -210, 1.6);

// Zona derecha
crearArbol(220, -150, 1.5);
crearArbol(210, -70, 1.3);
crearArbol(220, 20, 1.7);
crearArbol(220, 180, 1.5);

// Zona inferior
crearArbol(-210, 220, 1.5);
crearArbol(-140, 210, 1.3);
crearArbol(-70, 220, 1.7);
crearArbol(40, 220, 1.5);
crearArbol(150, 210, 1.2);


// ========================================
// ARBUSTOS INICIALES
// ========================================

// Zona izquierda
crearArbusto(-205, -100, 1.2);
crearArbusto(-180, 30, 1);
crearArbusto(-205, 120, 1.3);

// Zona superior
crearArbusto(-110, -195, 1.2);
crearArbusto(-20, -200, 1);
crearArbusto(100, -190, 1.3);

// Zona derecha
crearArbusto(195, -110, 1.2);
crearArbusto(190, 80, 1);
crearArbusto(200, 140, 1.3);

// Zona inferior
crearArbusto(-150, 195, 1.2);
crearArbusto(-50, 195, 1);
crearArbusto(80, 195, 1.3);
crearArbusto(170, 190, 1);


// ========================================
// ÁRBOLES ALEATORIOS EN EL TERRENO 500 X 500
// ========================================

const posicionesArboles = [];
let intentos = 0;

while (posicionesArboles.length < 90 && intentos < 10000) {

    intentos++;

    // Mantener los árboles dentro del terreno
    const x = THREE.MathUtils.randFloat(-235, 235);
    const z = THREE.MathUtils.randFloat(-235, 235);

    // Mantener despejado el camino central
    if (Math.abs(x) < 9) {
        continue;
    }

    // Evitar la zona de la pirámide
    if (Math.hypot(x + 150, z - 100) < 30) {
        continue;
    }

    // Evitar la zona del lago
    if (Math.hypot(x - 100, z + 130) < 85) {
        continue;
    }

// Reservar espacio para la Gran Tenochtitlan
if (Math.hypot(x - 80, z - 150) < 65) {
    continue;
}

    // Evitar la zona de la roca
    if (Math.hypot(x - 180, z - 100) < 15) {
        continue;
    }

    // Evitar que los árboles se encimen
    const ocupado = posicionesArboles.some(arbol => {
        const distancia = Math.hypot(
            arbol.x - x,
            arbol.z - z
        );

        return distancia < 18;
    });

    if (ocupado) {
        continue;
    }

    posicionesArboles.push({ x, z });

    // Diferentes tamaños
    const tamaño = THREE.MathUtils.randFloat(1.5, 3);

    crearArbol(x, z, tamaño);
}

console.log("Árboles aleatorios creados:", posicionesArboles.length);


// ========================================
// 🏡 CASA PREHISPÁNICA - MEXI AVENTURA
// ========================================

const casa = new THREE.Group();

// Materiales
const adobe = new THREE.MeshStandardMaterial({
    color: 0xd6b58b,
    roughness: 1
});

const adobeOscuro = new THREE.MeshStandardMaterial({
    color: 0x98704d,
    roughness: 1
});

const piedraCasa = new THREE.MeshStandardMaterial({
    color: 0x88735b,
    roughness: 1
});

const maderaCasa = new THREE.MeshStandardMaterial({
    color: 0x66391f,
    roughness: 1
});

const turquesaCasa = new THREE.MeshStandardMaterial({
    color: 0x168b89,
    roughness: 0.8
});

const rojoCasa = new THREE.MeshStandardMaterial({
    color: 0x9f3427,
    roughness: 1
});

const oroCasa = new THREE.MeshStandardMaterial({
    color: 0xe6ad35,
    metalness: 0.25
});

const palmaCasa = new THREE.MeshStandardMaterial({
    color: 0xc58a36,
    roughness: 1
});

const floresCasa = new THREE.MeshStandardMaterial({
    color: 0xe94c91
});

const hojasCasa = new THREE.MeshStandardMaterial({
    color: 0x31843b
});

// Función para agregar objetos
function piezaCasa(geometria, material, x, y, z) {
    const objeto = new THREE.Mesh(geometria, material);
    objeto.position.set(x, y, z);
    casa.add(objeto);
    return objeto;
}

// ========================================
// PISO INTERIOR
// ========================================

piezaCasa(
    new THREE.BoxGeometry(18, 0.5, 16),
    piedraCasa,
    0,-0.23, 0
);

// ========================================
// PAREDES DE ADOBE
// ========================================

// Pared trasera
piezaCasa(
    new THREE.BoxGeometry(18, 5.5, 0.6),
    adobe,
    0, 3, -8
);

// Pared izquierda
piezaCasa(
    new THREE.BoxGeometry(0.6, 5.5, 16),
    adobe,
    -9, 3, 0
);

// Pared derecha
piezaCasa(
    new THREE.BoxGeometry(0.6, 5.5, 16),
    adobe,
    9, 3, 0
);

// Pared frontal izquierda
piezaCasa(
    new THREE.BoxGeometry(6.3, 5.5, 0.6),
    adobe,
    -5.85, 3, 8
);

// Pared frontal derecha
piezaCasa(
    new THREE.BoxGeometry(6.3, 5.5, 0.6),
    adobe,
    5.85, 3, 8
);

// ========================================
// DETALLES TURQUESA EN LAS PAREDES
// ========================================

piezaCasa(
    new THREE.BoxGeometry(18.2, 0.45, 0.8),
    turquesaCasa,
    0, 0.8, 0
);

piezaCasa(
    new THREE.BoxGeometry(0.8, 0.45, 16),
    turquesaCasa,
    -9, 0.8, 0
);

piezaCasa(
    new THREE.BoxGeometry(0.8, 0.45, 16),
    turquesaCasa,
    9, 0.8, 0
);

// Franja decorativa frontal
piezaCasa(
    new THREE.BoxGeometry(18, 0.45, 0.8),
    rojoCasa,
    0, 5.1, 8
);

// ========================================
// COLUMNAS DE LA ENTRADA
// ========================================

for (const x of [-3.1, 3.1]) {

    piezaCasa(
        new THREE.BoxGeometry(0.8, 6.2, 0.8),
        piedraCasa,
        x, 3.1, 8.4
    );

    piezaCasa(
        new THREE.BoxGeometry(1.1, 0.4, 1.1),
        turquesaCasa,
        x, 0.5, 8.4
    );

    piezaCasa(
        new THREE.BoxGeometry(1.1, 0.4, 1.1),
        rojoCasa,
        x, 5.8, 8.4
    );
}

// ========================================
// TECHO DE PALMA
// ========================================

// Lado izquierdo
const techoIzquierdo = piezaCasa(
    new THREE.BoxGeometry(12, 0.9, 19),
    palmaCasa,
    -5.5, 7.5, 0
);

techoIzquierdo.rotation.z = 0.35;

// Lado derecho
const techoDerecho = piezaCasa(
    new THREE.BoxGeometry(12, 0.9, 19),
    palmaCasa,
    5.5, 7.5, 0
);

techoDerecho.rotation.z = -0.35;

// Viga superior
piezaCasa(
    new THREE.BoxGeometry(1.1, 1, 19),
    maderaCasa,
    0, 9.6, 0
);

// Bordes de madera
for (const x of [-11, 11]) {
    piezaCasa(
        new THREE.BoxGeometry(0.5, 0.5, 19),
        maderaCasa,
        x, 5.5, 0
    );
}

// ========================================
// SÍMBOLO DEL SOL SOBRE LA ENTRADA
// ========================================

const solCasa = piezaCasa(
    new THREE.CircleGeometry(1.15, 32),
    oroCasa,
    0, 6.1, 8.35
);

solCasa.rotation.z = 0;
solCasa.rotation.y = 0;

// Aro decorativo
const aroSol = piezaCasa(
    new THREE.TorusGeometry(1.35, 0.12, 12, 40),
    oroCasa,
    0, 6.1, 8.45
);

// ========================================
// VENTANAS DECORADAS
// ========================================

for (const x of [-6.2, 6.2]) {

    // Marco de madera
    piezaCasa(
        new THREE.BoxGeometry(2.3, 2.2, 0.3),
        maderaCasa,
        x, 3.1, 8.35
    );

    // Cristal oscuro
    piezaCasa(
        new THREE.BoxGeometry(1.8, 1.7, 0.12),
        turquesaCasa,
        x, 3.1, 8.55
    );

    // División central
    piezaCasa(
        new THREE.BoxGeometry(0.12, 1.8, 0.2),
        oroCasa,
        x, 3.1, 8.65
    );

    piezaCasa(
        new THREE.BoxGeometry(2, 0.12, 0.2),
        oroCasa,
        x, 3.1, 8.65
    );
}


// ========================================
// DECORACIÓN DE LA ENTRADA
// ========================================

// Vasijas
for (const x of [-7, 7]) {

    piezaCasa(
        new THREE.CylinderGeometry(0.65, 0.45, 1.2, 12),
        rojoCasa,
        x, 1, 9.5
    );

    piezaCasa(
        new THREE.TorusGeometry(0.48, 0.09, 8, 20),
        oroCasa,
        x, 1.6, 9.5
    );

    // Flores
    const flor = piezaCasa(
        new THREE.SphereGeometry(0.35, 12, 12),
        floresCasa,
        x, 2, 9.5
    );

    piezaCasa(
        new THREE.CylinderGeometry(0.07, 0.09, 0.8, 8),
        hojasCasa,
        x, 1.9, 9.5
    );
}

// ========================================
// ILUMINACIÓN DE LA ENTRADA
// ========================================

for (const x of [-4.2, 4.2]) {

    piezaCasa(
        new THREE.BoxGeometry(0.35, 1.2, 0.35),
        maderaCasa,
        x, 3.7, 8.8
    );

    const luzCasa = new THREE.PointLight(
        0xffa52e,
        2,
        14
    );

    luzCasa.position.set(x, 3.8, 9);
    casa.add(luzCasa);
}

// ========================================
// DECORACIÓN INTERIOR
// ========================================

// Alfombra
piezaCasa(
    new THREE.BoxGeometry(7, 0.08, 5),
    rojoCasa,
    0, 0.4, -1
);

// Mesa
piezaCasa(
    new THREE.BoxGeometry(3.5, 0.3, 2),
    maderaCasa,
    0, 1.5, -3
);

// Patas de la mesa
for (const x of [-1.4, 1.4]) {
    for (const z of [-3.7, -2.3]) {

        piezaCasa(
            new THREE.BoxGeometry(0.25, 2, 0.25),
            maderaCasa,
            x, 0.7, z
        );
    }
}

// Vasija interior
piezaCasa(
    new THREE.CylinderGeometry(0.55, 0.4, 1.1, 12),
    rojoCasa,
    -6, 0.95, -4
);

piezaCasa(
    new THREE.CylinderGeometry(0.55, 0.4, 1.1, 12),
    rojoCasa,
    6, 0.95, -4
);

// Antorcha interior
const luzInterior = new THREE.PointLight(
    0xffa52e,
    2.5,
    20
);


// ========================================
// ⭐ ESTRELLA DORADA DE LA ÚLTIMA PISTA
// ========================================

 estrellaCasa = new THREE.Group();

const formaEstrellaCasa = new THREE.Shape();

for (let i = 0; i < 10; i++) {
    const radio = i % 2 === 0 ? 0.8 : 0.35;
    const angulo = (i * Math.PI) / 5 - Math.PI / 2;

    const x = Math.cos(angulo) * radio;
    const y = Math.sin(angulo) * radio;

    if (i === 0) {
        formaEstrellaCasa.moveTo(x, y);
    } else {
        formaEstrellaCasa.lineTo(x, y);
    }
}

formaEstrellaCasa.closePath();

const figuraCasa = new THREE.Mesh(
    new THREE.ShapeGeometry(formaEstrellaCasa),
    new THREE.MeshBasicMaterial({
        color: 0xffd700,
        side: THREE.DoubleSide
    })
);

estrellaCasa.add(figuraCasa);

const luzEstrellaCasa = new THREE.PointLight(
    0xffc928,
    4,
    10
);

estrellaCasa.add(luzEstrellaCasa);

// Colocarla encima de la mesa
estrellaCasa.position.set(0, 2.8, -3);

casa.add(estrellaCasa);


luzInterior.position.set(0, 4, -4);
casa.add(luzInterior);

// ========================================
// UBICACIÓN DE LA CASA
// ========================================
casa.position.set(80, 0, 150);
escena.add(casa);

console.log("🏡 ¡Casa prehispánica construida!");


// ========================================
// 🌳 ÁRBOL SAGRADO - PISTA 2
// ========================================

// HOJAS DEL ÁRBOL
const hojasOscuras = new THREE.MeshStandardMaterial({
    color: 0x174d2b,
    roughness: 1
});

const hojasMedias = new THREE.MeshStandardMaterial({
    color: 0x246b36,
    roughness: 1
});

const hojasClaras = new THREE.MeshStandardMaterial({
    color: 0x368b45,
    roughness: 1
});

// FUNCIÓN PARA CREAR EL ÁRBOL SAGRADO
function crearArbolSagrado(x, z) {

    const arbolSagrado = new THREE.Group();

    // TRONCO
    const troncoSagrado = new THREE.Mesh(
        new THREE.CylinderGeometry(1.5, 2.2, 10, 12),
        materialTronco
    );

    troncoSagrado.position.y = 5;
    arbolSagrado.add(troncoSagrado);

    // COPA GIGANTE
    const capas = [
        { x: 0, y: 10, z: 0, escala: 5.5, material: hojasOscuras },
        { x: -3, y: 11, z: 0, escala: 3.8, material: hojasMedias },
        { x: 3, y: 11, z: 0, escala: 3.8, material: hojasMedias },
        { x: 0, y: 12, z: -3, escala: 3.8, material: hojasClaras },
        { x: 0, y: 12, z: 3, escala: 3.8, material: hojasMedias },
        { x: -2, y: 14, z: 0, escala: 3.5, material: hojasClaras },
        { x: 2, y: 14, z: 0, escala: 3.5, material: hojasMedias },
        { x: 0, y: 15, z: 0, escala: 3.2, material: hojasOscuras }
    ];

    capas.forEach(capa => {

        const hojas = new THREE.Mesh(
            new THREE.IcosahedronGeometry(capa.escala, 1),
            capa.material
        );

        hojas.position.set(capa.x, capa.y, capa.z);
        hojas.scale.y = 0.8;

        arbolSagrado.add(hojas);
    });

    // ESTRELLA DORADA DE LA PISTA
    const estrella = new THREE.Group();

    const formaEstrella = new THREE.Shape();

    for (let i = 0; i < 10; i++) {

        const radio = i % 2 === 0 ? 1.2 : 0.5;
        const angulo = (i * Math.PI) / 5 - Math.PI / 2;

        const px = Math.cos(angulo) * radio;
        const py = Math.sin(angulo) * radio;

        if (i === 0) {
            formaEstrella.moveTo(px, py);
        } else {
            formaEstrella.lineTo(px, py);
        }
    }

    formaEstrella.closePath();

    const figuraEstrella = new THREE.Mesh(
        new THREE.ShapeGeometry(formaEstrella),
        new THREE.MeshBasicMaterial({
            color: 0xffd700,
            side: THREE.DoubleSide
        })
    );

    estrella.add(figuraEstrella);

    // LUZ DORADA
    const luzEstrella = new THREE.PointLight(
        0xffc928,
        5,
        18
    );

    estrella.add(luzEstrella);

    // HALO LUMINOSO
    const halo = new THREE.Mesh(
        new THREE.SphereGeometry(1.5, 16, 16),
        new THREE.MeshBasicMaterial({
            color: 0xffd700,
            transparent: true,
            opacity: 0.15
        })
    );

    estrella.add(halo);

    estrella.position.set(0, 5.5, 1.9);

    arbolSagrado.add(estrella);

    // GUARDAR REFERENCIA PARA ANIMARLA
    estrellaPista = estrella;

    // COLOCAR ÁRBOL EN EL ESCENARIO
    arbolSagrado.position.set(x, 0, z);
    escena.add(arbolSagrado);

    return arbolSagrado;
}

// COLOCAR EL ÁRBOL SAGRADO
crearArbolSagrado(-180, -160);


// ========================================
// ⭐ ESTRELLA DORADA - PISTA 3
// ========================================

const estrellaPista3 = new THREE.Group();

const formaEstrella3 = new THREE.Shape();

for (let i = 0; i < 10; i++) {
    const radio = i % 2 === 0 ? 1.2 : 0.5;
    const angulo = (i * Math.PI) / 5 - Math.PI / 2;

    const x = Math.cos(angulo) * radio;
    const y = Math.sin(angulo) * radio;


    if (i === 0) {
        formaEstrella3.moveTo(x, y);
    } else {
        formaEstrella3.lineTo(x, y);
    }
}

formaEstrella3.closePath();

const figuraEstrella3 = new THREE.Mesh(
    new THREE.ShapeGeometry(formaEstrella3),
    new THREE.MeshBasicMaterial({
        color: 0xffd700,
        side: THREE.DoubleSide
    })
);

estrellaPista3.add(figuraEstrella3);

// Luz dorada
const luzEstrella3 = new THREE.PointLight(
    0xffc928, 5, 18
);

estrellaPista3.add(luzEstrella3);

// Halo luminoso
const halo3 = new THREE.Mesh(
    new THREE.SphereGeometry(1.5, 16, 16),
    new THREE.MeshBasicMaterial({
        color: 0xffd700,
        transparent: true,
        opacity: 0.15
    })
);

estrellaPista3.add(halo3);

// Colocar cerca de la orilla del lago
estrellaPista3.position.set(150, 4.5, -130);

escena.add(estrellaPista3);
 

// ========================================
// ⭐ ESTRELLA DORADA - PISTA 4
// ========================================

const estrellaPista4 = estrellaPista3.clone();

estrellaPista4.position.set(180, 4.5, 100);

escena.add(estrellaPista4);


// ========================================
// ⭐ DETECTAR CLICS EN LAS ESTRELLAS
// ========================================

const raycaster = new THREE.Raycaster();
const puntero = new THREE.Vector2();

const tarjetas = {
    2: document.getElementById("tarjetaPista2"),
    3: document.getElementById("tarjetaPista3"),
    4: document.getElementById("tarjetaPista4"),
    5: document.getElementById("tarjetaPista5")
};

const botonesAbrir = {
    2: document.getElementById("abrirPista2"),
    3: document.getElementById("abrirPista3"),
    4: document.getElementById("abrirPista4"),
    5: document.getElementById("abrirPista5")
};

// Estrellas relacionadas con cada tarjeta
const estrellasPistas = [
    { estrella: estrellaPista, pista: 2 },
    { estrella: estrellaPista3, pista: 3 },
    { estrella: estrellaPista4, pista: 4 },
    { estrella: estrellaCasa, pista: 5 }
];

// Función para mostrar una tarjeta
function mostrarPista(numero) {

    const tarjeta = tarjetas[numero];

    if (tarjeta) {
        tarjeta.hidden = false;
    }

    if (botonesAbrir[numero]) {
        botonesAbrir[numero].hidden = true;
    }
}

// Detectar clic sobre las estrellas
renderizador.domElement.addEventListener("click", (evento) => {

    const rect = renderizador.domElement.getBoundingClientRect();

    puntero.x =
        ((evento.clientX - rect.left) / rect.width) * 2 - 1;

    puntero.y =
        -((evento.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(puntero, camara);

    for (const elemento of estrellasPistas) {

        if (!elemento.estrella) continue;

        const intersecciones = raycaster.intersectObject(
            elemento.estrella,
            true
        );

        console.log("Estrella revisada:", elemento.pista,
            "Intersecciones:", intersecciones.length);

        if (intersecciones.length > 0) {

            mostrarPista(elemento.pista);
            break;
        }
    }

});

// ========================================
// BOTONES PARA VOLVER A ABRIR LAS PISTAS
// ========================================

for (let i = 2; i <= 5; i++) {

    const boton = botonesAbrir[i];

    if (boton) {
        boton.addEventListener("click", () => {
            mostrarPista(i);
        });
    }
}

// ========================================
// BOTONES CONTINUAR
// ========================================

for (let i = 2; i <= 5; i++) {

    const botonContinuar = document.getElementById(
        `continuarPista${i}`
    );

    if (botonContinuar) {

        botonContinuar.addEventListener("click", () => {

            tarjetas[i].hidden = true;

            if (botonesAbrir[i]) {
                botonesAbrir[i].hidden = false;
            }
        });
    }
}




    // ========================================
    // 6. CREAR EXPLORADOR MEXICA 3D
    // ========================================

    const jugador = new THREE.Group();

    // MATERIALES
    const piel = new THREE.MeshStandardMaterial({
        color: 0xb9784e
    });

    const cabello = new THREE.MeshStandardMaterial({
        color: 0x24170f
    });

    const tunica = new THREE.MeshStandardMaterial({
        color: 0xe8d4a5
    });

    const rojo = new THREE.MeshStandardMaterial({
        color: 0x9d2929
    });

    const pantalon = new THREE.MeshStandardMaterial({
        color: 0x79533b
    });

    const sandalias = new THREE.MeshStandardMaterial({
        color: 0x49301e
    });

    const turquesa = new THREE.MeshStandardMaterial({
        color: 0x16a6a6
    });

    const verde = new THREE.MeshStandardMaterial({
        color: 0x159b75
    });

    // FUNCIÓN PARA CREAR PARTES DEL CUERPO
    function crearParte(geometria, material, x, y, z) {

        const pieza = new THREE.Mesh(geometria, material);

        pieza.position.set(x, y, z);

        jugador.add(pieza);

        return pieza;
    }

    // CABEZA
    crearParte(
        new THREE.SphereGeometry(0.32, 24, 24),
        piel,
        0, 2.05, 0
    );

    // CABELLO
    crearParte(
        new THREE.SphereGeometry(0.33, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2),
        cabello,
        0, 2.18, 0
    );

    // TÚNICA
    crearParte(
        new THREE.CylinderGeometry(0.36, 0.48, 1, 16),
        tunica,
        0, 1.25, 0
    );

    // CINTURÓN
    crearParte(
        new THREE.CylinderGeometry(0.46, 0.46, 0.13, 16),
        rojo,
        0, 0.82, 0
    );

    // DETALLE DEL COLLAR
    crearParte(
        new THREE.TorusGeometry(0.22, 0.04, 8, 24),
        turquesa,
        0, 1.72, 0
    );

    // BRAZOS
    const brazoIzquierdo = crearParte(
        new THREE.CylinderGeometry(0.12, 0.10, 0.72, 12),
        piel,
        -0.48, 1.30, 0
    );

    brazoIzquierdo.rotation.z = -0.18;

    const brazoDerecho = crearParte(
        new THREE.CylinderGeometry(0.12, 0.10, 0.72, 12),
        piel,
        0.48, 1.30, 0
    );

    brazoDerecho.rotation.z = 0.18;

    // PANTALÓN Y PIERNAS
    crearParte(
        new THREE.BoxGeometry(0.25, 0.55, 0.28),
        pantalon,
        -0.21, 0.43, 0
    );

    crearParte(
        new THREE.BoxGeometry(0.25, 0.55, 0.28),
        pantalon,
        0.21, 0.43, 0
    );

    // SANDALIAS
    crearParte(
        new THREE.BoxGeometry(0.30, 0.12, 0.42),
        sandalias,
        -0.21, 0.08, 0.06
    );

    crearParte(
        new THREE.BoxGeometry(0.30, 0.12, 0.42),
        sandalias,
        0.21, 0.08, 0.06
    );

    // OJOS
    const ojos = new THREE.MeshStandardMaterial({
        color: 0x24170f
    });

    crearParte(
        new THREE.SphereGeometry(0.035, 12, 12),
        ojos,
        -0.12, 2.08, 0.29
    );

    crearParte(
        new THREE.SphereGeometry(0.035, 12, 12),
        ojos,
        0.12, 2.08, 0.29
    );

    // DIADEMA
    crearParte(
        new THREE.TorusGeometry(0.29, 0.045, 8, 24),
        rojo,
        0, 2.28, 0
    );

    // PLUMAS
    const pluma1 = crearParte(
        new THREE.ConeGeometry(0.09, 0.65, 8),
        verde,
        -0.12, 2.68, 0
    );

    pluma1.rotation.z = -0.25;

    const pluma2 = crearParte(
        new THREE.ConeGeometry(0.09, 0.55, 8),
        rojo,
        0.12, 2.65, 0
    );

    pluma2.rotation.z = 0.25;

    // COLOCAR EXPLORADOR EN EL ESCENARIO
    jugador.position.set(-130, 0, 112);

    escena.add(jugador);

    
    // 7. CONTROLES DEL JUGADOR
    const teclas = {};

    window.addEventListener("keydown", (evento) => {
        teclas[evento.key.toLowerCase()] = true;
    });

    window.addEventListener("keyup", (evento) => {
        teclas[evento.key.toLowerCase()] = false;
    });

    
// ========================================
// 🚪 COLISIONES DE LA CASA Y SUS OBJETOS
// ========================================

function chocaConCasa(x, z) {

      const cx = 80;
      const cz = 150;
    const radioJugador = 0.65;

    // Convertir posición del jugador a coordenadas locales
    const px = x - cx;
    const pz = z - cz;

    // Detectar choque con rectángulos
    function chocaRectangulo(minX, maxX, minZ, maxZ) {

        const puntoX = Math.max(minX, Math.min(px, maxX));
        const puntoZ = Math.max(minZ, Math.min(pz, maxZ));

        return Math.hypot(px - puntoX, pz - puntoZ) < radioJugador;
    }

    // PARED TRASERA
    if (chocaRectangulo(-9, 9, -8.3, -7.7)) return true;

    // PARED IZQUIERDA
    if (chocaRectangulo(-9.3, -8.7, -8, 8)) return true;

    // PARED DERECHA
    if (chocaRectangulo(8.7, 9.3, -8, 8)) return true;

    // PARED FRONTAL IZQUIERDA
    if (chocaRectangulo(-9, -2.7, 7.7, 8.3)) return true;

    // PARED FRONTAL DERECHA
    if (chocaRectangulo(2.7, 9, 7.7, 8.3)) return true;


    // ========================================
    // 🪵 MESA INTERIOR
    // ========================================

    if (chocaRectangulo(-1.75, 1.75, -4, -2)) {
        return true;
    }

    // ========================================
    // 🏺 VASIJAS INTERIORES
    // ========================================

    // Vasija izquierda
    if (chocaRectangulo(-6.8, -5.2, -4.8, -3.2)) {
        return true;
    }

    // Vasija derecha
    if (chocaRectangulo(5.2, 6.8, -4.8, -3.2)) {
        return true;
    }

    return false;
}


// ========================================
// 8. MOVIMIENTO Y CÁMARA EN TERCERA PERSONA
// ========================================

function animar() {

    requestAnimationFrame(animar);

    // ========================================
    // ⭐ ANIMACIÓN DE LA ESTRELLA DEL ÁRBOL
    // ========================================

    if (estrellaPista) {

        estrellaPista.position.y =
            5.5 + Math.sin(Date.now() * 0.003) * 0.4;

        estrellaPista.rotation.y += 0.01;

        const brillo = 1 + Math.sin(Date.now() * 0.005) * 0.15;

        estrellaPista.scale.setScalar(brillo);
    }

    // ========================================
    // ⭐ ANIMACIÓN DE LA ESTRELLA DE LA CASA
    // ========================================

    if (estrellaCasa) {

        estrellaCasa.position.y =
            2.8 + Math.sin(Date.now() * 0.003) * 0.25;

        estrellaCasa.rotation.z += 0.02;

        const brilloCasa =
            1 + Math.sin(Date.now() * 0.005) * 0.15;

        estrellaCasa.scale.setScalar(brilloCasa);
    }

    // ========================================
    // ⭐ ANIMACIÓN DE LA ESTRELLA - PISTA 3
    // ========================================

    estrellaPista3.position.y =
        4.5 + Math.sin(Date.now() * 0.003) * 0.4;

    estrellaPista3.rotation.y += 0.01;

    const brillo3 =
        1 + Math.sin(Date.now() * 0.005) * 0.15;

    estrellaPista3.scale.setScalar(brillo3);

    // ========================================
    // ⭐ ANIMACIÓN DE LA ESTRELLA - PISTA 4
    // ========================================

    estrellaPista4.position.y =
        4.5 + Math.sin(Date.now() * 0.003) * 0.4;

    estrellaPista4.rotation.y += 0.01;

    const brillo4 =
        1 + Math.sin(Date.now() * 0.005) * 0.15;

    estrellaPista4.scale.setScalar(brillo4);

    // ========================================
    // 🌊 ANIMACIÓN DEL LAGO
    // ========================================

    const tiempoLago = relojLago.getElapsedTime();

    agua.position.y =
        0.08 + Math.sin(tiempoLago * 2) * 0.025;

    agua.material.opacity =
        0.88 + Math.sin(tiempoLago * 1.5) * 0.05;

    const ondulacion =
        1 + Math.sin(tiempoLago * 1.5) * 0.006;

    agua.scale.set(ondulacion, ondulacion, 1);

    // ========================================
    // 🚶 MOVIMIENTO DEL EXPLORADOR
    // ========================================

    const velocidad = 2;

    let movimientoX = 0;
    let movimientoZ = 0;

    if (teclas["w"] || teclas["arrowup"]) movimientoZ -= 1;
    if (teclas["s"] || teclas["arrowdown"]) movimientoZ += 1;
    if (teclas["a"] || teclas["arrowleft"]) movimientoX -= 1;
    if (teclas["d"] || teclas["arrowright"]) movimientoX += 1;

    if (movimientoX !== 0 || movimientoZ !== 0) {

        const longitud = Math.sqrt(
            movimientoX * movimientoX +
            movimientoZ * movimientoZ
        );

        movimientoX /= longitud;
        movimientoZ /= longitud;

        const nuevoX =
            jugador.position.x + movimientoX * velocidad;

        const nuevoZ =
            jugador.position.z + movimientoZ * velocidad;

        // ========================================
        // 🌎 LÍMITES DEL TERRENO 500 x 500
        // ========================================

        const limiteTerreno = 245;

        const dentroTerreno =
            nuevoX >= -limiteTerreno &&
            nuevoX <= limiteTerreno &&
            nuevoZ >= -limiteTerreno &&
            nuevoZ <= limiteTerreno;

        if (dentroTerreno && !chocaConCasa(nuevoX, nuevoZ)) {

            jugador.position.x = nuevoX;
            jugador.position.z = nuevoZ;
        }

        // Girar al explorador según la dirección
        jugador.rotation.y = Math.atan2(
            movimientoX,
            movimientoZ
        );
    }

    
    // ========================================
    // 🎥 SEGUIMIENTO DE LA CÁMARA
    // ========================================

    const posicionCamara = new THREE.Vector3(
        jugador.position.x,
        jugador.position.y + 7,
        jugador.position.z + 12
    );

    camara.position.lerp(posicionCamara, 0.08);

    camara.lookAt(
        jugador.position.x,
        jugador.position.y + 1,
        jugador.position.z
    );

    // DIBUJAR LA ESCENA
    renderizador.render(escena, camara);
}

// ========================================
// BOTÓN PARA MINIMIZAR LA PISTA 1
// ========================================

const panelPista = document.getElementById("panelPista");
const minimizarPista = document.getElementById("minimizarPista");
const abrirPista = document.getElementById("abrirPista");

if (panelPista && minimizarPista && abrirPista) {

    minimizarPista.addEventListener("click", () => {
        panelPista.hidden = true;
        abrirPista.hidden = false;
    });

    abrirPista.addEventListener("click", () => {
        panelPista.hidden = false;
        abrirPista.hidden = true;
    });
}

// ========================================
// INICIAR ANIMACIÓN
// ========================================

animar();

// ========================================
// AJUSTAR ESCENA AL CAMBIAR EL TAMAÑO
// ========================================

window.addEventListener("resize", () => {

    camara.aspect = window.innerWidth / window.innerHeight;
    camara.updateProjectionMatrix();

    renderizador.setSize(
        window.innerWidth,
        window.innerHeight
    );
});

}


// ========================================
// 🗺️ BOTÓN PARA ABRIR Y CERRAR EL MAPA
// ========================================

const botonMapa = document.getElementById("botonMapa");
const ventanaMapa = document.getElementById("ventanaMapa");
const cerrarMapa = document.getElementById("cerrarMapa");

// Abrir el mapa
if (botonMapa && ventanaMapa) {
    botonMapa.addEventListener("click", () => {
        ventanaMapa.hidden = false;
    });
}

// Cerrar el mapa
if (cerrarMapa && ventanaMapa) {
    cerrarMapa.addEventListener("click", () => {
        ventanaMapa.hidden = true;
    });
}

// Cerrar también al presionar ESC
document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && ventanaMapa) {
        ventanaMapa.hidden = true;
    }
});

document.addEventListener("click", () => {
    console.log("EL DOCUMENTO DETECTÓ UN CLIC");
});