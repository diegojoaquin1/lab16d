const btnModo = document.getElementById('btnModo');
const body = document.body;

btnModo.addEventListener('click', () => {
    body.classList.toggle('oscuro');
    btnModo.textContent = body.classList.contains('oscuro') ? 'Desactivar Modo Oscuro' : 'Activar Modo Oscuro';
});