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

// Control de música de batalla
let musicaIniciada = false;

// ==========================================
// SISTEMA DE VIDA DE LOS EJÉRCITOS
// ==========================================

let vidaAliados = 100;
let vidaEnemigo = 100;

const vidaMaxima = 100;

function actualizarVida(esCorrecta) {

    if (esCorrecta) {

        // La Triple Alianza daña a Azcapotzalco
        vidaEnemigo = Math.max(0, vidaEnemigo - 10);

    } else {

        // Azcapotzalco daña a la Triple Alianza
        vidaAliados = Math.max(0, vidaAliados - 10);

    }

    // Actualizar barra de vida de los aliados
    document.getElementById("vidaAliados").style.width =
        `${(vidaAliados / vidaMaxima) * 100}%`;

    document.getElementById("textoVidaAliados").textContent =
        `${vidaAliados} / ${vidaMaxima}`;

    // Actualizar barra de vida del enemigo
    document.getElementById("vidaEnemigo").style.width =
        `${(vidaEnemigo / vidaMaxima) * 100}%`;

    document.getElementById("textoVidaEnemigo").textContent =
        `${vidaEnemigo} / ${vidaMaxima} · Resistencia`;

}

// ==========================================
// FINALIZAR BATALLA
// ==========================================

function finalizarBatalla(motivo) {

    if (batallaTerminada) return;

    batallaTerminada = true;

    const pantalla = document.getElementById("pantallaResultado");
    const titulo = document.getElementById("tituloResultado");
    const mensaje = document.getElementById("mensajeResultado");
    const resultadoAliados = document.getElementById("resultadoAliados");
    const resultadoEnemigo = document.getElementById("resultadoEnemigo");
    const botonRevancha = document.getElementById("botonRevancha");
    const botonVolverMapa = document.getElementById("botonVolverMapa");
    botonVolverMapa.hidden = false;

    // Mostrar las vidas finales
    resultadoAliados.textContent = `${vidaAliados} VIDAS`;
    resultadoEnemigo.textContent = `${vidaEnemigo} VIDAS`;

    // Ocultar el botón de continuar
    botonSiguiente.hidden = true;

    // Bloquear las opciones
    opcionesRespuesta.forEach(opcion => {
        opcion.disabled = true;
    });

    // Determinar el resultado
    if (vidaAliados <= 0) {

        titulo.textContent = "¡AZCAPOTZALCO HA VENCIDO!";
        mensaje.textContent = "La Triple Alianza ha sido derrotada. El asedio ha terminado.";

    } else if (vidaEnemigo <= 0) {

        titulo.textContent = "¡VICTORIA DE LA TRIPLE ALIANZA!";
        mensaje.textContent = "Azcapotzalco ha caído ante la fuerza de la alianza.";

    } else if (vidaAliados > vidaEnemigo) {

        titulo.textContent = "¡VICTORIA DE LA TRIPLE ALIANZA!";
        mensaje.textContent = "La Triple Alianza ha conseguido imponerse en el asedio.";

    } else if (vidaEnemigo > vidaAliados) {

        titulo.textContent = "¡AZCAPOTZALCO HA VENCIDO!";
        mensaje.textContent = "Azcapotzalco terminó la batalla con mayor resistencia.";

    } else {

    titulo.textContent = "¡LA BATALLA HA TERMINADO EN EMPATE!";

    if (!esRevancha) {

        mensaje.textContent =
            "Ambos ejércitos conservan la misma vida. ¡Es hora de una revancha!";

        botonRevancha.hidden = false;

    } else {

        mensaje.textContent =
            "¡Ningún ejército logró imponerse! La batalla termina en empate definitivo.";

        botonRevancha.hidden = true;

    }
}

    // Mostrar pantalla final
    pantalla.hidden = false;
}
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

    // ==========================================
    // REPRODUCIR SONIDO DEL PERSONAJE
    // ==========================================

    let sonidoAtaque;

    // Identificar qué personaje está atacando
    if (personaje.id === "arquero") {
        sonidoAtaque = document.getElementById("sonidoArquero");
    }

    else if (personaje.id === "guerreroAguila") {
        sonidoAtaque = document.getElementById("sonidoGuerrero");
    }

    else if (personaje.id === "ingeniero") {
        sonidoAtaque = document.getElementById("sonidoIngeniero");
    }

    else if (
        personaje.id === "enemigoUno" ||
        personaje.id === "enemigoDos" ||
        personaje.id === "enemigoTres"
    ) {
        sonidoAtaque = document.getElementById("sonidoEnemigo");
    }

    // Reproducir sonido
    if (sonidoAtaque) {
        sonidoAtaque.currentTime = 0;
        sonidoAtaque.play();
    }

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
let batallaTerminada = false;

