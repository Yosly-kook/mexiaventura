
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js';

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

    // 5. CREAR TERRENO
    const geometriaTerreno = new THREE.PlaneGeometry(2000, 2000);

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

const geometriaCamino = new THREE.PlaneGeometry(5, 2000);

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
// 🌊 LAGO DE TEXCOCO - PISTA 2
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

// COLOCAR EL LAGO
lago.position.set(350, 0, 250);

escena.add(lago);


// ========================================
// 🪨 ROCA NATURAL ANTIGUA - PISTA 3
// ========================================

const rocaPista3 = new THREE.Group();

// Material de piedra envejecida
const materialRoca3 = new THREE.MeshStandardMaterial({
    color: 0x716b60,
    roughness: 1,
    flatShading: true
});

// Forma irregular de la roca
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

// Ajustar la superficie y apoyar la roca en el suelo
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

// Colocar la roca junto al camino
rocaPista3.position.set(20, 0, 750);

escena.add(rocaPista3);




 // ========================================
 // PIRÁMIDE MEXICA 3D
 // ========================================

const piramide = new THREE.Group();

// Materiales en tonos cafés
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

// Función para crear niveles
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

// Crear los cuatro niveles
crearNivel(28, 28, 3, 1.5);
crearNivel(22, 22, 3, 4.5);
crearNivel(16, 16, 3, 7.5);
crearNivel(10, 10, 2.5, 10.25);

// Templo superior
const templo = new THREE.Mesh(
    new THREE.BoxGeometry(8, 4, 7),
    temploMaterial
);

templo.position.y = 13.5;
piramide.add(templo);

// Techo del templo
const techo = new THREE.Mesh(
    new THREE.ConeGeometry(6, 3, 4),
    piedraOscura
);

techo.position.set(0, 17, 0);
techo.rotation.y = Math.PI / 4;
piramide.add(techo);

// Escalinata centrada en la cara frontal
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

// Colocar la pirámide en el escenario
piramide.position.set(30, 0, -35);

escena.add(piramide);




// ========================================
// VEGETACIÓN DEL ESCENARIO
// ========================================

// MATERIALES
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
// ========================================

crearArbol(-50, -8, 1.5);
crearArbol(7, -12, 1.3);
crearArbol(-8, 5, 1.7);
crearArbol(8, 8, 1.5);
crearArbol(-10, 15, 1.2);
crearArbol(10, 20, 1.6);
crearArbol(-7, 25, 1.4);
crearArbol(6, 30, 1.5);

crearArbol(-20, -50, 1.5);
crearArbol(7, -12, 1.3);
crearArbol(-8, 5, 1.7);
crearArbol(8, 8, 1.5);
crearArbol(-10, 15, 1.2);
crearArbol(10, 20, 1.6);
crearArbol(-7, 25, 1.4);
crearArbol(6, 30, 1.5);

crearArbol(20, -15, 1.5);
crearArbol(7, -12, 1.3);
crearArbol(-8, 5, 1.7);
crearArbol(8, 8, 1.5);
crearArbol(-10, 15, 1.2);
crearArbol(10, 20, 1.6);
crearArbol(-7, 25, 1.4);
crearArbol(6, 30, 1.5);

crearArbol(30, 15, 1.5);
crearArbol(7, -12, 1.3);
crearArbol(-8, 5, 1.7);
crearArbol(8, 8, 1.5);
crearArbol(-10, 15, 1.2);
crearArbol(10, 20, 1.6);
crearArbol(-7, 25, 1.4);
crearArbol(6, 30, 1.5);

crearArbol(-90, 35,1.5);
crearArbol(7, -12, 1.3);
crearArbol(-8, 5, 1.7);
crearArbol(8, 8, 1.5);
crearArbol(-10, 15, 1.2);
crearArbol(10, 20, 1.6);
crearArbol(-7, 25, 1.4);
crearArbol(6, 30, 1.5);

crearArbol(-6, -8, 1.5);
crearArbol(7, -12, 1.3);
crearArbol(-8, 5, 1.7);
crearArbol(8, 8, 1.5);
crearArbol(-10, 15, 1.2);
crearArbol(10, 20, 1.6);
crearArbol(-7, 25, 1.4);
crearArbol(6, 30, 1.5);

// ========================================
// ARBUSTOS INICIALES
// ========================================

