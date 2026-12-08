// AUDIOS DE LOS PERSONAJES

const audioChica = document.getElementById("audio-chica");
const audioChico = document.getElementById("audio-chico");

const botonChica = document.getElementById("play-chica");
const botonChico = document.getElementById("play-chico");

// REPRODUCIR Y PAUSAR

botonChica.addEventListener("click", () => {
    if (audioChica.paused) {
        audioChico.pause();
        botonChico.textContent = "▶";

        audioChica.play();
        botonChica.textContent = "Ⅱ";
    } else {
        audioChica.pause();
        botonChica.textContent = "▶";
    }
});

botonChico.addEventListener("click", () => {
    if (audioChico.paused) {
        audioChica.pause();
        botonChica.textContent = "▶";

        audioChico.play();
        botonChico.textContent = "Ⅱ";
    } else {
        audioChico.pause();
        botonChico.textContent = "▶";
    }
});

// ACTUALIZAR BOTONES CUANDO TERMINE EL AUDIO

audioChica.addEventListener("ended", () => {
    botonChica.textContent = "▶";
});

audioChico.addEventListener("ended", () => {
    botonChico.textContent = "▶";
});

// FRASES DE LOS PERSONAJES

const fraseChica = document.getElementById("frase-chica");
const fraseChico = document.getElementById("frase-chico");

// FRASES DE LA CHICA
const frasesDeChica = [
    { tiempo: 0, texto: "No me importan" },
    { tiempo: 0.7, texto: "los otros chicos..." },
    { tiempo: 2.2, texto: "me gustas tú." }
];

// FRASES DEL CHICO
const frasesDeChico = [
    { tiempo: 0, texto: "Espera, espera..." },
    { tiempo: 1.5, texto: "espérame," },
    { tiempo: 2.5, texto: "por favor aguanta..." },
    { tiempo: 4, texto: "te veré" },
    { tiempo: 4.4, texto: "cuando me quede dormido." }
];

// ACTUALIZAR FRASES DE LA CHICA
audioChica.addEventListener("timeupdate", () => {
    const tiempo = audioChica.currentTime;

    let fraseActual = "";

    frasesDeChica.forEach((frase) => {
        if (tiempo >= frase.tiempo) {
            fraseActual = frase.texto;
        }
    });

    fraseChica.textContent = fraseActual;
});

// ACTUALIZAR FRASES DEL CHICO
audioChico.addEventListener("timeupdate", () => {
    const tiempo = audioChico.currentTime;

    let fraseActual = "";

    frasesDeChico.forEach((frase) => {
        if (tiempo >= frase.tiempo) {
            fraseActual = frase.texto;
        }
    });

    fraseChico.textContent = fraseActual;
});

// LIMPIAR FRASES AL TERMINAR
audioChica.addEventListener("ended", () => {
    fraseChica.textContent = "";
});

audioChico.addEventListener("ended", () => {
    fraseChico.textContent = "";
});

// NAVEGACIÓN DEL PRÓLOGO

const paginas = document.querySelectorAll(".pagina-prologo");
const botonAnterior = document.getElementById("anterior-pagina");
const botonSiguiente = document.getElementById("siguiente-pagina");
const contadorPaginas = document.getElementById("contador-paginas");

let paginaActual = 0;

function actualizarPagina() {

    // OCULTAR TODAS LAS PÁGINAS
    paginas.forEach((pagina) => {
        pagina.classList.remove("activa");
    });

    // MOSTRAR LA PÁGINA ACTUAL
    paginas[paginaActual].classList.add("activa");

    // ACTUALIZAR CONTADOR
    const numeroActual = String(paginaActual + 1).padStart(2, "0");
    const totalPaginas = String(paginas.length).padStart(2, "0");

    contadorPaginas.textContent = `${numeroActual} / ${totalPaginas}`;

    // ACTIVAR O DESACTIVAR BOTONES
    botonAnterior.disabled = paginaActual === 0;
    botonSiguiente.disabled = paginaActual === paginas.length - 1;
}

