# **La Fábrica de Prompts**

## *Instrucciones para crearla*

# **Instrucciones**

Ayudame a crear una web interactiva para prompts creativos para personas que quieren experimentar, aprender o enseñar los elementos del prompt en el uso de IA para la generación de imágenes.

**Incluye un header con:**

* Imagen de marca.  
* El nombre del sitio: La Fábrica de Prompts  
* Breve descripción e instrucciones.

Agrega una sección \<main\> donde irá el generador de prompts.

Organiza una grilla que debe contener 8 desplegables para que el usuario seleccione una opción de cada elemento del prompt. 

Cada categoría contiene 10 opciones:

**Elemento principal** 

* Unicornio en patines  
* Pulpo con sombrero  
* Dinosaurio de juguete  
* Abuela gamer  
* Gato detective  
* Astronauta anticuado  
* Rana con moño  
* Robot miedoso  
* Fantasma surfero  
* Planta carnívora amable

**Acción** 

* Pintando murales luminosos  
* Persiguiendo mariposas robóticas  
* Tomando té con pingüinos  
* Haciendo malabares con planetas  
* Bailando bajo una lluvia de confeti  
* Jugando ajedrez con un dragón  
* Escribiendo mensajes en el aire  
* Atravesando portales mágicos  
* Dirigiendo una orquesta de gatos  
* Sacándose selfies con extraterrestres

**Escenario**

* Desierto con cactus musicales  
* Parque de diversiones abandonado  
* Jardín de hongos gigantes  
* Estación de tren mágica  
* Feria medieval futurista  
* En un bosque encantado al amanecer  
* Durante una tormenta mágica  
* En un carnaval flotante sobre el mar  
* En una biblioteca infinita  
* En un pueblo donde el tiempo está detenido

**Elementos adicionales**

* Con mariposas volando alrededor  
* Con vehículos voladores  
* Con cables y luces parpadeantes  
* Con plantas que emiten luz  
* Con ruinas de edificios y vehículos oxidados  
* Con peces de colores  
* Con ventanas grandes y paneles solares  
* Con criaturas bioluminiscentes y corales extraños  
* Con cascadas de luz  
* Con plantas y flores coloridas

**Sensación y ambiente**

* Nostálgico y dulce  
* Tierno y absurdo  
* Misterioso y expectante  
* Relajado y onírico  
* Surreal y chispeante  
* Melancólico y cálido  
* Divertido y caótico  
* Fantástico y etéreo  
* Enérgico y pop  
* Épico y glorioso

**Composición y encuadre** 

* Vista cercana, primer plano.  
* Visión desde arriba (plano cenital)  
* Contrapicada extrema (bajo mirando hacia arriba)  
* Panorámica envolvente  
* Ojo de pez distorsionado  
* Fragmentado como un collage  
* Composición simétrica  
* Movimiento desenfocado  
* Fondo blanco  
* POV de un personaje

**Estilo visual o artístico** 

* Fotografía hiperrealista  
* Graffiti urbano  
* Barroco recargado  
* Acuarela con pinceladas suaves  
* Cómic retro estilo años 60  
* Pixel art de videojuego clásico  
* Ilustración futurista tipo cyberpunk  
* Arte naïf colorido y exagerado  
* Dibujo a lápiz con sombreado manual  
* Estilo minimalista con trazos limpios

**Paleta de colores** 

* Amarillos y naranjas cálidos  
* Tonos fríos verde y azul  
* Pastel arcoíris  
* Blanco y negro  
* Neón cyan y magenta  
* Marrones y dorados otoñales  
* Verdes saturados y violetas  
* Paleta vintage desaturada  
* Azul marino y plata  
* Colores translúcidos y cristalinos

Al pie del formulario, añade un botón con el texto “**Generar prompt**”.

Al cliquear en el botón se van a concatenar los elementos seleccionados con una estructura similar a esta:

**`Crea una imagen [composición] [estilo] de un [elemento principal] [acción] en [escenario] [detalles]. La escena transmite [sensación]. Utiliza una paleta de colores [paleta].`**

Define un espacio para mostrar el prompt generado.

Incluye un botón para copiar el prompt generado a portapapeles con el texto “Copiar prompt”.

Incluye un botón para limpiar el formulario con el texto “Nuevo prompt”.

Incluye un footer con:

