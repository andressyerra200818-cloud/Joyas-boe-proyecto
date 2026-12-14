let cantidadCarrito = 0;
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const btnAbrir = document.getElementById('btn-abrir-menu');
const btnCerrar = document.getElementById('btn-cerrar');
function abrirMenu() {
    sidebar.classList.add('activo');
    overlay.classList.add('activo');
}
function cerrarMenu() {
    sidebar.classList.remove('activo');
    overlay.classList.remove('activo');
}
btnAbrir.addEventListener('click', abrirMenu);
btnCerrar.addEventListener('click', cerrarMenu);

// Filtrador
function filtrarCategoria(categoria) {
    const tarjetas = document.querySelectorAll('.product-card');
    tarjetas.forEach(tarjeta => {
        const catTarjeta = tarjeta.getAttribute('data-categoria');
        if (categoria === 'todos' || catTarjeta === categoria) {
            tarjeta.style.display = 'flex';
        } else {
            tarjeta.style.display = 'none';
        }
    });

    cerrarMenu();
}
function buscarProducto() {
    const texto = document.getElementById('input-buscador').value.toLowerCase();
    const tarjetas = document.querySelectorAll('.product-card');

    tarjetas.forEach(tarjeta => {
        const nombre = tarjeta.getAttribute('data-nombre').toLowerCase();
        if (nombre.includes(texto)) {
            tarjeta.style.display = 'flex';
        } else {
            tarjeta.style.display = 'none';
        }
    });
}
// Sumar productos al carrito   
function agregarAlCarrito() {
    cantidadCarrito++;
    document.getElementById('contador-carrito').textContent = cantidadCarrito;
}