// IR A LA SIGUIENTE PÁGINA
botonSiguiente.addEventListener("click", () => {

    if (paginaActual < paginas.length - 1) {
        paginaActual++;
        actualizarPagina();
    }

});

// REGRESAR A LA PÁGINA ANTERIOR
botonAnterior.addEventListener("click", () => {

    if (paginaActual > 0) {
        paginaActual--;
        actualizarPagina();
    }

});

// INICIAR PRÓLOGO
actualizarPagina();

// =============================
// PAGES WE NEVER READ
// =============================


const recuerdos = [
    {
        etiqueta: "LEA'S POV",
        titulo: "The Beginning",
        texto: `
<p>—Obviamente, nunca me enamoraría de ti, bobo —dije, tratando de disimular.</p>

<p>Pero la verdad era otra. Una que llevaba demasiado tiempo guardándome.</p>

<p><em>«No me importan los otros chicos... me gustas TÚ».</em></p>

<p>Él seguía siendo mi mejor amigo. Para mí, cada pequeño momento significaba algo; para él, quizá solo era otro día juntos.</p>

<p>Y así comenzaba todo: con sentimientos que nunca encontraron el momento adecuado para convertirse en palabras.</p>
`
    },

    {
        etiqueta: "TAEHYUNG'S POV",
        titulo: "The Things We Lost",
        texto: `
<p>«Se fue... cruzó la gran puerta y desapareció de mi vista... pero no de mi corazón ni de mi mente».</p>

<p>Hay despedidas que no terminan cuando alguien se marcha. Algunas se quedan en las canciones, en los lugares conocidos y en todos esos pequeños detalles que de pronto nos recuerdan a alguien.</p>

<p>Quizá lo más difícil no fue verla irse, sino aprender a continuar sin saber si volvería a verla.</p>
`
    },

    {
        etiqueta: "MONACO · BOTH SIDES",
        titulo: "Somewhere in Monaco",
        texto: `
<p>Tres años pueden cambiar muchas cosas: los lugares que llamamos hogar, las personas que nos acompañan y la versión de nosotros mismos que dejamos atrás.</p>

<p>Lea había construido una vida nueva en Mónaco. Pero algunas historias tienen una manera muy particular de volver a encontrarse.</p>

<p>—Te extrañé mucho, niñita.</p>

<p>Y por un instante, todo lo que había quedado en el pasado pareció estar mucho más cerca de lo que imaginaban.</p>
`
    }
];

const ventanaRecuerdo = document.getElementById("ventana-recuerdo");
const cerrarRecuerdo = document.getElementById("cerrar-recuerdo");
const botonesRecuerdo = document.querySelectorAll(".abrir-recuerdo");

const modalEtiqueta = document.getElementById("modal-etiqueta");
const modalTitulo = document.getElementById("modal-titulo");
const modalTexto = document.getElementById("modal-texto");

botonesRecuerdo.forEach((boton) => {
    boton.addEventListener("click", () => {
        const numero = Number(boton.dataset.memoria);
        const recuerdo = recuerdos[numero];

        modalEtiqueta.textContent = recuerdo.etiqueta;
        modalTitulo.textContent = recuerdo.titulo;
        modalTexto.innerHTML = recuerdo.texto;

        ventanaRecuerdo.classList.add("activa");
    });
});

function cerrarVentanaRecuerdo() {
    ventanaRecuerdo.classList.remove("activa");
}

cerrarRecuerdo.addEventListener("click", cerrarVentanaRecuerdo);

ventanaRecuerdo.addEventListener("click", (evento) => {
    if (evento.target === ventanaRecuerdo) {
        cerrarVentanaRecuerdo();
    }
});

document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") {
        cerrarVentanaRecuerdo();
    }
});