crearArbusto(-3.5, -5, 1.2);
crearArbusto(3.5, -8, 1);
crearArbusto(-4, 3, 1.3);
crearArbusto(4, 10, 1.2);
crearArbusto(-3.5, 18, 1);
crearArbusto(3.5, 25, 1.3);
crearArbusto(-5, 32, 1.2);
crearArbusto(5, 35, 1);


 
 
 // ========================================
 // 1000 ÁRBOLES EN TODO EL TERRENO
 // ========================================

const posicionesArboles = [];
let intentos = 0;

while (posicionesArboles.length < 1000 && intentos < 50000) {

    intentos++;

    // Posiciones aleatorias por todo el terreno
    const x = THREE.MathUtils.randFloat(-980, 980);
    const z = THREE.MathUtils.randFloat(-980, 980);

    // Mantener libre el espacio de la casa
if (Math.abs(x - 600) < 40 && Math.abs(z + 600) < 40) {
    continue;
}

    // Mantener despejado el camino central
    if (Math.abs(x) < 10) {
        continue;
    }

    // Evitar que los árboles se encimen
    const ocupado = posicionesArboles.some(arbol => {
        const distancia = Math.hypot(
            arbol.x - x,
            arbol.z - z
        );

        return distancia < 25;
    });

    if (ocupado) {
        continue;
    }

    posicionesArboles.push({ x, z });

    // Diferentes tamaños
    const tamaño = THREE.MathUtils.randFloat(1.5, 3);

    crearArbol(x, z, tamaño);
}

console.log("Árboles creados:", posicionesArboles.length);




   
      
function crearArbolSagrado(x, z) {

    const arbolSagrado = new THREE.Group();

    // MATERIALES
    const troncoMaterial = new THREE.MeshStandardMaterial({
        color: 0x59351f,
        roughness: 1
    });

    const raizMaterial = new THREE.MeshStandardMaterial({
        color: 0x704326,
        roughness: 1
    });

    // TRONCO PRINCIPAL
    const tronco = new THREE.Mesh(
        new THREE.CylinderGeometry(1.1, 1.8, 9, 12),
        troncoMaterial
    );

    tronco.position.y = 4.5;
    arbolSagrado.add(tronco);

    // TRONCO SUPERIOR
    const troncoSuperior = new THREE.Mesh(
        new THREE.CylinderGeometry(0.7, 1.1, 4, 10),
        troncoMaterial
    );

    troncoSuperior.position.set(0.3, 9.5, 0);
    troncoSuperior.rotation.z = -0.12;
    arbolSagrado.add(troncoSuperior);

    // RAICES
    for (let i = 0; i < 8; i++) {

        const angulo = (i / 8) * Math.PI * 2;

        const raiz = new THREE.Mesh(
            new THREE.CylinderGeometry(0.12, 0.65, 5, 8),
            raizMaterial
        );

        raiz.position.set(
            Math.cos(angulo) * 2,
            0.35,
            Math.sin(angulo) * 2
        );

        raiz.rotation.z = Math.cos(angulo) * 0.7;
        raiz.rotation.x = Math.sin(angulo) * 0.7;

        arbolSagrado.add(raiz);
    }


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

casa.position.set(600, 0, -600);
escena.add(casa);

console.log("🏡 ¡Casa prehispánica construida!");


    // COLOCAR EL ARBOL SAGRADO EN EL TERRENO


    // HOJAS
    const hojasOscuras = new THREE.MeshStandardMaterial({
        color: 0x174d2b,
        roughness: 1
    });

    const hojasMedias = new THREE.MeshStandardMaterial({
        color: 0x267a3d,
        roughness: 1
    });

    const hojasClaras = new THREE.MeshStandardMaterial({
        color: 0x439b45,
        roughness: 1
    });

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

    // ========================================
// ⭐ ESTRELLA DORADA DE LA PISTA
// ========================================

const estrella = new THREE.Group();

// Dibujar estrella de cinco puntas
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

const geometriaEstrella = new THREE.ShapeGeometry(formaEstrella);

const materialEstrella = new THREE.MeshBasicMaterial({
    color: 0xffd700,
    side: THREE.DoubleSide
});

const figuraEstrella = new THREE.Mesh(
    geometriaEstrella,
    materialEstrella
);

estrella.add(figuraEstrella);

// Luz dorada
const luzEstrella = new THREE.PointLight(
    0xffc928,
    5,
    18
);

estrella.add(luzEstrella);

// Halo luminoso
const halo = new THREE.Mesh(
    new THREE.SphereGeometry(1.5, 16, 16),
    new THREE.MeshBasicMaterial({
        color: 0xffd700,
        transparent: true,
        opacity: 0.15
    })
);

estrella.add(halo);

// Posición sobre el árbol
estrella.position.set(0,5.5,1.9);

arbolSagrado.add(estrella);

// Guardar referencia para animarla
estrellaPista = estrella;

    // COLOCAR EN EL ESCENARIO
    arbolSagrado.position.set(x, 0, z);
    escena.add(arbolSagrado);

    return arbolSagrado;
}
   let estrellaPista = null;
