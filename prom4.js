const texto = document.getElementById('texto');
const btnCambiar = document.getElementById('btnCambiar');
let estadoOriginal = true;

btnCambiar.addEventListener('click', () => {
    if (estadoOriginal) {
        texto.textContent = "Texto cambiado";
    } else {
        texto.textContent = "Texto original";
    }
    estadoOriginal = !estadoOriginal;
});