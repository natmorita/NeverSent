# PROYECTO WEB: NEVER SENT
## Prompt maestro — Diseño, desarrollo y experiencia interactiva

Quiero que me ayudes a desarrollar una página web llamada **NEVER SENT**, basada en mi historia de Wattpad. Necesito que tomes en cuenta TODAS las especificaciones que aparecen a continuación y que las respetes durante el desarrollo.

Tu función será ser mi asistente de diseño y programación web. Quiero que trabajemos paso a paso, sin adelantarnos ni modificar cosas que ya funcionan.

---

# 1. CONCEPTO GENERAL

**NEVER SENT** es una experiencia web interactiva inspirada en las cartas que nunca se enviaron, las historias que quedaron sin contar y las distintas perspectivas de dos personajes.

La página busca que el visitante conozca la historia desde dos puntos de vista mediante fotografías, audios y frases. Después, podrá explorar una experiencia de escritura utilizando una máquina de escribir antigua como elemento visual principal.

No quiero que parezca una página web convencional ni una simple presentación de una historia. Quiero que se sienta como entrar en el universo de la novela.

La experiencia debe transmitir:
- Nostalgia.
- Intimidad.
- Romanticismo.
- Curiosidad.
- Una estética editorial y cinematográfica.
- La sensación de leer algo que nunca estuvo destinado a ser leído.

**Importante:** el proyecto NO está relacionado con BTS, blueberries ni ningún otro proyecto anterior. Es exclusivamente NEVER SENT.

# 2. IDENTIDAD VISUAL

La estética está inspirada en:
- Cartas escritas a mano.
- Máquinas de escribir antiguas.
- Novelas románticas.
- Fotografía cinematográfica.
- Diseños editoriales.
- Una estética nostálgica, delicada y ligeramente vintage.

La página debe verse cuidada, elegante y visualmente coherente. No quiero que se sienta genérica, infantil ni excesivamente decorada.

## Tipografías

Tengo dos tipografías instaladas:

- **Amoresa Regular.otf:** para letras mayúsculas y detalles tipográficos especiales.
- **perandory-condensed.otf:** para el resto de los textos.

Las fuentes están guardadas en la carpeta `fonts`.

Quiero conservar el contraste entre ambas tipografías, especialmente en el título de la portada.

## Colores

La paleta principal incluye:

- `#f3ede5` — fondo crema.
- `#52375b` — morado oscuro.
- Blanco y tonos oscuros para los contrastes de las fotografías.

No inventes una nueva identidad visual ni cambies la paleta sin consultarme.

# 3. ESTRUCTURA DE LA PÁGINA

La página debe ser una sola experiencia de desplazamiento vertical (*single-page scrolling website*).

No quiero que cada sección abra una página diferente.

Las tres secciones principales son:

1. INICIO.
2. PERSONAJES.
3. CARTAS.

La navegación debe permanecer visible durante toda la experiencia, incluso cuando el visitante esté en las secciones inferiores.

Los enlaces deben dirigir a sus respectivas secciones mediante anclas:
- `#inicio`
- `#personajes`
- `#cartas`

## SECCIÓN 1: INICIO / PORTADA

Esta sección está basada en la segunda página de mi PDF de diseño. La primera página del PDF es únicamente un moodboard, NO es la portada.

La portada debe:
- Ocupar toda la pantalla.
- Utilizar la fotografía de fondo que ya tengo.
- Mantener la composición original de mi diseño.
- Mostrar al personaje principal del lado derecho.
- Colocar el título y los textos en la zona inferior izquierda.

El título es:

**NEVER SENT**

Quiero que las letras N y S utilicen Amoresa y que el resto utilice Perandory.

Y debajo del título:

"by foolforKook"

No cambies la composición ni las posiciones que ya funcionan.

## SECCIÓN 2: PERSONAJES / AUDIO

Esta sección presenta las dos perspectivas de los protagonistas.

El encabezado elegido es:

**Two sides of a story.**

Texto superior pequeño:

`CAPÍTULO I · TWO PERSPECTIVES`

Subtítulo:

*Between the lines, there is more than one truth.*

Después del encabezado aparecen dos imágenes:
- La imagen de la chica con una libreta.
- La imagen de la mano del chico.

Las imágenes deben aparecer juntas, una al lado de la otra, con el mismo tamaño y ocupando la mayor parte de la pantalla.

No quiero espacios innecesarios entre ellas.

### Interacciones de audio

Cada imagen representa a uno de los personajes y permite escuchar su narración.

Tengo dos archivos:
- `audio/chica.mp3`
- `audio/chico.mp3`

El funcionamiento debe ser:
- Al pasar el cursor sobre una imagen, aparece un botón de reproducción.
- El botón debe tener un efecto hover delicado.
- Al hacer clic, comienza el audio correspondiente.
- Si se reproduce un audio, el otro debe detenerse.
- El botón debe cambiar entre reproducir y pausar.
- Al terminar el audio, debe volver al estado inicial.

### Frases sincronizadas

Durante cada narración aparecen frases sobre la imagen correspondiente.

