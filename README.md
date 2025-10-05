# 🎨 La Fábrica de Prompts

Una herramienta web interactiva para generar prompts creativos para inteligencia artificial de imágenes, desarrollada para los cursos de Patricia Ceriani sobre Inteligencia Artificial Aplicada.

## 📋 Descripción

**La Fábrica de Prompts** es una aplicación web educativa que permite a los estudiantes crear prompts estructurados y creativos para generar imágenes con IA. A través de una interfaz intuitiva y didáctica, los usuarios pueden seleccionar diferentes elementos categorizados para construir prompts únicos y experimentar con la generación de imágenes.

## ✨ Características Principales

### 🎯 Funcionalidad
- **8 categorías de elementos** para construir prompts completos
- **Generación automática** de prompts estructurados
- **Validación en tiempo real** de formularios
- **Copia al portapapeles** con un solo clic
- **Interfaz educativa** con iconos descriptivos
- **Diseño responsive** para todos los dispositivos

### 🎨 Diseño
- **Paleta de colores del branding** de Informática Útil
- **Tipografía moderna** con Google Fonts (Genos, Fira Sans, etc.)
- **Iconos FontAwesome** para mejor usabilidad
- **Animaciones suaves** y transiciones elegantes
- **Grid responsivo** (4 columnas desktop, 2 tablet, 1 móvil)

### 🔄 Comportamiento Dinámico
- **Botones adaptativos**: Los botones se mueven dinámicamente entre dos ubicaciones
- **Estado inicial**: Botones en grid separado de 3 columnas debajo de los formularios
- **Post-generación**: Botones relocalizados bajo el prompt generado
- **Reseteo automático**: Los botones vuelven a su estado visual inicial al usar "Nuevo Prompt"
- **Estructura modular**: Formularios y botones en contenedores independientes

## 🏗️ Arquitectura del Proyecto

### Estructura HTML
```html
<div class="select-option-container">
    <!-- Grid de formularios: 4 columnas -->
    <form class="form-grid">
        <!-- 8 categorías de selects con iconos -->
    </form>
    
    <!-- Grid de botones: 3 columnas centradas -->
    <div class="buttons-grid">
        <!-- 3 botones principales -->
    </div>
</div>
```

### Estructura CSS
- **`.select-option-container`**: Contenedor principal organizador
- **`.form-grid`**: Grid responsive de 4→2→1 columnas para formularios  
- **`.buttons-grid`**: Grid de 3→3→1 columnas para botones, centrado
- **Media queries**: Breakpoints en 1200px y 768px

## 🗂️ Estructura del Proyecto

```
FabricaNew/
├── index.html          # Estructura principal de la aplicación
├── styles.css          # Estilos y diseño responsivo
├── script.js           # Lógica de interacción y generación
├── assets/             # Recursos multimedia
│   └── logo.png        # Logo de Informática Útil
└── README.md           # Documentación del proyecto
```

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica moderna
- **CSS3**: Grid Layout, Flexbox, Variables CSS, Animaciones
- **JavaScript ES6**: Funciones modernas, DOM manipulation
- **Google Fonts**: Tipografías web optimizadas
- **FontAwesome 6**: Iconografía profesional
- **Responsive Design**: Compatible con todos los dispositivos

## 🎨 Paleta de Colores

| Color | Código | Uso |
|-------|--------|-----|
| Naranja | `#F37121` | Botones primarios, acentos |
| Celeste | `#6CAAB1` | Gradientes, hover states |
| Celeste Oscuro | `#0D444A` | Gradientes, texto |
| Amarillo Claro | `#FFD489` | Fondos de instrucciones |
| Fondo Freepik | `#F7F7F7` | Fondo general |

## 📱 Categorías de Prompts

### 1. 👤 Protagonista
Personajes y objetos centrales (unicornio en patines, gato detective, etc.)

### 2. ⏩ Acción
Actividades y comportamientos (pintando murales, haciendo malabares, etc.)

### 3. 🏔️ Escenario
Ubicaciones y ambientes (desierto musical, biblioteca infinita, etc.)

### 4. 🌿 Elementos Adicionales
Detalles complementarios (mariposas, luces, plantas, etc.)

### 5. 😊 Sensación y Ambiente
Estados emocionales (nostálgico, surreal, épico, etc.)

### 6. 🎬 Composición y Encuadre
Técnicas fotográficas (primer plano, panorámica, POV, etc.)

### 7. 💧 Estilo Visual
Técnicas artísticas (hiperrealista, pixel art, acuarela, etc.)

### 8. 🎨 Paleta de Colores
Esquemas cromáticos (neón, pastel, vintage, etc.)

## 🚀 Cómo Usar

### Instalación
1. Clona o descarga el proyecto
2. Abre `index.html` en tu navegador web
3. ¡Listo para usar!

