 // ==========================================
 // 1. MENÚ Y BIENVENIDA CINEMATOGRÁFICA
 // ==========================================

 let narracionIntro = null;
 function iniciarJuego() {
    // LÍNEA DE SEGURIDAD: Asegurar que la ventana de salir esté cerrada al iniciar
    const ventana = document.getElementById("ventanaSalir");
    if (ventana) {
        ventana.style.display = "none";
    }
     const pantallaInicio = document.getElementById("pantallaInicio");
     const bienvenida = document.getElementById("escenaBienvenida");
     const texto = document.getElementById("textoNarracion");
     const botonExplorar = document.getElementById("botonExplorar");
     const botonOmitir = document.getElementById("botonOmitirIntro");

// Ocultar el menú y mostrar la bienvenida original
pantallaInicio.style.display = "none";
bienvenida.style.display = "flex";

// Ocultar continuar mientras habla, pero dejar visible omitir
if (botonExplorar) botonExplorar.style.display = "none";
if (botonOmitir) botonOmitir.style.display = "inline-block";
    
  // Mostrar el texto original de la bienvenida
  texto.textContent = "Prepárate para viajar al pasado, descubrir las grandes civilizaciones de México y conocer los acontecimientos que marcaron nuestra historia. ¿Estás listo para comenzar esta aventura?";


const vozPersonaje = document.getElementById("vozPersonaje");
const videoBienvenida = document.getElementById("videoBienvenida");
const personajeIntro = document.getElementById("personajeIntro");

// Mostrar el video y ocultar la imagen fija
if (videoBienvenida) {
    videoBienvenida.style.display = "block";
    videoBienvenida.loop = false;
    videoBienvenida.muted = true;
}

if (personajeIntro) {
    personajeIntro.style.display = "none";
}

// Preparar y reproducir la voz
if (vozPersonaje) {
    vozPersonaje.pause();
    vozPersonaje.currentTime = 0;

    
vozPersonaje.onended = function () {
    if (videoBienvenida) {
        videoBienvenida.pause();
    }

    if (botonExplorar) {
        botonExplorar.style.display = "inline-block";
    }
};


    // Reproducir el video mientras habla el personaje
    if (videoBienvenida) {
        videoBienvenida.currentTime = 0;

        videoBienvenida.play().catch(function (error) {
            console.error("No se pudo reproducir el video:", error);
        });
    }

    // La voz sigue siendo el audio principal
    vozPersonaje.play().catch(function (error) {
        console.error("No se pudo reproducir la voz:", error);

        if (videoBienvenida) {
            videoBienvenida.pause();
        }

        if (botonExplorar) {
            botonExplorar.style.display = "inline-block";
        }
    });
} else {
    console.error("No se encontró el audio vozPersonaje.");

    if (botonExplorar) {
        botonExplorar.style.display = "inline-block";
    }
}

     // Animar la aparición de la escena y del personaje
     if (typeof gsap !== "undefined") {
         gsap.fromTo(".contenido-bienvenida",
             { opacity: 0 },
             { opacity: 1, duration: 1.2 }
         );

         gsap.fromTo("#personaje-bienvenida",
             { opacity: 0, x: -100, scale: 0.85 },
             { opacity: 1, x: 0, scale: 1, duration: 1.3, delay: 0.3 }
         );

         gsap.fromTo(".dialogo-bienvenida",
             { opacity: 0, y: 25 },
             { opacity: 1, y: 0, duration: 1, delay: 0.6 }
         );
     }

 }

 // Omitir la narración y mostrar el botón para continuar
 const botonOmitirIntro = document.getElementById("botonOmitirIntro");
 const botonExplorarIntro = document.getElementById("botonExplorar");

 if (botonOmitirIntro) {
     botonOmitirIntro.addEventListener("click", function () {
        
        const voz = document.getElementById("vozPersonaje");

if (voz) {
    voz.pause();
    voz.currentTime = 0;
}
const video = document.getElementById("videoBienvenida");

if (video) {
    video.pause();
    video.currentTime = 0;
}
         if (botonExplorarIntro) {
             botonExplorarIntro.style.display = "inline-block";
         }
     });
 }