// ==========================================
// BANCO DE PREGUNTAS - NIVEL 5
// ==========================================

const preguntas = [

    // ETAPA 1: EL NACIMIENTO DE LA ALIANZA

    {
        etapa: 1,
        dificultad: "Fácil",
        pregunta: "Tres ciudades quieren unirse para ser más fuertes. ¿Qué deberían hacer?",
        opciones: {
            A: "Competir entre ellas.",
            B: "Trabajar juntas y apoyarse.",
            C: "Separarse.",
            D: "Atacarse entre sí."
        },
        correcta: "B"
    },

    {
        etapa: 1,
        dificultad: "Fácil",
        pregunta: "¿Cuál de estas ciudades NO pertenecía a la Triple Alianza?",
        opciones: {
            A: "Tenochtitlan.",
            B: "Texcoco.",
            C: "Tlacopan.",
            D: "Cholula."
        },
        correcta: "D"
    },

    {
        etapa: 1,
        dificultad: "Fácil",
        pregunta: "Si Tenochtitlan, Texcoco y Tlacopan unieron sus fuerzas, ¿qué ventaja obtuvieron?",
        opciones: {
            A: "Tener más apoyo para defenderse y luchar.",
            B: "Perder sus territorios.",
            C: "Quedarse sin gobernantes.",
            D: "Dejar de comerciar."
        },
        correcta: "A"
    },

    {
        etapa: 1,
        dificultad: "Fácil",
        pregunta: "¿Qué significa formar una alianza?",
        opciones: {
            A: "Conquistar a todos los pueblos.",
            B: "Separarse de otras ciudades.",
            C: "Unirse para alcanzar objetivos en común.",
            D: "Evitar cualquier colaboración."
        },
        correcta: "C"
    },

    // ETAPA 2: LA ESTRATEGIA CONTRA LOS TEPANECAS

    {
        etapa: 2,
        dificultad: "Intermedia",
        pregunta: "Los tepanecas tenían un gran poder sobre otras ciudades. ¿Qué podían hacer sus adversarios para enfrentarlos?",
        opciones: {
            A: "Atacar sin ningún plan.",
            B: "Unir sus ejércitos y organizarse.",
            C: "Abandonar sus ciudades.",
            D: "Pelear entre ellos."
        },
        correcta: "B"
    },

    {
        etapa: 2,
        dificultad: "Intermedia",
        pregunta: "Si una ciudad tiene pocos guerreros y otra tiene muchos, ¿qué ventaja tienen al unir sus ejércitos?",
        opciones: {
            A: "Se debilitan automáticamente.",
            B: "Pierden sus armas.",
            C: "Tienen menos posibilidades de defenderse.",
            D: "Pueden reunir más guerreros para luchar."
        },
        correcta: "D"
    },

    {
        etapa: 2,
        dificultad: "Intermedia",
        pregunta: "¿Por qué era importante planear antes de atacar Azcapotzalco?",
        opciones: {
            A: "Para evitar actuar sin organización y aprovechar mejor sus fuerzas.",
            B: "Para permitir que el enemigo eligiera la estrategia.",
            C: "Para dividir a los aliados.",
            D: "Para abandonar la batalla."
        },
        correcta: "A"
    },

    {
        etapa: 2,
        dificultad: "Intermedia",
        pregunta: "Imagina que dos aliados atacan por separado y el enemigo puede derrotarlos uno por uno. ¿Qué sería mejor hacer?",
        opciones: {
            A: "Dejar de colaborar.",
            B: "Dividir todavía más sus fuerzas.",
            C: "Coordinar sus movimientos y luchar unidos.",
            D: "Entregar sus territorios."
        },
        correcta: "C"
    },

    // ETAPA 3: LA CAÍDA DE AZCAPOTZALCO

    {
        etapa: 3,
        dificultad: "Avanzada",
        pregunta: "La Triple Alianza logró derrotar a Azcapotzalco. ¿Qué ocurrió después?",
        opciones: {
            A: "Los tepanecas dominaron a sus vencedores.",
            B: "La Triple Alianza fortaleció su poder.",
            C: "Tenochtitlan desapareció.",
            D: "Las tres ciudades se separaron inmediatamente."
        },
        correcta: "B"
    },

    {
        etapa: 3,
        dificultad: "Avanzada",
        pregunta: "Si tres ciudades vencen a un enemigo poderoso gracias a su unión, ¿qué enseñanza deja este acontecimiento?",
        opciones: {
            A: "Que trabajar juntos siempre es una desventaja.",
            B: "Que la organización no es importante.",
            C: "Que la cooperación puede ayudar a superar grandes desafíos.",
            D: "Que es mejor actuar sin pensar."
        },
        correcta: "C"
    },

    {
        etapa: 3,
        dificultad: "Avanzada",
        pregunta: "¿Cuál de estas opciones representa una consecuencia de la derrota de Azcapotzalco?",
        opciones: {
            A: "El crecimiento de la influencia de la Triple Alianza.",
            B: "La desaparición de todas las ciudades.",
            C: "La fundación de Tenochtitlan.",
            D: "El inicio de la cultura olmeca."
        },
        correcta: "A"
    },

    {
        etapa: 3,
        dificultad: "Avanzada",
        pregunta: "Si la Triple Alianza no hubiera unido sus fuerzas, ¿qué habría sido más difícil?",
        opciones: {
            A: "Construir viviendas.",
            B: "Cultivar alimentos.",
            C: "Hablar diferentes lenguas.",
            D: "Enfrentar el poder militar de Azcapotzalco."
        },
        correcta: "D"
    }

];

