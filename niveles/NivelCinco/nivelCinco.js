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

// ==========================================
// CONEXIÓN CON LAS RESPUESTAS
// ==========================================

const opcionesRespuesta = document.querySelectorAll(".opcion");
const botonSiguiente = document.getElementById("botonSiguiente");

let preguntaRespondida = false;


// ==========================================
// COMPROBAR RESPUESTA
// ==========================================

function comprobarRespuesta(opcionElegida, respuestaCorrecta) {

    if (preguntaRespondida) return;

    preguntaRespondida = true;

    const esCorrecta = opcionElegida === respuestaCorrecta;

    // Quitar colores anteriores
    opcionesRespuesta.forEach(opcion => {
        opcion.classList.remove("correcta", "incorrecta");
        opcion.disabled = true;
    });

    // Marcar la respuesta seleccionada
    const seleccionada = document.querySelector(
        `.opcion[data-opcion="${opcionElegida}"]`
    );

    if (esCorrecta) {
        seleccionada.classList.add("correcta");
    } else {
        seleccionada.classList.add("incorrecta");

        // Mostrar también la respuesta correcta
        const correcta = document.querySelector(
            `.opcion[data-opcion="${respuestaCorrecta}"]`
        );

        correcta.classList.add("correcta");
    }

    // Avanzar al personaje correspondiente
    avanzarPersonaje(esCorrecta);

    // Mostrar el botón para continuar
    botonSiguiente.hidden = false;
}


// ==========================================
// CONTINUAR A LA SIGUIENTE PREGUNTA
// ==========================================

botonSiguiente.addEventListener("click", () => {

    regresarPersonaje();

    preguntaRespondida = false;

    opcionesRespuesta.forEach(opcion => {
        opcion.disabled = false;
        opcion.classList.remove("correcta", "incorrecta");
    });

    botonSiguiente.hidden = true;
});

// ==========================================
// DETECTAR CUANDO EL JUGADOR ELIGE UNA OPCIÓN
// ==========================================

opcionesRespuesta.forEach(opcion => {

    opcion.addEventListener("click", () => {

        const opcionElegida = opcion.dataset.opcion;

        // Por ahora utilizaremos una respuesta de prueba
        comprobarRespuesta(opcionElegida, "B");

    });

});