// =============================
// DEAR, SOMEONE... — SELECCIÓN
// =============================

const botonesPersonaje = document.querySelectorAll(".personaje-carta");
const areaEscritura = document.getElementById("area-escritura");
const contadorCarta = document.getElementById("contador-carta");
const mensajeCarta = document.getElementById("mensaje-carta");

let personajeSeleccionado = null;

// ACTUALIZAR EL CONTADOR

areaEscritura.addEventListener("input", () => {
    contadorCarta.textContent = `${areaEscritura.value.length} / 1200`;

    mensajeCarta.textContent = "";
    mensajeCarta.classList.remove("error-carta");
});

// SELECCIONAR PERSONAJE

botonesPersonaje.forEach((boton) => {

    boton.addEventListener("click", () => {

        personajeSeleccionado = boton.dataset.personaje;

        botonesPersonaje.forEach((otroBoton) => {
            otroBoton.classList.remove("seleccionado");
            otroBoton.setAttribute("aria-pressed", "false");
        });

        boton.classList.add("seleccionado");
        boton.setAttribute("aria-pressed", "true");

        mensajeCarta.textContent = "";

    });

});


// =============================
// DEAR, SOMEONE... — RESPUESTAS
// =============================

const botonEnviarCarta = document.getElementById("enviar-carta");
const respuestaCarta = document.getElementById("respuesta-carta");
const nombreRespuesta = document.getElementById("nombre-respuesta");
const textoRespuesta = document.getElementById("texto-respuesta");
const botonVolverCartas = document.getElementById("volver-cartas");
const accionesRespuesta = document.getElementById("acciones-respuesta");
const botonLeerDeNuevo = document.getElementById("leer-de-nuevo");
const botonEscribirOtra = document.getElementById("escribir-otra");
const botonDescubrirHistoria = document.getElementById("descubrir-historia");

let ultimaRespuesta = "";


let animacionRespuesta;
let temporizadorApertura;
let temporizadorEscritura;

// IDENTIFICAR EL TEMA DE LA CARTA

function detectarTema(texto) {

    const carta = texto.toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

    if (/amor|enamora|gustas|querer|corazon|novio|novia|sentimiento/.test(carta)) {
        return "amor";
    }

    if (/extrano|extranar|extranas|recuerdo|recordar|nostalgia|volver a ver|te echo de menos/.test(carta)) {
        return "nostalgia";
    }

    if (/adios|despedida|irme|marcharme|perder|perdi|perdimos|distancia/.test(carta)) {
        return "despedida";
    }

    if (/amigo|amistad|mejor amigo|confianza|contarte|escucharme/.test(carta)) {
        return "amistad";
    }

    return "general";
}

// RESPUESTAS DE CADA PERSONAJE

const respuestasCartas = {

    lea: {
        amor: "A veces creo que lo más difícil de querer a alguien es encontrar el valor para decirlo. Pero quiero que sepas algo: tus sentimientos merecen ser escuchados. No tienes que disculparte por sentir tanto.",

        nostalgia: "Hay personas que se quedan con nosotros incluso cuando ya no están cerca. Yo también he aprendido que extrañar a alguien no significa que debamos quedarnos atrapados en el pasado.",

        despedida: "No todas las despedidas significan que una historia haya dejado de importar. Algunas personas nos cambian de una manera que permanece incluso después de que se van.",

        amistad: "Creo que una de las cosas más bonitas es tener a alguien con quien puedas ser completamente tú. No subestimes esos pequeños momentos; a veces terminan significando muchísimo.",

        general: "Gracias por confiarme algo tan personal. A veces escribir lo que llevamos dentro es el primer paso para entenderlo. No tienes que tener todas las respuestas ahora mismo."
    },

    taehyung: {
        amor: "¿Sabes? A veces nos complicamos demasiado intentando descubrir si alguien siente lo mismo. Pero creo que hay cosas que simplemente merecen decirse. No dejes que el miedo decida por ti.",

        nostalgia: "Es curioso cómo un lugar, una canción o incluso una frase pueden hacer que alguien vuelva a sentirse cerca. Supongo que algunas personas nunca se van del todo.",

        despedida: "Nunca he sido muy bueno con las despedidas. Siempre queda algo que quisieras decir, alguna conversación que imaginaste tener. Pero también creo que todavía pueden existir nuevos comienzos.",

        amistad: "Las mejores amistades tienen algo especial, ¿no? Puedes pasar horas hablando de cualquier tontería y aun así sentir que ese momento significa algo. Cuida a las personas con las que puedes ser tú mismo.",

        general: "Oye, gracias por escribirme. No siempre es fácil poner en palabras lo que uno piensa, pero hiciste el intento. Y eso ya significa algo."
    }

};

