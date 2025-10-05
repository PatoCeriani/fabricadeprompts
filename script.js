// Variables globales
const form = document.getElementById('promptForm');
const generateBtn = document.getElementById('generateBtn');
const clearBtn = document.getElementById('clearBtn');
const copyBtn = document.getElementById('copyBtn');
const resultContainer = document.getElementById('resultContainer');
const resultButtons = document.getElementById('resultButtons');
const promptResult = document.getElementById('promptResult');
const errorContainer = document.getElementById('errorContainer');
const copyFeedback = document.getElementById('copyFeedback');

// Elementos del formulario
const elementos = {
    elemento: document.getElementById('elemento'),
    accion: document.getElementById('accion'),
    escenario: document.getElementById('escenario'),
    elementos: document.getElementById('elementos'),
    sensacion: document.getElementById('sensacion'),
    composicion: document.getElementById('composicion'),
    estilo: document.getElementById('estilo'),
    paleta: document.getElementById('paleta')
};

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Generar prompt
    generateBtn.addEventListener('click', generarPrompt);
    
    // Limpiar formulario
    clearBtn.addEventListener('click', limpiarFormulario);
    
    // Copiar prompt
    copyBtn.addEventListener('click', copiarPrompt);
    
    // Validación en tiempo real
    Object.values(elementos).forEach(select => {
        select.addEventListener('change', validarCampo);
    });
    
    // Enter para generar
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            generarPrompt();
        }
    });
});

// Función para validar un campo individual
function validarCampo(e) {
    const campo = e.target;
    const formGroup = campo.closest('.form-group');
    
    if (campo.value) {
        campo.style.borderColor = '#F37121';
        formGroup.style.transform = 'scale(1.02)';
        setTimeout(() => {
            formGroup.style.transform = 'scale(1)';
        }, 200);
    } else {
        campo.style.borderColor = '#0D444A';
    }
    
    // Ocultar mensaje de error si existe
    if (errorContainer && !errorContainer.classList.contains('hidden')) {
        errorContainer.classList.add('hidden');
    }
}

// Función para validar todos los campos
function validarFormulario() {
    const camposVacios = [];
    
    Object.entries(elementos).forEach(([nombre, elemento]) => {
        if (!elemento.value) {
            camposVacios.push(nombre);
            elemento.style.borderColor = '#e74c3c';
            
            // Animación de shake para campos vacíos
            const formGroup = elemento.closest('.form-group');
            formGroup.style.animation = 'shake 0.5s ease-in-out';
            setTimeout(() => {
                formGroup.style.animation = '';
            }, 500);
        } else {
            elemento.style.borderColor = '#F37121';
        }
    });
    
    return camposVacios.length === 0;
}

// Función para generar el prompt
function generarPrompt() {
    // Validar formulario
    if (!validarFormulario()) {
        mostrarError();
        return;
    }
    
    // Ocultar error si existe
    errorContainer.classList.add('hidden');
    
    // Obtener valores
    const valores = {};
    Object.entries(elementos).forEach(([nombre, elemento]) => {
        valores[nombre] = elemento.value;
    });
    
    // Construir el prompt según la estructura especificada
    const prompt = construirPrompt(valores);
    
    // Mostrar resultado
    mostrarResultado(prompt);
    
    // Scroll suave al resultado
    setTimeout(() => {
        resultContainer.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
        });
    }, 100);
}

// Función para construir el prompt con la estructura especificada
function construirPrompt(valores) {
    // Estructura: "Crea una imagen [composición] [estilo] de un [elemento principal] [acción] en [escenario] [detalles]. La escena transmite [sensación]. Utiliza una paleta de colores [paleta]."
    
    const prompt = `Crea una imagen ${valores.composicion} ${valores.estilo} de un ${valores.elemento} ${valores.accion} en ${valores.escenario} ${valores.elementos}. La escena transmite ${valores.sensacion}. Utiliza una paleta de colores ${valores.paleta}.`;
    
    return prompt;
}

// Función para mostrar el resultado
function mostrarResultado(prompt) {
    promptResult.textContent = prompt;
    
    // Mover botones al área de resultados
    moverBotonesAResultados();
    
    resultContainer.classList.remove('hidden');
    
    // Animación de aparición
    resultContainer.style.opacity = '0';
    resultContainer.style.transform = 'translateY(30px)';
    
    setTimeout(() => {
        resultContainer.style.transition = 'all 0.5s ease-out';
        resultContainer.style.opacity = '1';
        resultContainer.style.transform = 'translateY(0)';
    }, 50);
    
    // Efecto de escritura
    escribirTexto(promptResult, prompt);
}