// ==========================================
// BANCO DE PREGUNTAS - REVANCHA
// ==========================================

const preguntasRevancha = [

    {
        etapa: 1,
        dificultad: "Revancha",
        pregunta: "Si dos equipos tienen la misma fuerza, ¿qué puede ayudar a uno a ganar?",
        opciones: {
            A: "La organización y una buena estrategia.",
            B: "Dejar de colaborar.",
            C: "No prepararse.",
            D: "Separar a sus guerreros."
        },
        correcta: "A"
    },

    {
        etapa: 1,
        dificultad: "Revancha",
        pregunta: "¿Qué ciudad fue una de las integrantes de la Triple Alianza?",
        opciones: {
            A: "Cholula.",
            B: "Tlacopan.",
            C: "Cempoala.",
            D: "Tula."
        },
        correcta: "B"
    },

    {
        etapa: 2,
        dificultad: "Revancha",
        pregunta: "Si un ejército está en desventaja, ¿qué sería más conveniente?",
        opciones: {
            A: "Actuar sin pensar.",
            B: "Abandonar a sus aliados.",
            C: "Organizar sus fuerzas y planear sus movimientos.",
            D: "Dividir sus tropas."
        },
        correcta: "C"
    },

    {
        etapa: 2,
        dificultad: "Revancha",
        pregunta: "¿Qué ventaja ofrece una alianza entre varias ciudades?",
        opciones: {
            A: "Cada ciudad lucha por separado.",
            B: "Se eliminan todos los conflictos.",
            C: "Pierden sus recursos.",
            D: "Pueden unir sus recursos y fuerzas."
        },
        correcta: "D"
    },

    {
        etapa: 3,
        dificultad: "Revancha",
        pregunta: "¿Qué acontecimiento fortaleció el poder de Tenochtitlan y sus aliados?",
        opciones: {
            A: "La derrota de Azcapotzalco.",
            B: "La caída de los olmecas.",
            C: "La fundación de Cholula.",
            D: "La llegada de los españoles."
        },
        correcta: "A"
    },

    {
        etapa: 3,
        dificultad: "Revancha",
        pregunta: "¿Qué enseñanza representa la formación de la Triple Alianza?",
        opciones: {
            A: "Que competir siempre es mejor.",
            B: "Que la unión y la cooperación pueden dar fuerza.",
            C: "Que es mejor evitar los acuerdos.",
            D: "Que ninguna ciudad necesita aliados."
        },
        correcta: "B"
    }

];

// Banco de preguntas que se utilizará actualmente
let preguntasActuales = preguntas;

// Identificar si estamos en la revancha
let esRevancha = false;
// Pregunta que se está mostrando
let preguntaActual = 0;

function mostrarPregunta() {

    const pregunta = preguntasActuales[preguntaActual];

    // Número de pregunta
    document.getElementById("numeroPregunta").textContent =
    preguntaActual + 1;

    // Dificultad
    document.getElementById("dificultadPregunta").textContent =
        pregunta.dificultad;

    // Enunciado
    document.getElementById("pregunta").textContent =
        pregunta.pregunta;

    // Actualizar las cuatro opciones
    opcionesRespuesta.forEach(opcion => {

        const letra = opcion.dataset.opcion;

        const textos = opcion.querySelectorAll("span");

        textos[1].textContent = pregunta.opciones[letra];

    });
    // Actualizar la etapa correspondiente
    actualizarEtapa();
}

