// Elemento HTML que mostrará el texto
const textoTiempo = document.getElementById('texto_tiempo');

// Función que actualiza la pantalla (Equivalente a actualizar_pantalla en gui.py)
function actualizarPantalla(texto, terminado) {
    textoTiempo.innerText = texto;
    if (terminado) {
        textoTiempo.classList.add('terminado'); // Cambia a rojo y más grande
    }
}

// Función de cuenta regresiva (Equivalente a cuenta_regresiva en font.py)
function cuentaRegresiva(segundos) {
    const intervalo = setInterval(() => {
        if (segundos > 0) {
            // 1. Minutos y segundos sobrantes
            let minutos = Math.floor(segundos / 60);
            let seg = segundos % 60;

            // 2. Horas y minutos sobrantes
            let horas = Math.floor(minutos / 60);
            minutos = minutos % 60;

            // 3. Días y horas restantes
            let dias = Math.floor(horas / 24);
            horas = horas % 24;

            // 4. Formatear con ceros a la izquierda (ej: 05 en vez de 5)
            const strDias = String(dias).padStart(2, '0');
            const strHoras = String(horas).padStart(2, '0');
            const strMin = String(minutos).padStart(2, '0');
            const strSeg = String(seg).padStart(2, '0');

            const tiempoFormateado = `${strDias}:${strHoras}:${strMin}:${strSeg}`;

            // Enviamos el tiempo a la interfaz
            actualizarPantalla(tiempoFormateado, false);
            
            segundos--;
        } else {
            // Detener el intervalo cuando llega a cero
            clearInterval(intervalo);
            
            // Mensaje final
            actualizarPantalla("00:00:00:00\n¡Es el 18 de Septiembre Pariente!!!!!", true);
        }
    }, 1000); // Se ejecuta cada 1000 milisegundos (1 segundo)
}

// Iniciamos el contador con 3567000 segundos (mismo valor que tenías en Python)
cuentaRegresiva(3567000);