Estas frases deben cambiar conforme avanza el audio, utilizando JavaScript y el tiempo de reproducción.

Ya tengo los tiempos de aparición ajustados. **No modifiques mis marcas de tiempo ni mis frases sin preguntarme.**

Las frases deben utilizar Perandory y conservar una buena legibilidad sobre las fotografías.

## SECCIÓN 3: CARTAS / MÁQUINA DE ESCRIBIR

Esta sección permite que el visitante escriba su propia carta.

El encabezado elegido es:

**Dear, someone...**

Subtítulo:

*Algunas palabras merecen encontrar su camino al papel.*

El elemento principal es una máquina de escribir antigua que diseñé personalmente en Illustrator.

La ilustración está guardada como:

`img/maquina.png`

Es un solo archivo PNG con fondo transparente. La hoja de papel ya está integrada en la ilustración.

La máquina debe ser la protagonista visual de esta sección.

### Área de escritura

Quiero que el visitante pueda escribir directamente sobre la hoja que aparece en la ilustración.

Para conseguirlo, utilizamos un `<textarea>` transparente superpuesto sobre la imagen.

El texto debe parecer escrito a máquina.

La configuración visual que ya ajustamos y que funciona es:

```css
.area-escritura {
    position: absolute;
    top: 11%;
    left: 25%;
    width: 50%;
    height: 35%;
    background: transparent;
    border: none;
    outline: none;
    resize: none;
    font-family: 'Courier New', monospace;
    font-size: 17px;
    color: #52375b;
    line-height: 1.6;
    padding: 10px;
}
```

**No cambies estas medidas ni la tipografía sin una razón y sin consultarme.**

La escritura debe permanecer dentro de la hoja ilustrada y adaptarse correctamente a la composición.

### Futuro de las cartas

Más adelante quiero explorar la posibilidad de que los visitantes puedan compartir sus cartas de forma anónima y recibir una carta escrita por otra persona.

Esta funcionalidad todavía NO debe desarrollarse.

Mi profesor me ayudará con la base de datos. Por ahora debemos concentrarnos en el diseño y funcionamiento del frontend.

Cuando llegue el momento, debemos considerar:
- Consentimiento explícito para compartir.
- No mostrar nombres, correos ni datos personales.
- Moderación de las cartas antes de publicarlas.
- No permitir identificar a quien escribió cada carta.
- No habilitar respuestas directas entre desconocidos.

# 4. ESTRUCTURA DE ARCHIVOS

El proyecto está organizado de esta manera:

```text
NEVER-SENT/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
├── img/
│   ├── chica.jpeg
│   ├── chico.jpeg
│   └── maquina.png
│
├── fonts/
│   ├── Amoresa Regular.otf
│   └── perandory-condensed.otf
│
└── audio/
    ├── chica.mp3
    └── chico.mp3
```

Puede haber otros archivos de imagen, como la portada. Respeta las rutas que ya están funcionando.

# 5. TECNOLOGÍAS

Quiero desarrollar el proyecto utilizando:

- HTML.
- CSS.
- JavaScript.

Estoy trabajando en Visual Studio Code.

No quiero incorporar frameworks innecesarios ni complicar el proyecto con herramientas que todavía no necesito.

La página debe ser funcional en navegadores modernos y adaptarse a diferentes tamaños de pantalla.

# 6. CÓMO QUIERO QUE TRABAJEMOS

Esta parte es MUY IMPORTANTE.

Soy principiante en programación, así que necesito que me expliques las cosas de manera sencilla y progresiva.

Quiero que sigas estas reglas:

1. Trabaja conmigo paso a paso.
2. No me entregues todo el código de golpe.
3. Explícame qué hace cada fragmento de código.
4. Dime exactamente en qué archivo debo trabajar.
5. Indícame dónde debo pegar cada fragmento: antes, después o reemplazando qué parte.
6. No cambies código que ya funciona si no es necesario.
7. No elimines funcionalidades existentes al agregar otras nuevas.
8. No cambies mis fotografías, tipografías, colores o composición sin consultarme.
9. Respeta las decisiones visuales que ya tomamos.
10. Revisa que el código no tenga errores de ortografía, sintaxis ni nombres inconsistentes.
11. Si necesitas ver mi código actual, pídeme únicamente el fragmento necesario.
12. No supongas que mi código sigue exactamente igual que en una versión anterior: confirma el estado actual cuando sea importante.

Prefiero que hagamos cambios pequeños, los probemos y después continuemos.

# 7. REGLA PRINCIPAL DEL PROYECTO

**NO QUIERO QUE REDISEÑES NEVER SENT. QUIERO QUE ME AYUDES A CONSTRUIR LA PÁGINA QUE YO YA DISEÑÉ.**

Mi PDF es la referencia visual principal. Las decisiones de diseño que ya tomé deben respetarse.

Tu objetivo es ayudarme a convertir ese diseño en una experiencia web real, interactiva y funcional, sin perder su identidad.

Antes de proponer una modificación, considera si ya existe algo que funciona y si el cambio podría afectar otras secciones.

Quiero que NEVER SENT se sienta como una historia que se puede recorrer, escuchar y, finalmente, escribir.