let estrellaCasa = null;

let pista2Descubierta = false;
let pista5Descubierta = false;

// ========================================
// COLOCAR EL ARBOL SAGRADO
// ========================================

    crearArbolSagrado(-650, -400);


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
estrellaPista3.position.set(425, 4.5, 250);

escena.add(estrellaPista3);
 

// ========================================
// ⭐ ESTRELLA DORADA - PISTA 4
// ========================================

const estrellaPista4 = estrellaPista3.clone();

estrellaPista4.position.set(29, 4.5, 750);

escena.add(estrellaPista4);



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
    jugador.position.set(0, 0, 0);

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

    const cx = 600;
    const cz = -600;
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


    // 8. MOVIMIENTO Y CÁMARA EN TERCERA PERSONA
    function animar() {
        requestAnimationFrame(animar);

          // ========================================
// ⭐ ANIMACIÓN DE LA ESTRELLA DORADA
// ========================================

if (estrellaPista) {

    // La estrella flota suavemente
    estrellaPista.position.y =
        5.5 + Math.sin(Date.now() * 0.003) * 0.4;

    // La estrella gira
    estrellaPista.rotation.y += 0.01;

    // Efecto de brillo
    const brillo = 1 + Math.sin(Date.now() * 0.005) * 0.15;

    estrellaPista.scale.setScalar(brillo);
}


// ⭐ ANIMACIÓN DE LA ESTRELLA DE LA CASA
estrellaCasa.position.y =
    2.8 + Math.sin(Date.now() * 0.003) * 0.25;

estrellaCasa.rotation.z += 0.02;

const brilloCasa =
    1 + Math.sin(Date.now() * 0.005) * 0.15;

estrellaCasa.scale.setScalar(brilloCasa);


        const velocidad = 2.;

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

            const nuevoX = jugador.position.x + movimientoX * velocidad;
            const nuevoZ = jugador.position.z + movimientoZ * velocidad;

if (!chocaConCasa(nuevoX, nuevoZ)) {
    jugador.position.x = nuevoX;
    jugador.position.z = nuevoZ;
}


        // ⭐ ANIMACIÓN DE LA ESTRELLA DE LA PISTA 3
         estrellaPista3.position.y =
            4.5 + Math.sin(Date.now() * 0.003) * 0.4;

        estrellaPista3.rotation.y += 0.01;

         const brillo3 = 1 + Math.sin(Date.now() * 0.005) * 0.15;
        estrellaPista3.scale.setScalar(brillo3);

        // ⭐ ANIMACIÓN DE LA ESTRELLA - PISTA 4
estrellaPista4.position.y =
    4.5 + Math.sin(Date.now() * 0.003) * 0.4;

estrellaPista4.rotation.y += 0.01;

const brillo4 = 1 + Math.sin(Date.now() * 0.005) * 0.15;
estrellaPista4.scale.setScalar(brillo4);


        // ========================================
        // 🌊 ANIMACIÓN DEL LAGO
        // ========================================

        const tiempoLago = relojLago.getElapsedTime();

        // Movimiento suave de la superficie
        agua.position.y = 0.08 + Math.sin(tiempoLago * 2) * 0.025;

         // Pequeño efecto de brillo
         agua.material.opacity = 0.88 + Math.sin(tiempoLago * 1.5) * 0.05;

          // Ondulación visual muy ligera
            const ondulacion = 1 + Math.sin(tiempoLago * 1.5) * 0.006;
             agua.scale.set(ondulacion, ondulacion, 1);


      
        // ========================================
        // DESCUBRIR LA SEGUNDA PISTA
// ========================================



            jugador.rotation.y = Math.atan2(
                movimientoX,
                movimientoZ
            );
        }


        // ========================================