// ==========================================
// ACTUALIZAR ETAPA DE LA BATALLA
// ==========================================

function actualizarEtapa() {

    const etapaActual = preguntasActuales[preguntaActual].etapa;

    // Identificar las tres etapas
    const etapas = [
        document.getElementById("etapaUno"),
        document.getElementById("etapaDos"),
        document.getElementById("etapaTres")
    ];

    // Actualizar cuál etapa está activa
    etapas.forEach((etapa, indice) => {

        etapa.classList.remove("activa", "completada");

        if (indice + 1 < etapaActual) {
            etapa.classList.add("completada");
        }

        if (indice + 1 === etapaActual) {
            etapa.classList.add("activa");
        }

    });

}


// ==========================================
// COMPROBAR RESPUESTA
// ==========================================


function comprobarRespuesta(opcionElegida) {

    if (preguntaRespondida) return;

    preguntaRespondida = true;

    // ==========================================
    // INICIAR MÚSICA DE BATALLA
    // ==========================================

    if (!musicaIniciada) {

        const musica = document.getElementById("musicaBatalla");

        if (musica) {
            musica.volume = 0.35;
            musica.play();
            musicaIniciada = true;
        }

    }

    // Obtener la respuesta correcta de la pregunta actual
    const respuestaCorrecta = preguntasActuales[preguntaActual].correcta;

    const esCorrecta = opcionElegida === respuestaCorrecta;

    // Quitar colores anteriores
    opcionesRespuesta.forEach(opcion => {
        opcion.classList.remove("correcta", "incorrecta");
        opcion.disabled = true;
    });

    // Identificar la opción seleccionada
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

    // Actualizar la vida de los ejércitos
    actualizarVida(esCorrecta);

    // Comprobar si algún ejército llegó a cero
    if (vidaAliados <= 0 || vidaEnemigo <= 0) {
        finalizarBatalla("vida");
        return;
}
    // Mostrar el botón para continuar
    botonSiguiente.hidden = false;
}

// ==========================================
// CONTINUAR A LA SIGUIENTE PREGUNTA
// ==========================================

botonSiguiente.addEventListener("click", () => {

    // Regresar al campamento al personaje adelantado
    regresarPersonaje();

    // Preparar la siguiente pregunta
    preguntaActual++;

    // Si todavía hay preguntas
    if (preguntaActual < preguntasActuales.length) {

        preguntaRespondida = false;

        opcionesRespuesta.forEach(opcion => {
            opcion.disabled = false;
            opcion.classList.remove("correcta", "incorrecta");
        });

        botonSiguiente.hidden = true;

        // Mostrar la nueva pregunta
        mostrarPregunta();

    } else {

    // Se completaron las 12 preguntas
    finalizarBatalla("preguntas");

    }

});

// Mostrar la primera pregunta al iniciar el nivel
mostrarPregunta();
// ==========================================
// DETECTAR CUANDO EL JUGADOR ELIGE UNA OPCIÓN
// ==========================================

opcionesRespuesta.forEach(opcion => {

    opcion.addEventListener("click", () => {

        const opcionElegida = opcion.dataset.opcion;

        comprobarRespuesta(opcionElegida);

    });

});
// ==========================================
// INICIAR REVANCHA
// ==========================================

botonRevancha.addEventListener("click", () => {

    // Activar modo revancha
    esRevancha = true;

    // Cambiar al banco de 6 preguntas
    preguntasActuales = preguntasRevancha;

    // Reiniciar el contador de preguntas
    preguntaActual = 0;

    // Permitir que continúe la batalla
    batallaTerminada = false;
    preguntaRespondida = false;

    // Cerrar pantalla de resultados
    document.getElementById("pantallaResultado").hidden = true;

    // Ocultar botón de revancha
    botonRevancha.hidden = true;

    // Preparar las opciones
    opcionesRespuesta.forEach(opcion => {

        opcion.disabled = false;

        opcion.classList.remove("correcta", "incorrecta");

    });

    // Ocultar botón siguiente
    botonSiguiente.hidden = true;

    // Mostrar primera pregunta de revancha
    mostrarPregunta();

});
// ==========================================
// VOLVER AL MAPA DESDE RESULTADOS
// ==========================================

const botonVolverMapa = document.getElementById("botonVolverMapa");

if (botonVolverMapa) {

    botonVolverMapa.addEventListener("click", () => {

        sessionStorage.setItem("regresarAlMapa", "true");

        window.location.href = "../../Index.html";

    });

}