// Función para efecto de escritura
function escribirTexto(elemento, texto) {
    elemento.textContent = '';
    let i = 0;
    
    function escribir() {
        if (i < texto.length) {
            elemento.textContent += texto.charAt(i);
            i++;
            setTimeout(escribir, 20);
        }
    }
    
    escribir();
}

// Función para mostrar error
function mostrarError() {
    errorContainer.classList.remove('hidden');
    
    // Scroll al error
    setTimeout(() => {
        errorContainer.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
        });
    }, 100);
    
    // Auto-ocultar después de 5 segundos
    setTimeout(() => {
        if (!errorContainer.classList.contains('hidden')) {
            errorContainer.classList.add('hidden');
        }
    }, 5000);
}

// Función para copiar el prompt
async function copiarPrompt() {
    const texto = promptResult.textContent;
    
    try {
        await navigator.clipboard.writeText(texto);
        mostrarFeedbackCopia();
    } catch (err) {
        // Fallback para navegadores que no soportan clipboard API
        copiarTextoFallback(texto);
    }
}

// Función fallback para copiar texto
function copiarTextoFallback(texto) {
    const textArea = document.createElement('textarea');
    textArea.value = texto;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
        document.execCommand('copy');
        mostrarFeedbackCopia();
    } catch (err) {
        console.error('Error al copiar:', err);
        alert('No se pudo copiar el texto. Por favor, selecciona y copia manualmente.');
    }
    
    document.body.removeChild(textArea);
}

// Función para mostrar feedback de copia
function mostrarFeedbackCopia() {
    copyFeedback.classList.remove('hidden');
    
    // Animación del botón
    copyBtn.style.transform = 'scale(0.95)';
    copyBtn.style.background = '#F37121';
    
    setTimeout(() => {
        copyBtn.style.transform = 'scale(1)';
        copyBtn.style.background = '#6CAAB1';
    }, 200);
    
    // Auto-ocultar feedback
    setTimeout(() => {
        copyFeedback.classList.add('hidden');
    }, 3000);
}

// Función para limpiar formulario
// Función para resetear los estilos de los botones
function resetearEstilosBotones() {
    // Resetear el botón copiar específicamente
    copyBtn.style.transform = '';
    copyBtn.style.backgroundColor = '';
    copyBtn.style.boxShadow = '';
    
    // Resetear todos los botones
    [generateBtn, copyBtn, clearBtn].forEach(btn => {
        btn.style.transform = '';
        btn.style.backgroundColor = '';
        btn.style.boxShadow = '';
        btn.blur(); // Quitar el focus que puede mantener el estado hover
    });
}

function limpiarFormulario() {
    // Limpiar todos los selects
    Object.values(elementos).forEach(elemento => {
        elemento.value = '';
        elemento.style.borderColor = '#ddd';
    });
    
    // Resetear estilos de los botones (especialmente el botón copiar)
    resetearEstilosBotones();
    
    // Mover botones de vuelta al grid
    moverBotonesAGrid();
    
    // Ocultar resultado y errores
    resultContainer.classList.add('hidden');
    errorContainer.classList.add('hidden');
    copyFeedback.classList.add('hidden');
    
    // Animación de limpieza
    const formGroups = document.querySelectorAll('.form-group');
    formGroups.forEach((group, index) => {
        setTimeout(() => {
            group.style.transform = 'scale(0.95)';
            setTimeout(() => {
                group.style.transform = 'scale(1)';
            }, 100);
        }, index * 50);
    });
    
    // Scroll al inicio del formulario
    setTimeout(() => {
        form.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start' 
        });
    }, 200);
}

// Función para generar prompt aleatorio (Easter egg)
function generarPromptAleatorio() {
    Object.entries(elementos).forEach(([nombre, elemento]) => {
        const opciones = Array.from(elemento.options).slice(1); // Excluir la primera opción vacía
        const opcionAleatoria = opciones[Math.floor(Math.random() * opciones.length)];
        elemento.value = opcionAleatoria.value;
        
        // Animación
        elemento.style.transform = 'scale(1.05)';
        setTimeout(() => {
            elemento.style.transform = 'scale(1)';
        }, 200);
    });
    
    // Generar prompt automáticamente
    setTimeout(() => {
        generarPrompt();
    }, 1000);
}