// ==========================================
// 2. EFECTO DE PARTÍCULAS AL HACER CLIC
// ==========================================
document.addEventListener("click", function(event) {
    // Solo generar particulas en la pantalla de inicio
    const pantallaInicio = document.getElementById("pantallaInicio");
    if (pantallaInicio.style.display === "none") return;

    const figuras = ["✦", "✧", "◇", "◆", "⬡", "❖", "◈", "☽", "◉"];
    for (let i = 0; i < 7; i++) {
        const decoracion = document.createElement("div");
        decoracion.classList.add("decoracion");
        
        const figuraAleatoria = figuras[Math.floor(Math.random() * figuras.length)];
        decoracion.textContent = figuraAleatoria;

        const movimientoX = (Math.random() - 0.5) * 160;
        const movimientoY = (Math.random() - 0.5) * 120;

        decoracion.style.setProperty("--movimiento-x", movimientoX + "px");
        decoracion.style.setProperty("--movimiento-y", movimientoY + "px");
        decoracion.style.left = event.clientX + movimientoX + "px";
        decoracion.style.top = event.clientY + movimientoY + "px";

        document.getElementById("decoraciones").appendChild(decoracion);

        setTimeout(function() {
            decoracion.remove();
        }, 1800);
    }
});


// ==========================================
// 3. INFORMACIÓN DE LOS NIVELES
// ==========================================