### Uso Básico
1. **Selecciona una opción** de cada una de las 8 categorías
2. **Haz clic en "GENERAR PROMPT"** para crear tu prompt personalizado
3. **Copia el resultado** con el botón "COPIAR PROMPT"
4. **Usa "NUEVO PROMPT"** para empezar de nuevo

### Servidor Local (Opcional)
```bash
# Navegar al directorio
cd "ruta/al/proyecto/FabricaNew"

# Iniciar servidor Python
python -m http.server 8000

# Abrir en navegador
http://localhost:8000
```

## 🎓 Propósito Educativo

Esta herramienta está diseñada específicamente para:

- **Enseñar estructuración de prompts** para IA de imágenes
- **Experimentar con diferentes combinaciones** de elementos
- **Comprender la importancia** de cada categoría en el resultado final
- **Desarrollar creatividad** en la descripción de imágenes
- **Aprender mejores prácticas** en prompting para IA

## 📊 Estructura de Prompts Generados

Los prompts siguen esta estructura optimizada:

```
Crea una imagen [composición] [estilo] de un [protagonista] 
[acción] en [escenario] [elementos adicionales]. La escena transmite 
[sensación]. Utiliza una paleta de colores [paleta].
```

### Ejemplo de Prompt Generado:
```
Crea una imagen en vista cercana, primer plano estilo arte naïf 
colorido y exagerado de un unicornio en patines pintando murales 
luminosos en un desierto con cactus musicales con mariposas volando 
alrededor. La escena transmite tierno y absurdo. Utiliza una paleta 
de colores pastel arcoíris.
```

## 👩‍🏫 Información del Proyecto

- **Creado por**: Patricia Ceriani
- **Propósito**: Cursos de Inteligencia Artificial Aplicada
- **Canal**: [Informática Útil](https://www.youtube.com/@InformaticaUtilPato)
- **Email**: informaticautil.clases@gmail.com
- **Sitio web**: [Informática Útil](https://sites.google.com/view/informaticautil)

## 🔧 Características Técnicas

### Responsive Breakpoints
- **Desktop**: `>1200px` - 4 columnas
- **Tablet**: `768px-1200px` - 2 columnas  
- **Mobile**: `<768px` - 1 columna

### Fuentes Utilizadas
- **Genos 600**: Títulos principales
- **Fira Sans**: Botones y navegación
- **Recursive**: Texto general
- **Fira Code**: Prompts generados

### Funcionalidades JavaScript
- Validación de formularios en tiempo real
- Generación dinámica de prompts
- Manipulación del DOM para mover botones dinámicamente
- Copia al portapapeles con feedback visual
- Animaciones y transiciones suaves
- **Reseteo automático de estados**: Previene que los botones mantengan estados hover incorrectos
- **Gestión de focus**: Control del estado visual de los botones

### Funciones Principales
- `generarPrompt()`: Valida formularios y construye prompts estructurados
- `moverBotonesAResultados()`: Mueve botones al área de resultados
- `moverBotonesAGrid()`: Retorna botones a su posición inicial  
- `resetearEstilosBotones()`: Limpia estados visuales de botones
- `copiarPrompt()`: Maneja copia al portapapeles con fallback

## 🐛 Resolución de Problemas

### Problemas Comunes
1. **Los iconos no cargan**: Verificar conexión a internet para FontAwesome CDN
2. **Las fuentes no se ven**: Verificar conexión a Google Fonts
3. **El botón copiar no funciona**: Algunos navegadores requieren HTTPS para clipboard API
4. **Botones mantienen estado hover**: El sistema incluye reseteo automático de estilos
5. **Botones no se alinean**: La estructura usa grids separados para mejor control

### Mejoras Implementadas
- **Reseteo de estados visuales**: Los botones vuelven a su estado inicial automáticamente
- **Estructura modular**: Formularios y botones en contenedores independientes  
- **Grid responsivo optimizado**: 4→2→1 columnas para forms, 3→3→1 para botones
- **Gestión mejorada del DOM**: Movimiento fluido de elementos entre contenedores

### Compatibilidad
- **Navegadores modernos**: Chrome, Firefox, Safari, Edge
- **Dispositivos**: Desktop, tablet, móvil
- **Resoluciones**: Desde 320px hasta 4K

## 📄 Licencia

Este proyecto es de uso educativo para los cursos de Patricia Ceriani - Informática Útil.

## 🤝 Contribuciones

Para sugerencias o mejoras, contactar a través de:
- Email: informaticautil.clases@gmail.com
- Instagram: [@informaticautil.clases](https://www.instagram.com/informaticautil.clases/)

---

**Versión**: 2.0  
**Última actualización**: Octubre 2025  
**Cambios recientes**: Estructura modular, botones dinámicos, reseteo automático de estados  
**Desarrollado con**: ❤️ para la educación en IA