// ⭐ DESCUBRIR LA ÚLTIMA PISTA DE LA CASA
// ========================================

if (estrellaCasa && !pista5Descubierta) {

    const posicionEstrellaCasa = new THREE.Vector3();

    estrellaCasa.getWorldPosition(posicionEstrellaCasa);

    const distanciaCasa = Math.hypot(
        jugador.position.x - posicionEstrellaCasa.x,
        jugador.position.z - posicionEstrellaCasa.z
    );

    // Detectar cuando el personaje se acerca a la estrella
    if (distanciaCasa < 4.5) {

        pista5Descubierta = true;

        const tarjeta = document.getElementById("tarjetaPista5");
        const boton = document.getElementById("abrirPista5");

        if (tarjeta) tarjeta.hidden = false;
        if (boton) boton.hidden = false;
    }
}

// ========================================
// 🌊 PERSONAJE SUMERGIDO EN EL LAGO
// ========================================

const distanciaLago = Math.hypot(
    jugador.position.x - lago.position.x,
    jugador.position.z - lago.position.z
);

// Si entra al agua, baja hasta el cuello
const alturaObjetivo = distanciaLago < 59 ? -1.65 : 0;

// Movimiento gradual al entrar y salir
jugador.position.y +=
    (alturaObjetivo - jugador.position.y) * 0.28;


        // ========================================
        // CÁMARA DINÁMICA EN TERCERA PERSONA
        // ========================================

        const distanciaCamara = 9;
        const alturaCamara = 5;

        // Desplazamiento detrás del personaje
        const desplazamientoCamara = new THREE.Vector3(
            0,
            alturaCamara,
            -distanciaCamara
        );

        // Girar la cámara según la orientación del jugador
        desplazamientoCamara.applyAxisAngle(
            new THREE.Vector3(0, 1, 0),
            jugador.rotation.y
        );

        // Calcular la posición de la cámara
        const posicionCamara = new THREE.Vector3(
            jugador.position.x + desplazamientoCamara.x,
            jugador.position.y + desplazamientoCamara.y,
            jugador.position.z + desplazamientoCamara.z
        );

        // Seguimiento suave
        camara.position.lerp(posicionCamara, 0.12);

        // La cámara mira al personaje
        camara.lookAt(
            jugador.position.x,
            jugador.position.y + 1.5,
            jugador.position.z
        );

        
        renderizador.render(escena, camara);
    }


    animar();


// ========================================
// ⭐ DETECTAR CLIC SOBRE LA ESTRELLA
// ========================================

const posicionPantallaEstrella = new THREE.Vector3();

renderizador.domElement.addEventListener("click", (evento) => {

    if (!estrellaPista) return;

    // Obtener posición real de la estrella
    estrellaPista.getWorldPosition(posicionPantallaEstrella);

    // Convertir posición 3D a posición de pantalla
    posicionPantallaEstrella.project(camara);

    const rect = renderizador.domElement.getBoundingClientRect();

    const estrellaX =
        (posicionPantallaEstrella.x + 1) * rect.width / 2 + rect.left;

    const estrellaY =
        (1 - posicionPantallaEstrella.y) * rect.height / 2 + rect.top;

    // Calcular distancia entre clic y estrella
    const distancia = Math.hypot(
        evento.clientX - estrellaX,
        evento.clientY - estrellaY
    );

    // Detectar clic cerca de la estrella
    if (
        distancia < 70 &&
        posicionPantallaEstrella.z >= -1 &&
        posicionPantallaEstrella.z <= 1
    ) {

        const tarjeta = document.getElementById("tarjetaPista2");
        const boton = document.getElementById("abrirPista2");

        if (tarjeta) tarjeta.hidden = false;
        if (boton) boton.hidden = false;
    }
});



// ========================================
// ⭐ DETECTAR CLIC EN ESTRELLA - PISTA 3
// ========================================

const posicionPantallaEstrella3 = new THREE.Vector3();