const niveles = {
    1: {
        titulo: "El auge de la cultura olmeca",
        fecha: "1200–400 a.n.e.(fecha aproximada)",
        texto: "Los olmecas construyeron centros ceremoniales, cultivaron maíz y crearon esculturas monumentales incluidas las famosas cabezas colosales. Su cultura influyó en otros pueblos mesoamericanos.",
        factTitle: "✦ DATO LEGENDARIO ✦",
        dato: "Son considerados una de las primeras grandes civilizaciones mesoamericanas.",
        imagen: "img/olmeca.png"
    },
    2: {
        titulo: "El esplendor de Teotihuacán",
        fecha: "100–650 d.n.e.(fecha aproximado)",
        texto: "Teotihuacán fue una gran ciudad con impresionantes pirámides, barrios organizados y extensas redes comerciales que conectaban distintas regiones.",
        factTitle: "✦ DATO LEGENDARIO ✦",
        dato: "Su nombre en náhuatl suele interpretarse como <<Lugar donde fueron hechos los dioses>>.",
        imagen: "img/teoticuacán.png"
    },
    3: {
        titulo: "La transformación de las ciudades mayas",
        fecha: "800–900 d.n.e.",
        texto: "Numerosas ciudades mayas de las tierras bajas del sur perdieron población y poder. Las sequías, los conflictos y otros factores contribuyeron a estos cambios.",
        factTitle: "✦ DATO LEGENDARIO ✦",
        dato: "La civilización maya no desapareció: sus pueblos y culturas continúan vivos.",
        imagen: "img/maya.png"
    },
    4: {
        titulo: "La fundación de Tenochtitlan",
        fecha: "1325 d.n.e.(fecha tradicional)",
        texto: "Los mexicas fundaron México-Tenochtitlan en un islote del lago de Texcoco. La tradición relata la señal de un águila sobre un nopal como símbolo de su destino.",
        factTitle: "✦ DATO LEGENDARIO ✦",
        dato: "La ciudad se convirtió en un importante centro político y económico de un poderoso imperio.",
        imagen: "img/fundación.png"
    },
    5: {
        titulo: "La Triple Alianza",
        fecha: "1428 d.n.e.",
        texto: "Tenochtitlán, Texcoco y Tlacopan formaron una alianza política y militar que cambió el rumbo de Mesoamérica. Juntos derrotaron a Azcapotzalco y comenzaron a expandir su influencia sobre numerosos pueblos.",
        factTitle: "✦ DATO LEGENDARIO ✦",
        dato: "Aunque las tres ciudades formaban una alianza, Tenochtitlán llegó a ejercer una posición dominante.",
        imagen: "img/Talianza.png"
        
    },
    7: {
        titulo: "La alianza de Tlaxcala",
        fecha: "Septiembre de 1519",
        texto: "Tras enfrentamientos con los españoles, los tlaxcaltecas establecieron una alianza con Hernán Cortés y participaron en las campañas contra los mexicas.",
        factTitle: "✦ CLAVE HISTÓRICA ✦",
        dato: "La Conquista involucró alianzas indígenas, rivalidades políticas y diversos intereses.",
        imagen: "img/alianza.png"
    },
    8: {
        titulo: "El encuentro en Tenochtitlan",
        fecha: "8 de noviembre de 1519",
        texto: "Moctezuma Xocoyotzin recibió a Hernán Cortés en la capital mexica. El encuentro dio paso a una relación tensa que pronto se transformaría en conflicto.",
        factTitle: "✦ CLAVE HISTÓRICA ✦",
        dato: "Tenochtitlan impresionó por sus calzadas, canales y grandes construcciones.",
        imagen: "img/encuentro.png"
    },
    9: {
        titulo: "La matanza en el Templo Mayor",
        fecha: "Mayo de 1520",
        texto: "Durante la fiesta de Tóxcatl, las tropas de Pedro de Alvarado atacaron a participantes mexicas, provocando una grave crisis y aumentó la resistencia contra los españoles.",
        factTitle: "✦ CLAVE HISTÓRICA ✦",
        dato: "El ataque agravó el conflicto dentro de Tenochtitlan.",
        imagen: "img/matanza.png"
    },
    10: {
        titulo: "La Noche Triste",
        fecha: "30 de junio–1 de julio de 1520",
        texto: "Los españoles y sus aliados intentaron escapar de Tenochtitlan durante la noche, pero fueron descubiertos mientras cruzaban las calzadas y sufrieron grandes pérdidas.",
        factTitle: "✦ CLAVE HISTÓRICA ✦",
        dato: "Cuitláhuac asumió el liderazgo mexica tras la muerte de Moctezuma.",
        imagen:"img/nochetriste.png"
    },
    11: {
        titulo: "La caída de Tenochtitlan",
        fecha: "13 de agosto de 1521",
        texto: "Después de un asedio por tierra y agua, las fuerzas españolas y sus aliados indígenas conquistaron Tenochtitlan. Las epidemias, la falta de alimentos y los combates contribuyeron a la caída. Cuauhtémoc fue capturado.",
        factTitle: "✦ FINAL DE CAMPAÑA ✦",
        dato: "La caída de Tenochtitlan puso fin al Imperio Mexica e inició la colonización española, transformando radicalmente la región.",
        imagen: "img/Caída.png"
    }
};




// ==========================================
// 4. FUNCIONES PARA EL MODAL
// ==========================================
function abrirNivel(numero) {

    // Si se presiona la estrella del bonus
    if (numero === 6) {
        window.location.href = "Niveles/Bonus/Index.html";
        return;
    }

    const nivel = niveles[numero];
    if (!nivel) return;

    window.nivelSeleccionado = numero;

    document.getElementById("tituloNivel").textContent = nivel.titulo;
    document.getElementById("fechaNivel").textContent = nivel.fecha;
    document.getElementById("textoNivel").textContent = nivel.texto;
    document.getElementById("datoNivel").textContent = nivel.dato;
    document.getElementById("tituloFact").textContent =
        nivel.factTitle || "✦ DATO HISTÓRICO ✦";

    const imgNivel = document.getElementById("imagenNivel");

    if (imgNivel) {
        imgNivel.src = nivel.imagen || "";
    }

    document.getElementById("modal").classList.add("activo");
}

