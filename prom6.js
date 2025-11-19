let contador = 0;
const spanContador = document.getElementById('contador');
const btnIncrementar = document.getElementById('btnIncrementar');
const btnDecrementar = document.getElementById('btnDecrementar');
const mensaje = document.getElementById('mensaje');

btnIncrementar.addEventListener('click', () => {
    contador++;
    actualizarContador();
});

btnDecrementar.addEventListener('click', () => {
    if (contador > 0) {
        contador--;
        mensaje.textContent = '';
    } else {
        mensaje.textContent = 'El contador no puede ser menor a 0';
        mensaje.style.color = 'red';
    }
    actualizarContador();
});

function actualizarContador() {
    spanContador.textContent = contador;
}