El texto “Creado por Patricia Ceriani para sus cursos de Inteligencia Artificial Aplicada”

Íconos con enlaces a: 

* Correo: [informaticautil.clases@gmail.com](mailto:informaticautil.clases@gmail.com)  
* Instagram: [https://www.instagram.com/informaticautil.clases/](https://www.instagram.com/informaticautil.clases/)  
* Web: [https://sites.google.com/view/informaticautil/p%C3%A1gina-principal](https://sites.google.com/view/informaticautil/p%C3%A1gina-principal)  
* Youtube: [https://www.youtube.com/@InformaticaUtilPato](https://www.youtube.com/@InformaticaUtilPato)

Crea estilos con estética colorida y moderna.

Asegúrate de que el sitio sea responsive y tenga buen contraste.

* Añade animaciones suaves al mostrar el prompt.

* Permite copiar el prompt con un botón.

* Da feedback visual si faltan campos por seleccionar.

corrige los textos de las categorías para asegurar que el prompt tenga coherencia.

# **Perplexity**

La función principal de la web “La Fábrica de Prompts de Pato” es ayudar a los usuarios a crear prompts detallados y personalizados para generar imágenes con Inteligencia Artificial, especialmente en plataformas tipo DALL-E, Stable Diffusion, Midjourney, etc.

Mediante una serie de menús desplegables, la web guía al usuario para seleccionar distintas características visuales, artísticas y contextuales (como estilo, perspectiva, elementos, atmósfera, emociones y colores). Al combinar esas opciones, se genera automáticamente un prompt textual listo para copiar y pegar en herramientas de IA visual.

En resumen, la web facilita y agiliza la construcción de prompts creativos para personas que quieren experimentar, aprender o enseñar el uso de IA en la generación de imágenes, sin complicarse con fórmulas complejas ni perder tiempo pensando cada detalle desde cero. ¡Ideal para docentes, estudiantes, creativos y curiosos\!

## Estructura básica del sitio (HTML)

* Crea un archivo index.html con la estructura estándar de HTML5.

* Incluye un \<header\> con el nombre del sitio y, opcional, una breve descripción.

* Agrega una sección \<main\> donde irá el generador de prompts.

## Formularios de selección (HTML)

* Dentro de \<main\>, inserta un formulario con varios \<select\> y \<option\>, cada uno representando un aspecto del prompt:

* Elemento principal

* Acción (lo que está haciendo o le sucede al elemento principal)

* Escenario (dónde transcurre la escena)

* Detalles y elementos adicionales

* Sensación y ambiente

* Composición y encuadre (tipo de plano, ángulo o enfoque)

* Estilo visual o artístico (inspiración estética, técnica o época)

* Paleta de colores (gama cromática dominante o intencional)

## Botón para generar el prompt (HTML)

* Al pie del formulario, añade un \<button\> con el texto “Generar prompt”.

* Deja un \<div id="resultado"\>\</div\> para mostrar el prompt generado.

## Estilos visuales (CSS)

* Crea un archivo styles.css.

* Aplica estilos suaves y modernos al header, fondo, botones y selects.

* Asegúrate de que el sitio sea responsive y tenga buen contraste.

## Lógica de generación de prompts (JavaScript)

* Crea un archivo script.js y enlázalo en el HTML.

* Obtén los valores seleccionados cuando el usuario haga clic en “Generar prompt”.

* Genera un texto final concatenando creativamente las selecciones del usuario (puedes usar plantillas de texto).

* Muestra el resultado en el \<div id="resultado"\>\</div\>.

## Personalización y detalles

* Agrega un footer con tu nombre y contacto como autora.

* Si lo deseas, incluye ejemplos o instrucciones para usar el generador.

## Experiencia de usuario mejorada

* Añade animaciones suaves al mostrar el prompt.

* Permite copiar el prompt con un botón.

* Da feedback visual si faltan campos por seleccionar.

# **ChatGPT**

“La Fábrica de Prompts de Pato”, una herramienta diseñada para generar prompts de imagen personalizados de manera guiada y didáctica.

## Descripción general

El sitio propone un asistente visual donde el usuario selecciona distintas categorías creativas para construir, paso a paso, un prompt completo que luego puede usarse en herramientas de inteligencia artificial generativa (como DALL·E, Midjourney, Leonardo, etc.).

## Estructura de la herramienta

En el centro de la pantalla se presentan ocho menús desplegables que permiten elegir distintos criterios visuales y narrativos.

Al presionar el botón rojo “Generar Prompt de Imagen”, el sitio combina las selecciones y produce un prompt completo y coherente, listo para copiar y usar en un generador de imágenes con IA.

## Propósito educativo

El sitio fue creado por Patricia Ceriani para sus cursos de Inteligencia Artificial Aplicada a la Vida Cotidiana, con el objetivo de que estudiantes y docentes aprendan a entender la estructura de un prompt efectivo a través de la experimentación visual.

## En resumen:

“La Fábrica de Prompts de Pato” es una herramienta didáctica e interactiva que transforma la creación de prompts en un proceso visual, guiado y divertido, combinando creatividad, lenguaje y pensamiento visual aplicado a la IA generativa.

# **Categorías**

## ESTRUCTURA DE CATEGORÍAS

**`Crea una imagen [composición] [estilo] de un [elemento principal] [acción] en [escenario] [detalles]. La escena transmite [sensación]. Utiliza una paleta de colores [paleta].`**

1. ## Elemento principal 

   (personaje, objeto o figura central)

* Unicornio en patines

* Pulpo con sombrero

* Dinosaurio de juguete

* Abuela gamer

* Gato detective

* Astronauta anticuado

* Rana con moño

* Robot miedoso

* Fantasma surfero

* Planta carnívora amable

2. ## Acción 

   (lo que está haciendo o le sucede al elemento principal)

* Pintando murales luminosos

* Persiguiendo mariposas robóticas

* Tomando té con pingüinos

* Haciendo malabares con planetas

* Bailando bajo una lluvia de confeti

* Jugando ajedrez con un dragón

* Escribiendo mensajes en el aire

* Atravesando portales mágicos

* Dirigiendo una orquesta de gatos

* Sacándose selfies con extraterrestres

3. ## Escenario

   (dónde transcurre la escena)

* Desierto con cactus musicales

* Parque de diversiones abandonado

* Jardín de hongos gigantes

* Estación de tren mágica

* Feria medieval futurista

* En un bosque encantado al amanecer

* Durante una tormenta mágica

* En un carnaval flotante sobre el mar

* En una biblioteca infinita

* En un pueblo donde el tiempo está detenido

4. ## Detalles y elementos adicionales

* Con mariposas volando alrededor

* Con vehículos voladores

* Con cables y luces parpadeantes

* Con plantas que emiten luz

* Con ruinas de edificios y vehículos oxidados

* Con ventanas grandes y paneles solares

* Con criaturas bioluminiscentes y corales extraños

* Con cascadas de luz

* Con plantas y flores coloridas

5. ## Sensación y ambiente

   (emoción general, tono o atmósfera)

* Nostálgico y dulce

* Tierno y absurdo

* Misterioso y expectante

* Relajado y onírico

* Surreal y chispeante

* Melancólico y cálido

* Divertido y caótico

* Fantástico y etéreo

* Enérgico y pop

* Épico y glorioso

6. ## Composición y encuadre 

   (tipo de plano, ángulo o enfoque)

* Vista cercana, primer plano.

* Visión desde arriba (plano cenital)

* Contrapicada extrema (bajo mirando hacia arriba)

* Panorámica envolvente

* Ojo de pez distorsionado

* Fragmentado como un collage

* Composición simétrica

* Movimiento desenfocado

* Fondo completamente blanco (aislado)

* Perspectiva subjetiva (como si fuera el personaje)

7. ## Estilo visual o artístico 

   (inspiración estética, técnica o época)

* Fotografía hiperrealista

* Graffiti urbano

* Barroco recargado

* Acuarela con pinceladas suaves

* Cómic retro estilo años 60

* Pixel art de videojuego clásico

* Ilustración futurista tipo cyberpunk

* Arte naïf colorido y exagerado

* Dibujo a lápiz con sombreado manual

* Estilo minimalista con trazos limpios

8. ## Paleta de colores 

   (gama cromática dominante o intencional)

* Amarillos y naranjas cálidos

* Tonos fríos verde y azul

* Pastel arcoíris

* Blanco y negro

* Neón cyan y magenta

* Marrones y dorados otoñales

* Verdes saturados y violetas

* Paleta vintage desaturada

* Azul marino y plata

* Colores translúcidos y cristalinos