function cerrarNivel() {
    document.getElementById("modal").classList.remove("activo");
}

// CERRAR AL HACER CLIC FUERA
const modalNivel = document.getElementById("modal");
if (modalNivel) {
    modalNivel.addEventListener("click", function(event) {
        if (event.target === this) {
            cerrarNivel();
        }
    });
}

 // ==========================================
 // 5. CONTROL DE SALIDA Y VIDEO FINAL
 // ==========================================

const botonSalir = document.getElementById("botonSalir");
const ventanaSalir = document.getElementById("ventanaSalir");
const botonQuedarse = document.getElementById("botonQuedarse");
const confirmarSalir = document.getElementById("confirmarSalir");

const escenaDespedida = document.getElementById("escenaDespedida");
const videoFinal = document.getElementById("videoDespedidaPablito");

// Abrir la ventana de confirmación
if (botonSalir && ventanaSalir) {
    botonSalir.addEventListener("click", function(event) {
        event.stopPropagation();
        ventanaSalir.style.display = "flex";
    });
}

// Cerrar la confirmación y continuar jugando
if (botonQuedarse && ventanaSalir) {
    botonQuedarse.addEventListener("click", function() {
        ventanaSalir.style.display = "none";
    });
}

// Confirmar salida y reproducir únicamente el video final
if (confirmarSalir && ventanaSalir && escenaDespedida && videoFinal) {
    confirmarSalir.addEventListener("click", async function() {
        detenerTodaLaMusica();

        // Cerrar la ventana de confirmación
        ventanaSalir.style.display = "none";

        // Ocultar las pantallas del juego
        const elementosOcultar = [
            "pantallaInicio",
            "escenaBienvenida",
            "pantallaMapa"
        ];

        elementosOcultar.forEach(function(id) {
            const elemento = document.getElementById(id);
            if (elemento) {
                elemento.style.display = "none";
            }
        });

        // Detener el audio de bienvenida
        const vozBienvenida = document.getElementById("vozPersonaje");
        if (vozBienvenida) {
            vozBienvenida.pause();
            vozBienvenida.currentTime = 0;
        }
        // Detener la música y los audios del juego
        document.querySelectorAll("audio").forEach(function(audio) {
            audio.pause();
            audio.currentTime = 0;
        });

        // Detener los videos anteriores, excepto la despedida
        document.querySelectorAll("video").forEach(function(video) {
            if (video.id !== "videoDespedidaPablito") {
                video.pause();
                video.currentTime = 0;
            }
        });

        // Cancelar cualquier voz del navegador
        if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
        }

        // Mostrar únicamente la escena del video
        escenaDespedida.style.display = "flex";
        escenaDespedida.style.opacity = "1";

        // Preparar el video desde el principio
        videoFinal.pause();
        videoFinal.currentTime = 0;
        videoFinal.loop = false;
        videoFinal.controls = false;
        videoFinal.muted = false;
        videoFinal.playsInline = true;
        videoFinal.style.display = "block";

        // Reproducir la despedida
        try {
            await videoFinal.play();
        } catch (error) {
            console.error("No se pudo reproducir el video final:", error);
        }
    });
}

// ==========================================
// 6. EFECTO CANVAS DE HOJAS VERDES CAYENDO
// ==========================================
let canvasHojas = null;
let ctxHojas = null;
let widthHojas = 0, heightHojas = 0;
let arrayHojas = [];
const cantidadHojas = 30; // Cantidad de hojas en pantalla

// Paleta de tonos verdes mesoamericanos
const coloresHojasVerdes = ['#2e8b57', '#228b22', '#32cd32', '#10b981', '#006400'];