function escribirRespuesta(texto) {
    // CANCELAR ANIMACIONES ANTERIORES
    clearInterval(animacionRespuesta);
    clearTimeout(temporizadorApertura);
    clearTimeout(temporizadorEscritura);

    // GUARDAR LA RESPUESTA Y OCULTAR LOS BOTONES
    ultimaRespuesta = texto;
    accionesRespuesta.hidden = true;

    // PREPARAR LA ESCENA
    textoRespuesta.textContent = "";
    respuestaCarta.hidden = false;
    respuestaCarta.classList.remove("abierta");

    // REINICIAR LA ANIMACIÓN
    void respuestaCarta.offsetWidth;

    botonEnviarCarta.disabled = true;

    // CAMBIAR LA INICIAL DEL SELLO
    document.getElementById("sello-cera").textContent =
        personajeSeleccionado === "lea" ? "L" : "T";

    // CAMBIAR LA FIRMA
    document.getElementById("firma-respuesta").textContent =
        personajeSeleccionado === "lea"
            ? "With love, Lea"
            : "With love, Taehyung";

    // ABRIR EL SOBRE
    temporizadorApertura = setTimeout(() => {
        respuestaCarta.classList.add("abierta");
    }, 500);

    // ESCRIBIR LA RESPUESTA EN LA CARTA
    temporizadorEscritura = setTimeout(() => {

        let letraActual = 0;

        animacionRespuesta = setInterval(() => {

            textoRespuesta.textContent += texto.charAt(letraActual);
            letraActual++;

            if (letraActual >= texto.length) {
                clearInterval(animacionRespuesta);
                botonEnviarCarta.disabled = false;

                // MOSTRAR LAS ACCIONES AL TERMINAR
                accionesRespuesta.hidden = false;
            }

        }, 30);

    }, 2200);

}

// VOLVER A LEER LA RESPUESTA

botonLeerDeNuevo.addEventListener("click", () => {

    escribirRespuesta(ultimaRespuesta);

});

// ESCRIBIR UNA CARTA NUEVA

botonEscribirOtra.addEventListener("click", () => {

    // DETENER ANIMACIONES
    clearInterval(animacionRespuesta);
    clearTimeout(temporizadorApertura);
    clearTimeout(temporizadorEscritura);

    // CERRAR LA ESCENA
    respuestaCarta.classList.remove("abierta");
    respuestaCarta.hidden = true;

    // LIMPIAR LA CARTA ANTERIOR
    areaEscritura.value = "";
    personajeSeleccionado = null;

    botonesPersonaje.forEach((boton) => {
        boton.classList.remove("seleccionado");
    });

    // RESTABLECER EL BOTÓN DE ENVÍO
    botonEnviarCarta.disabled = false;

    // VOLVER A LA MÁQUINA
    areaEscritura.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});

// REGRESAR A ESCRIBIR OTRA CARTA

