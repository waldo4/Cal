document.addEventListener('DOMContentLoaded', () => {
    const valorProductoInput = document.getElementById('valorProducto');
    const costoEnvioInput = document.getElementById('costoEnvio');
    const ivaInput = document.getElementById('iva');
    const costoAdquisicionInput = document.getElementById('costoAdquisicion');
    const calcularBtn = document.getElementById('calcularBtn');
    const gananciaNetaSpan = document.getElementById('gananciaNeta');

    calcularBtn.addEventListener('click', () => {
        // Obtener los valores y convertirlos a números flotantes
        // Si el campo está vacío, parseFloat devuelve NaN, que manejamos con isNaN
        const valorProducto = parseFloat(valorProductoInput.value) || 0;
        const costoEnvio = parseFloat(costoEnvioInput.value) || 0;
        const ivaPorcentaje = parseFloat(ivaInput.value) || 0;
        const costoAdquisicion = parseFloat(costoAdquisicionInput.value) || 0;

        // Validación simple: asegurar que los valores sean no negativos
        if (valorProducto < 0 || costoEnvio < 0 || ivaPorcentaje < 0 || costoAdquisicion < 0) {
            alert('Por favor, ingresa valores numéricos positivos en todos los campos.');
            gananciaNetaSpan.textContent = '€0.00';
            return;
        }

        // Calcular el IVA sobre el valor del producto
        const ivaCalculado = (valorProducto * ivaPorcentaje) / 100;

        // Calcular la ganancia neta
        // Ingresos: Valor del producto
        // Egresos: Costo de adquisición + Costo de envío + IVA
        const gananciaNeta = valorProducto - (costoAdquisicion + costoEnvio + ivaCalculado);

        // Mostrar el resultado formateado a dos decimales
        gananciaNetaSpan.textContent = `€${gananciaNeta.toFixed(2)}`;
    });

    // --- Lógica del Service Worker para PWA ---
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/service-worker.js')
                .then(registration => {
                    console.log('ServiceWorker registrado con éxito:', registration);
                })
                .catch(error => {
                    console.log('Fallo el registro del ServiceWorker:', error);
                });
        });
    }
});