function initHojasCanvas() {
    canvasHojas = document.getElementById('leaf-canvas');
    if (!canvasHojas) return;

    ctxHojas = canvasHojas.getContext('2d');
    const contenedor = document.getElementById('pantallaMapa');
    
    widthHojas = contenedor ? contenedor.clientWidth : window.innerWidth;
    heightHojas = contenedor ? contenedor.clientHeight : window.innerHeight;
    
    canvasHojas.width = widthHojas;
    canvasHojas.height = heightHojas;
    arrayHojas = [];

    for (let i = 0; i < cantidadHojas; i++) {
        arrayHojas.push({
            x: Math.random() * widthHojas,
            y: Math.random() * heightHojas - heightHojas,
            size: Math.random() * 12 + 8,
            color: coloresHojasVerdes[Math.floor(Math.random() * coloresHojasVerdes.length)],
            speedY: Math.random() * 3 + 2,
            speedX: Math.random() * 1.5 - 0.75,
            rotation: Math.random() * 360,
            rotationSpeed: Math.random() * 1.5 - 0.75,
            oscillation: Math.random() * 0.02 + 0.01,
            phase: Math.random() * Math.PI * 2
        });
    }
}

function dibujaHoja(l) {
    if (!ctxHojas) return;
    ctxHojas.save();
    const currentX = l.x + Math.sin(l.phase) * 25;
    ctxHojas.translate(currentX, l.y);
    ctxHojas.rotate(l.rotation * Math.PI / 180);

    ctxHojas.fillStyle = l.color;
    ctxHojas.beginPath();
    ctxHojas.moveTo(0, 0);
    ctxHojas.quadraticCurveTo(l.size, -l.size, 0, -l.size * 2);
    ctxHojas.quadraticCurveTo(-l.size, -l.size, 0, 0);
    ctxHojas.fill();

    ctxHojas.restore();
}

// Control para evitar animaciones duplicadas
let hojasAnimando = false;
let frameHojas = null;

// Iniciar animación de las hojas
function animarHojasCanvas() {

    // Si ya está funcionando, no crear otro ciclo
    if (hojasAnimando) return;

    if (!ctxHojas || !canvasHojas) return;

    hojasAnimando = true;

    function actualizarHojas() {

        if (!hojasAnimando) return;

        ctxHojas.clearRect(0, 0, widthHojas, heightHojas);

        arrayHojas.forEach(l => {

            l.y += l.speedY;
            l.x += l.speedX;
            l.rotation += l.rotationSpeed;
            l.phase += l.oscillation;

            if (l.y > heightHojas + 20) {
                l.y = -30;
                l.x = Math.random() * widthHojas;
            }

            dibujaHoja(l);
        });

        frameHojas = requestAnimationFrame(actualizarHojas);
    }

    actualizarHojas();
}

// Detener animación
function detenerHojasCanvas() {

    hojasAnimando = false;

    if (frameHojas !== null) {
        cancelAnimationFrame(frameHojas);
        frameHojas = null;
    }
}

window.addEventListener('resize', () => {
    if (canvasHojas && canvasHojas.offsetParent !== null) {
        initHojasCanvas();
    }
});
// ==========================================
// PASAR DE LA BIENVENIDA AL MAPA
// ==========================================

if (botonExplorarIntro) {

    botonExplorarIntro.addEventListener("click", function () {

        const voz = document.getElementById("vozPersonaje");

        // Detener la narración
        if (voz) {
            voz.pause();
            voz.currentTime = 0;
        }

        // Cancelar voces del navegador
        if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
        }

        const bienvenida = document.getElementById("escenaBienvenida");
        const mapa = document.getElementById("pantallaMapa");

        // Mostrar el mapa y activar las hojas
        function mostrarMapa() {

            bienvenida.style.display = "none";
            bienvenida.style.opacity = "1";

            mapa.style.display = "block";

            initHojasCanvas();
            animarHojasCanvas();

            if (typeof gsap !== "undefined") {
                gsap.fromTo(
                    mapa,
                    { opacity: 0 },
                    { opacity: 1, duration: 1 }
                );
            }
        }

        // Transición cinematográfica
        if (typeof gsap !== "undefined") {

            gsap.to(bienvenida, {
                opacity: 0,
                duration: 0.7,
                onComplete: mostrarMapa
            });

        } else {

            mostrarMapa();

        }

    });

}
    // ==========================================