botonVolverCartas.addEventListener("click", () => {

    // DETENER LA ANIMACIÓN
    clearInterval(animacionRespuesta);
    clearTimeout(temporizadorApertura);
    clearTimeout(temporizadorEscritura);

    // CERRAR LA ESCENA
    respuestaCarta.classList.remove("abierta");
    respuestaCarta.hidden = true;

    // PERMITIR ENVIAR OTRA CARTA
    botonEnviarCarta.disabled = false;

    // VOLVER A LA MÁQUINA DE ESCRIBIR
    areaEscritura.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});

// DESCUBRIR LA HISTORIA

botonDescubrirHistoria.addEventListener("click", () => {

    // DETENER ANIMACIONES
    clearInterval(animacionRespuesta);
    clearTimeout(temporizadorApertura);
    clearTimeout(temporizadorEscritura);

    // CERRAR LA ESCENA
    respuestaCarta.classList.remove("abierta");
    respuestaCarta.hidden = true;

    // RESTABLECER EL BOTÓN
    botonEnviarCarta.disabled = false;

    // IR AL PRÓLOGO
    document.getElementById("historia").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});



// ENVIAR LA CARTA

botonEnviarCarta.addEventListener("click", () => {

    const carta = areaEscritura.value.trim();

    // VALIDAR PERSONAJE
    if (!personajeSeleccionado) {
        mensajeCarta.textContent = "Primero elige a quién quieres escribirle.";
        mensajeCarta.classList.add("error-carta");
        return;
    }

    // VALIDAR EXTENSIÓN
    if (carta.length < 10) {
        mensajeCarta.textContent = "Tu carta necesita un poquito más de palabras.";
        mensajeCarta.classList.add("error-carta");
        areaEscritura.focus();
        return;
    }

    // LIMPIAR MENSAJES
    mensajeCarta.textContent = "";
    mensajeCarta.classList.remove("error-carta");

    // GUARDAR LA CARTA
    guardarCarta(carta, personajeSeleccionado);

    // IDENTIFICAR TEMA
    const tema = detectarTema(carta);

    const respuesta = respuestasCartas[personajeSeleccionado][tema];

    nombreRespuesta.textContent =
        personajeSeleccionado === "lea"
            ? "A LETTER FROM LEA"
            : "A LETTER FROM TAEHYUNG";

    escribirRespuesta(respuesta);

});

// =============================
// MY UNSENT LETTERS
// =============================

const contenedorMisCartas = document.getElementById("contenido-mis-cartas");

const estadoVacio = document.getElementById("estado-vacio");

// OBTENER CARTAS GUARDADAS

function obtenerCartasGuardadas() {

    const cartas = localStorage.getItem("neverSentLetters");

    return cartas ? JSON.parse(cartas) : [];

}
// MOSTRAR CARTAS GUARDADAS

function mostrarCartasGuardadas() {

    const cartas = obtenerCartasGuardadas();

    // MOSTRAR MENSAJE SI NO HAY CARTAS

    estadoVacio.hidden = cartas.length > 0;

    // LIMPIAR CARTAS ANTERIORES

    contenedorMisCartas.querySelectorAll(".carta-guardada").forEach(carta => {
        carta.remove();
    });

    // CREAR UNA TARJETA POR CADA CARTA

    cartas.forEach((carta) => {
        const tarjeta = document.createElement("article");
        tarjeta.classList.add("carta-guardada");

        const destinatario = document.createElement("p");
        destinatario.textContent =
            carta.personaje === "lea" ? "A LETTER TO LEA" : "A LETTER TO TAEHYUNG";

        const texto = document.createElement("p");
        texto.textContent = carta.texto;

        const eliminar = document.createElement("button");
        eliminar.classList.add("eliminar-carta");
        eliminar.textContent = "×";
        eliminar.setAttribute("aria-label", "Delete letter");

        eliminar.addEventListener("click", () => {
            const cartasActualizadas = obtenerCartasGuardadas()
                .filter(item => item.id !== carta.id);

            localStorage.setItem(
                "neverSentLetters",
                JSON.stringify(cartasActualizadas)
            );

            mostrarCartasGuardadas();
        });

        tarjeta.appendChild(eliminar);
        tarjeta.appendChild(destinatario);
        tarjeta.appendChild(texto);

        contenedorMisCartas.appendChild(tarjeta);
    });
}