// Easter egg: Triple click en el título
let clickCount = 0;
let clickTimer = null;

document.querySelector('h1').addEventListener('click', function() {
    clickCount++;
    
    if (clickTimer) {
        clearTimeout(clickTimer);
    }
    
    clickTimer = setTimeout(() => {
        if (clickCount === 3) {
            generarPromptAleatorio();
        }
        clickCount = 0;
    }, 500);
});

// Función para manejar errores de red (si se añaden APIs externas)
function manejarError(error) {
    console.error('Error:', error);
    
    const errorPersonalizado = document.createElement('div');
    errorPersonalizado.className = 'error-container';
    errorPersonalizado.innerHTML = `
        <i class="fas fa-exclamation-triangle"></i>
        <span>Ha ocurrido un error inesperado. Por favor, intenta nuevamente.</span>
    `;
    
    document.querySelector('.prompt-generator').appendChild(errorPersonalizado);
    
    setTimeout(() => {
        errorPersonalizado.remove();
    }, 5000);
}

// Funciones de utilidad
function capitalizar(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function formatearTexto(texto) {
    return texto.trim().replace(/\s+/g, ' ');
}

// Manejo de eventos de teclado para accesibilidad
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + R para limpiar formulario
    if ((e.ctrlKey || e.metaKey) && e.key === 'r') {
        e.preventDefault();
        limpiarFormulario();
    }
    
    // Ctrl/Cmd + Enter para generar prompt
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        generarPrompt();
    }
    
    // Ctrl/Cmd + C cuando el resultado está visible para copiar
    if ((e.ctrlKey || e.metaKey) && e.key === 'c' && !resultContainer.classList.contains('hidden')) {
        if (window.getSelection().toString() === '') {
            e.preventDefault();
            copiarPrompt();
        }
    }
});

// Inicialización cuando se carga la página
window.addEventListener('load', function() {
    // Precargar algunas animaciones
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease-in';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
    
    // Configurar tooltips si es necesario
    configurarTooltips();
});

// Función para configurar tooltips (opcional)
function configurarTooltips() {
    const elementos = document.querySelectorAll('[title]');
    elementos.forEach(elemento => {
        elemento.addEventListener('mouseenter', function() {
            // Implementar tooltip personalizado si se requiere
        });
    });
}

// Funciones para mover botones dinámicamente
function moverBotonesAResultados() {
    // Ocultar el contenedor de botones completo
    const buttonsContainer = document.getElementById('buttonsContainer');
    if (buttonsContainer) {
        buttonsContainer.style.display = 'none';
    }
    
    // Mover botones al área de resultados
    resultButtons.appendChild(generateBtn);
    resultButtons.appendChild(copyBtn);
    resultButtons.appendChild(clearBtn);
    
    // Mostrar contenedor de botones de resultados
    resultButtons.classList.remove('hidden');
}

function moverBotonesAGrid() {
    // Resetear estilos antes de mover
    resetearEstilosBotones();
    
    // Obtener las celdas de botones originales
    const buttonsContainer = document.getElementById('buttonsContainer');
    const buttonCells = buttonsContainer.querySelectorAll('.button-cell');
    
    // Mover botones de vuelta a sus celdas originales
    if (buttonCells[0]) {
        buttonCells[0].appendChild(generateBtn);
    }
    
    if (buttonCells[1]) {
        buttonCells[1].appendChild(copyBtn);
    }
    
    if (buttonCells[2]) {
        buttonCells[2].appendChild(clearBtn);
    }
    
    // Mostrar el contenedor de botones
    if (buttonsContainer) {
        buttonsContainer.style.display = 'grid';
    }
    
    // Ocultar contenedor de botones de resultados
    resultButtons.classList.add('hidden');
}

// Manejo de modo sin conexión
window.addEventListener('online', function() {
    console.log('Conexión restaurada');
});

window.addEventListener('offline', function() {
    console.log('Sin conexión - La aplicación seguirá funcionando');
});

// Export para testing (si se requiere)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        generarPrompt,
        construirPrompt,
        validarFormulario,
        limpiarFormulario
    };
}