// CONTROL DE LOS BOTONES FLOTANTES DEL MAPA
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    // 1. Botón Menú Principal (🏠)
    const btnMenuPrincipal = document.querySelector(".btn-inicio");
    if (btnMenuPrincipal) {
        btnMenuPrincipal.addEventListener("click", (e) => {
            e.preventDefault(); // Evita que salte como enlace vacío
            
            // Si ya tienes tu ventana de salida o quieres regresar directo al inicio:
            const pantallaMapa = document.getElementById("pantallaMapa");
            const pantallaInicio = document.getElementById("pantallaInicio");
            
            if (pantallaMapa) pantallaMapa.style.display = "none";
            if (pantallaInicio) pantallaInicio.style.display = "flex";
            
            // Reiniciar estado de música si lo deseas
            enPantallaInicio = true;
            reproducirMusicaActual();
        });
    }
// ==========================================
// CONTROL DE LA VENTANA DE AJUSTES
// ==========================================

const btnAjustesMenu = document.querySelector(".btn-ajustes");

if (btnAjustesMenu) {
    btnAjustesMenu.addEventListener("click", (e) => {
        e.preventDefault();

        const modal = document.getElementById("modalAjustes");
        const selectPistas = document.getElementById("selectPistas");

        // Sincronizar el selector con la pista actual
        if (selectPistas) {
            selectPistas.value = indicePistaActual;
        }


        // Abrir la ventana de ajustes

        if (modal) {
            modal.classList.add("activo");
        }
    });
}

    // 3. Botón Mis Logros (🏆)
    const btnLogros = document.querySelector(".btn-logros");
    if (btnLogros) {
        btnLogros.addEventListener("click", (e) => {
            e.preventDefault();
            
            // Aquí puedes programar que se abra una ventana con las estrellas acumuladas.
        });
    }
});
 // ==========================================
// 7. CINEMÁTICA Y ACCESO AL NIVEL 1
// ==========================================


function ajustarEscalaMapa() {
    const contenedor = document.getElementById("mapaProporcional");
    if (!contenedor) return; }

const botonIniciarOlmeca = document.getElementById("iniciar-neon");
const escenaVideoNivel1 = document.getElementById("escenaVideoNivel1");
const videoCinematicoNivel1 = document.getElementById("videoNivel1");

