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