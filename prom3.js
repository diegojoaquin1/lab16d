const texto = document.getElementById('texto');
const btnCambiar = document.getElementById('btnCambiar');

btnCambiar.addEventListener('click', () => {
    texto.textContent = "Texto cambiado";
});