if (botonIniciarOlmeca) 

    botonIniciarOlmeca.addEventListener("click", async function () {
       
        // Comprobar qué nivel seleccionó el jugador
        const nivel = window.nivelSeleccionado;
        console.log("Nivel seleccionado:", nivel);

        // ACCESO DIRECTO AL NIVEL 5
        if (nivel === 4) {
           cerrarNivel();
            window.location.href = "Niveles/NivelCuatro/prueba3D.html";
            return;
           }
        if (nivel === 5) {

            // Cerrar la tarjeta del nivel
            cerrarNivel();

            // Ocultar el mapa
            document.getElementById("pantallaMapa").style.display = "none";

            // Mostrar las instrucciones del Nivel 5
            const instrucciones = document.getElementById("escenaInstruccionesNivel5");

            if (instrucciones) {
                instrucciones.style.display = "flex";
                instrucciones.style.opacity = "1";
                // Animación cinematográfica de las instrucciones
                if (typeof gsap !== "undefined") {

                    gsap.fromTo(".contenido-instrucciones-nivel5",
                        { opacity: 0 },
                        { opacity: 1, duration: 1.2 }
                    );

                    gsap.fromTo(".subtitulo-instrucciones-nivel5",
                        { opacity: 0, y: -25 },
                        { opacity: 1, y: 0, duration: 1, delay: 0.2 }
                    );

                    gsap.fromTo(".personaje-instrucciones-nivel5",
                        { opacity: 0, x: -100, scale: 0.85 },
                        { opacity: 1, x: 0, scale: 1, duration: 1.3, delay: 0.4 }
                    );

                    gsap.fromTo(".dialogo-instrucciones-nivel5",
                        { opacity: 0, y: 30 },
                        { opacity: 1, y: 0, duration: 1, delay: 0.8 }
                    );

                    gsap.fromTo(
                        ".boton-comenzar-nivel5, .boton-omitir-nivel5",
                        { opacity: 0, y: 20 },
                        { opacity: 1, y: 0, duration: 0.8, delay: 1.2, stagger: 0.2 }
                    );
                }
                iniciarVideosInstruccionesNivel5();
            } else {
                console.error("No se encontró la introducción del Nivel 5.");
            }

            return;
        }
    // ACCESO DIRECTO AL NIVEL 2
    if (nivel === 2) {
    cerrarNivel();

    window.location.href =
        "Niveldos/exploradores_teotihuacan_actualizado/index.html";

    return;
    }

    // ACCESO DIRECTO AL NIVEL 9 - LA NOCHE TRISTE
    if (nivel === 10) {
        cerrarNivel();

        window.location.href =
            "Niveles/NivelNueve/nivelNueve.html";

        return;
    }

        // Mantener el acceso actual al Nivel 1
        if (nivel !== 1) {
            alert("¡Este nivel estará disponible muy pronto!");
            return;
        }
 
        // Comprobar que existen los elementos de la cinemática
        if (!escenaVideoNivel1 || !videoCinematicoNivel1) {
            console.error("No se encontró el contenedor o el video.");
            return;
        }
        // Detener las hojas para liberar recursos durante el video
        detenerHojasCanvas();
        // Detener la música del mapa antes de iniciar la cinemática
        detenerTodaLaMusica();
        // Mostrar la escena de video
        escenaVideoNivel1.style.display = "flex";

        // Preparar el video
        videoCinematicoNivel1.pause();
        videoCinematicoNivel1.currentTime = 0;
        videoCinematicoNivel1.loop = false;

        // Cuando termine la cinemática, entrar al Nivel 1
        videoCinematicoNivel1.onended = function () {

    escenaVideoNivel1.style.display = "none";

    window.location.href = "Nivel3D/uno3d.html";


    };

        // Si el video falla
        videoCinematicoNivel1.onerror = function () {

            console.error("No se pudo cargar la cinemática.");

            escenaVideoNivel1.style.display = "none";

            document.getElementById("pantallaMapa").style.display = "block";

            alert("No se pudo cargar el video. Revisa su ubicación y formato.");
        };

        // Reproducir la cinemática
        try {

            await videoCinematicoNivel1.play();

        } catch (error) {

            console.error("Error al reproducir la cinemática:", error);

            escenaVideoNivel1.style.display = "none";

            document.getElementById("pantallaMapa").style.display = "block";

            alert("No se pudo reproducir el video.");
        }
    });

// ==========================================
// 8. AJUSTAR EL MAPA AL TAMAÑO DE LA VENTANA
// ==========================================

window.addEventListener("resize", function () {

    if (typeof ajustarEscalaMapa === "function") {
        ajustarEscalaMapa();
    }

});

if (typeof ajustarEscalaMapa === "function") {

    if (document.readyState === "loading") {

        document.addEventListener("DOMContentLoaded", ajustarEscalaMapa);

    } else {

        ajustarEscalaMapa();

    }

}
// ==========================================
// REGRESAR DEL BONUS DIRECTAMENTE AL MAPA
// ==========================================

