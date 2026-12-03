// ==========================================
// MEXIAVENTURA - NIVEL 5
// SISTEMA DE MOVIMIENTO DE PERSONAJES
// ==========================================

// PERSONAJES DE LA TRIPLE ALIANZA

const personajesAliados = [
    document.getElementById("arquero"),
    document.getElementById("guerreroAguila"),
    document.getElementById("ingeniero")
];

// PERSONAJES DE AZCAPOTZALCO

const personajesEnemigos = [
    document.getElementById("enemigoUno"),
    document.getElementById("enemigoDos"),
    document.getElementById("enemigoTres")
];

// CONTADORES DE ATAQUE

let turnoAliado = 0;
let turnoEnemigo = 0;

// PERSONAJE QUE SE ENCUENTRA ADELANTADO

let personajeEnMovimiento = null;

// ==========================================
// FUNCIÓN PARA AVANZAR UN PERSONAJE
// ==========================================

function avanzarPersonaje(esCorrecta) {

    // Evitar otro movimiento mientras uno sigue adelante
    if (personajeEnMovimiento !== null) return;

    let personaje;

    if (esCorrecta) {

        // Avanza un personaje de la Triple Alianza
        personaje = personajesAliados[turnoAliado];

        turnoAliado = (turnoAliado + 1) % personajesAliados.length;

    } else {

        // Avanza un enemigo de Azcapotzalco
        personaje = personajesEnemigos[turnoEnemigo];

        turnoEnemigo = (turnoEnemigo + 1) % personajesEnemigos.length;
    }

    if (!personaje) return;

    personaje.classList.add("avanzar");

    personajeEnMovimiento = personaje;
}

// ==========================================
// FUNCIÓN PARA REGRESAR AL CAMPAMENTO
// ==========================================

function regresarPersonaje() {

    if (personajeEnMovimiento === null) return;

    personajeEnMovimiento.classList.remove("avanzar");

    personajeEnMovimiento = null;
}