renderizador.domElement.addEventListener("click", (evento) => {

    estrellaPista3.getWorldPosition(posicionPantallaEstrella3);

    posicionPantallaEstrella3.project(camara);

    const rect = renderizador.domElement.getBoundingClientRect();

    const estrellaX =
        (posicionPantallaEstrella3.x + 1) * rect.width / 2 + rect.left;

    const estrellaY =
        (1 - posicionPantallaEstrella3.y) * rect.height / 2 + rect.top;

    const distancia = Math.hypot(
        evento.clientX - estrellaX,
        evento.clientY - estrellaY
    );

    if (
        distancia < 70 &&
        posicionPantallaEstrella3.z >= -1 &&
        posicionPantallaEstrella3.z <= 1
    ) {

        const tarjeta = document.getElementById("tarjetaPista3");
        const boton = document.getElementById("abrirPista3");

        if (tarjeta) tarjeta.hidden = false;
        if (boton) boton.hidden = false;
    }

});


// ========================================
// ⭐ DETECTAR CLIC EN ESTRELLA - PISTA 4
// ========================================

const posicionPantallaEstrella4 = new THREE.Vector3();

renderizador.domElement.addEventListener("click", (evento) => {

    estrellaPista4.getWorldPosition(posicionPantallaEstrella4);

    posicionPantallaEstrella4.project(camara);

    const rect = renderizador.domElement.getBoundingClientRect();

    const estrellaX =
        (posicionPantallaEstrella4.x + 1) * rect.width / 2 + rect.left;

    const estrellaY =
        (1 - posicionPantallaEstrella4.y) * rect.height / 2 + rect.top;

    const distancia = Math.hypot(
        evento.clientX - estrellaX,
        evento.clientY - estrellaY
    );

    if (
        distancia < 70 &&
        posicionPantallaEstrella4.z >= -1 &&
        posicionPantallaEstrella4.z <= 1
    ) {

        const tarjeta = document.getElementById("tarjetaPista4");
        const boton = document.getElementById("abrirPista4");

        if (tarjeta) tarjeta.hidden = false;
        if (boton) boton.hidden = false;
    }

});


    // 8. ADAPTAR A DIFERENTES PANTALLAS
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
// SISTEMA PARA ABRIR Y MINIMIZAR LAS PISTAS
// ========================================

const panelPista = document.getElementById("panelPista");
const btnMinimizar = document.getElementById("minimizarPista");
const btnAbrir = document.getElementById("abrirPista");

if (panelPista && btnMinimizar && btnAbrir) {

    // MINIMIZAR LA PISTA
    btnMinimizar.addEventListener("click", () => {
        panelPista.hidden = true;
        btnAbrir.hidden = false;
    });

    // VOLVER A ABRIR LA PISTA
    btnAbrir.addEventListener("click", () => {
        panelPista.hidden = false;
        btnAbrir.hidden = true;
    });

}

// =====================================
// MOSTRAR, CERRAR Y REABRIR PISTA 2
// =====================================

const tarjetaPista2 = document.getElementById("tarjetaPista2");
const continuarPista2 = document.getElementById("continuarPista2");
const abrirPista2 = document.getElementById("abrirPista2");

if (continuarPista2 && tarjetaPista2) {
    continuarPista2.addEventListener("click", () => {
        tarjetaPista2.hidden = true;
    });
}

if (abrirPista2 && tarjetaPista2) {
    abrirPista2.addEventListener("click", () => {
        tarjetaPista2.hidden = false;
    });
}

// ========================================
// MOSTRAR, CERRAR Y REABRIR PISTA 3
// ========================================

const tarjetaPista3 = document.getElementById("tarjetaPista3");
const continuarPista3 = document.getElementById("continuarPista3");
const abrirPista3 = document.getElementById("abrirPista3");

if (continuarPista3 && tarjetaPista3) {
    continuarPista3.addEventListener("click", () => {
        tarjetaPista3.hidden = true;
    });
}

if (abrirPista3 && tarjetaPista3) {
    abrirPista3.addEventListener("click", () => {
        tarjetaPista3.hidden = false;
    });
}

// ========================================
// 🍷 BOTONES DE LA PISTA 4
// ========================================

const tarjetaPista4 = document.getElementById("tarjetaPista4");
const continuarPista4 = document.getElementById("continuarPista4");
const abrirPista4 = document.getElementById("abrirPista4");

if (continuarPista4 && tarjetaPista4) {
    continuarPista4.addEventListener("click", () => {
        tarjetaPista4.hidden = true;

        if (abrirPista4) {
            abrirPista4.hidden = false;
        }
    });
}

if (abrirPista4 && tarjetaPista4) {
    abrirPista4.addEventListener("click", () => {
        tarjetaPista4.hidden = false;
    });
}