function regresarDelBonus() {

    const regresarAlMapa = sessionStorage.getItem("regresarAlMapa");

    if (regresarAlMapa !== "true") return;

    // Consumir la indicación para que no se repita al actualizar
    sessionStorage.removeItem("regresarAlMapa");

    const pantallaInicio = document.getElementById("pantallaInicio");
    const bienvenida = document.getElementById("escenaBienvenida");
    const mapa = document.getElementById("pantallaMapa");

    // Ocultar las pantallas anteriores
    if (pantallaInicio) pantallaInicio.style.display = "none";
    if (bienvenida) bienvenida.style.display = "none";

    // Mostrar directamente el mapa
    if (mapa) {
        mapa.style.display = "block";
        mapa.style.opacity = "1";
    }

    // Recuperar la animación de las hojas
    if (typeof initHojasCanvas === "function") {
        initHojasCanvas();
        animarHojasCanvas();
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", regresarDelBonus);
} else {
    regresarDelBonus();
}

// ==========================================
// INTRODUCCIÓN Y ACCESO AL NIVEL 5
// ==========================================

const videoParte1Nivel5 = document.getElementById("videoInstruccionesNivel5");
const videoParte2Nivel5 = document.getElementById("videoInstruccionesNivel5Parte2");

const botonSiguienteVideoNivel5 = document.getElementById("botonSiguienteVideoNivel5");
const botonBatallaNivel5 = document.getElementById("botonComenzarNivel5");
const botonOmitirNivel5 = document.getElementById("botonOmitirInstrucciones5");

// Iniciar el primer video
async function iniciarVideosInstruccionesNivel5() {

    if (!videoParte1Nivel5 || !videoParte2Nivel5) {
        console.error("No se encontraron los dos videos del Nivel 5.");
        return;
    }

    // Preparar los videos
    videoParte1Nivel5.pause();
    videoParte2Nivel5.pause();

    videoParte1Nivel5.currentTime = 0;
    videoParte2Nivel5.currentTime = 0;

    videoParte1Nivel5.style.display = "block";
    videoParte2Nivel5.style.display = "none";

    botonSiguienteVideoNivel5.style.display = "none";
    botonBatallaNivel5.style.display = "none";

    try {
        await videoParte1Nivel5.play();
    } catch (error) {
        console.error("No se pudo reproducir el primer video:", error);
    }
}

// Cuando termina el primer video
if (videoParte1Nivel5) {

    videoParte1Nivel5.onended = function () {

        videoParte1Nivel5.style.display = "none";

        botonSiguienteVideoNivel5.style.display = "block";
    };
}

// Pasar al segundo video
if (botonSiguienteVideoNivel5) {

    botonSiguienteVideoNivel5.addEventListener("click", async function () {

        botonSiguienteVideoNivel5.style.display = "none";

        videoParte2Nivel5.style.display = "block";
        videoParte2Nivel5.currentTime = 0;

        try {
            await videoParte2Nivel5.play();
        } catch (error) {
            console.error("No se pudo reproducir el segundo video:", error);
        }

    });
}

// Cuando termina el segundo video
if (videoParte2Nivel5) {

    videoParte2Nivel5.onended = function () {

        videoParte2Nivel5.style.display = "none";

        botonBatallaNivel5.style.display = "block";
    };
}

// Entrar al Nivel 5
function entrarAlNivel5() {

    if (videoParte1Nivel5) videoParte1Nivel5.pause();
    if (videoParte2Nivel5) videoParte2Nivel5.pause();

    const instrucciones = document.getElementById("escenaInstruccionesNivel5");

    if (instrucciones) {
        instrucciones.style.display = "none";
    }

    window.location.href = "Niveles/NivelCinco/NivelCinco.html";
}

if (botonBatallaNivel5) {
    botonBatallaNivel5.addEventListener("click", entrarAlNivel5);
}

if (botonOmitirNivel5) {
    botonOmitirNivel5.addEventListener("click", entrarAlNivel5);
}