// ACTUALIZAR LA COLECCIÓN AL CARGAR LA PÁGINA

mostrarCartasGuardadas();

// GUARDAR UNA NUEVA CARTA

function guardarCarta(texto, personaje) {

    const cartas = obtenerCartasGuardadas();

    const nuevaCarta = {
        id: Date.now(),
        personaje: personaje,
        texto: texto,
        fecha: new Date().toLocaleDateString()
    };

    cartas.push(nuevaCarta);

    localStorage.setItem(
        "neverSentLetters",
        JSON.stringify(cartas)
    );

    mostrarCartasGuardadas();
}
// =============================
// MY LETTERS — NAVEGACIÓN
// =============================

const paginaPrincipal = document.getElementById("pagina-principal");
const vistaMisCartas = document.getElementById("mis-cartas");

const enlaceMenuMisCartas = document.querySelector('.menu a[href="#mis-cartas"]');
const botonVolverInicio = document.getElementById("volver-inicio");

// ABRIR MY LETTERS

enlaceMenuMisCartas.addEventListener("click", (evento) => {

    evento.preventDefault();

    paginaPrincipal.classList.add("oculta");
    vistaMisCartas.classList.add("vista-activa");

    mostrarCartasGuardadas();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// REGRESAR A NEVER SENT

botonVolverInicio.addEventListener("click", () => {

    vistaMisCartas.classList.remove("vista-activa");
    paginaPrincipal.classList.remove("oculta");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
// =============================
// WRITING PROMPTS
// =============================

const preguntasDetonadoras = [

    "¿Qué es algo que siempre quisiste decirle a alguien pero nunca tuviste la oportunidad?",

    "¿Hay una memoria que siempre te hace sonreír. ¿Cuál es?",

    "¿Qué le dirías a alguien que no has visto en mucho tiempo?",

    "¿Si pudieras escribir una última oración, cuál sería?",
    
    "¿Qué es algo que nunca encontraste el momento adecuado para decir?",

    "¿Qué le escribirías a tu yo más joven?",

    "¿Hay una canción que te recuerda a alguien?",

    "¿Qué deseas que alguien supiera de ti?",

    "Si esta carta no tuviera consecuencias, ¿qué dirías?",

    "¿Qué es un pequeño momento que aún recuerdas?"
];

const preguntaDetonadora =
    document.getElementById("pregunta-detonadora");

const botonOtraPregunta =
    document.getElementById("otra-pregunta");

const botonUsarPregunta =
    document.getElementById("usar-pregunta");

let preguntaSeleccionada = 0;

// CAMBIAR PREGUNTA

botonOtraPregunta.addEventListener("click", () => {

    preguntaSeleccionada++;

    if (preguntaSeleccionada >= preguntasDetonadoras.length) {
        preguntaSeleccionada = 0;
    }

    preguntaDetonadora.textContent =
        preguntasDetonadoras[preguntaSeleccionada];

});

// USAR PREGUNTA COMO INSPIRACIÓN

botonUsarPregunta.addEventListener("click", () => {

    const pregunta = preguntasDetonadoras[preguntaSeleccionada];

    if (areaEscritura.value.trim() !== "") {
        areaEscritura.value += "\n\n";
    }

    areaEscritura.value += pregunta + "\n\n";

    // ACTUALIZAR EL CONTADOR
    contadorCarta.textContent =
        `${areaEscritura.value.length} / 1200`;

    // QUITAR MENSAJES DE ERROR
    mensajeCarta.textContent = "";
    mensajeCarta.classList.remove("error-carta");

    // LLEVAR AL USUARIO A ESCRIBIR
    areaEscritura.focus();

});
