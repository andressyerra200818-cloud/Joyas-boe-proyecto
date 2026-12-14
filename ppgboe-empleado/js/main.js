// 1. CAMBIO ENTRE APARTADOS DEL MENÚ LATERAL
const botonesMenu = document.querySelectorAll('.btn-menu');
const secciones = document.querySelectorAll('.seccion');

botonesMenu.forEach(boton => {
    boton.addEventListener('click', () => {
        // Quitar estado activo a todos
        botonesMenu.forEach(b => b.classList.remove('activo'));
        secciones.forEach(s => s.classList.remove('activa'));

        // Activar el botón seleccionado y mostrar su sección
        boton.classList.add('activo');
        const idSeccion = boton.getAttribute('data-seccion');
        document.getElementById(idSeccion).classList.add('activa');
    });
});

// 2. REGISTRAR VENTA CON CÁLCULO AUTOMÁTICO
const formVenta = document.getElementById('form-venta');
const tablaVentas = document.getElementById('tabla-ventas');

formVenta.addEventListener('submit', (e) => {
    e.preventDefault();

    const cliente = document.getElementById('venta-cliente').value;
    const datosJoya = document.getElementById('venta-joya').value.split('|');
    const nombreJoya = datosJoya[0];
    const precioUnitario = Number(datosJoya[1]);
    const cantidad = Number(document.getElementById('venta-cantidad').value);

    const total = (precioUnitario * cantidad).toLocaleString('es-CO');

    const fila = document.createElement('tr');
    fila.innerHTML = `
        <td>${cliente}</td>
        <td>${nombreJoya}</td>
        <td>${cantidad}</td>
        <td>$ ${total}</td>
    `;

    tablaVentas.appendChild(fila);
    document.getElementById('mensaje-venta').textContent = `Venta registrada por $ ${total} COP.`;
    formVenta.reset();
});

// 3. BUSCADOR Y FILTRO DE CATEGORÍAS EN CATÁLOGO
const inputBuscar = document.getElementById('buscar-joya');
const selectCategoria = document.getElementById('filtro-categoria');
const filasCatalogo = document.querySelectorAll('#tabla-catalogo tr');

function filtrarCatalogo() {
    const texto = inputBuscar.value.toLowerCase();
    const categoria = selectCategoria.value;

    filasCatalogo.forEach(fila => {
        const nombre = fila.children[0].textContent.toLowerCase();
        const catFila = fila.children[1].textContent;

        const coincideTexto = nombre.includes(texto);
        const coincideCat = (categoria === 'todas') || (catFila === categoria);

        fila.style.display = (coincideTexto && coincideCat) ? '' : 'none';
    });
}

inputBuscar.addEventListener('keyup', filtrarCatalogo);
selectCategoria.addEventListener('change', filtrarCatalogo);

// 4. AGREGAR CLIENTES
const formCliente = document.getElementById('form-cliente');
const tablaClientes = document.getElementById('tabla-clientes');

formCliente.addEventListener('submit', (e) => {
    e.preventDefault();

    const nombre = document.getElementById('cliente-nombre').value;
    const tel = document.getElementById('cliente-tel').value;
    const ciudad = document.getElementById('cliente-ciudad').value;

    const fila = document.createElement('tr');
    fila.innerHTML = `
        <td>${nombre}</td>
        <td>${tel}</td>
        <td>${ciudad}</td>
        <td><button class="btn-eliminar" onclick="this.closest('tr').remove()">Eliminar</button></td>
    `;

    tablaClientes.appendChild(fila);
    formCliente.reset();
});