// 1. NAVEGACIÓN ENTRE APARTADOS DEL MENÚ
const botonesMenu = document.querySelectorAll('.btn-menu');
const secciones = document.querySelectorAll('.seccion');

botonesMenu.forEach(boton => {
    boton.addEventListener('click', () => {
        // Quitar clase activo a todos los botones y secciones
        botonesMenu.forEach(b => b.classList.remove('activo'));
        secciones.forEach(s => s.classList.remove('activa'));

        // Activar el botón seleccionado y mostrar su sección
        boton.classList.add('activo');
        const id = boton.getAttribute('data-seccion');
        document.getElementById(id).classList.add('activa');
    });
});

// 2. AGREGAR JOYAS AL INVENTARIO Y ACTUALIZAR TABLA DE RESUMEN
const formJoya = document.getElementById('form-joya');
const tablaJoyas = document.getElementById('tabla-joyas');
const tablaResumenStock = document.getElementById('tabla-resumen-stock');

formJoya.addEventListener('submit', (e) => {
    e.preventDefault(); // Evita que la página se recargue

    const nombre = document.getElementById('joya-nombre').value;
    const cat = document.getElementById('joya-cat').value;
    const precio = Number(document.getElementById('joya-precio').value).toLocaleString('es-CO');

    // Crear fila en la tabla de Inventario
    const fila = document.createElement('tr');
    fila.innerHTML = `
        <td>${nombre}</td>
        <td>${cat}</td>
        <td>$ ${precio}</td>
        <td><button class="btn-eliminar" onclick="eliminarJoya(this, '${nombre}')">Eliminar</button></td>
    `;
    tablaJoyas.appendChild(fila);

    // Crear también la fila en la tabla de Ventas y Stock del Resumen General
    const filaResumen = document.createElement('tr');
    filaResumen.innerHTML = `
        <td>${nombre}</td>
        <td>0 unidades</td>
        <td>5 disp.</td>
    `;
    tablaResumenStock.appendChild(filaResumen);

    formJoya.reset(); // Limpiar formulario
});

// 3. REGISTRAR EMPLEADOS
const formEmp = document.getElementById('form-emp');
const tablaEmp = document.getElementById('tabla-emp');

formEmp.addEventListener('submit', (e) => {
    e.preventDefault();

    const nombre = document.getElementById('emp-nombre').value;
    const cargo = document.getElementById('emp-cargo').value;

    const fila = document.createElement('tr');
    fila.innerHTML = `
        <td>${nombre}</td>
        <td>${cargo}</td>
        <td><button class="btn-eliminar" onclick="eliminarEmpleado(this)">Eliminar</button></td>
    `;

    tablaEmp.appendChild(fila);
    actualizarEmpleados();
    formEmp.reset();
});

// 4. ELIMINAR JOYAS (DE INVENTARIO Y DE RESUMEN)
function eliminarJoya(boton, nombreProducto) {
    // Eliminar fila de la tabla Inventario
    boton.closest('tr').remove();

    // Buscar y eliminar esa misma joya en la tabla del Resumen General
    const filasResumen = tablaResumenStock.querySelectorAll('tr');
    filasResumen.forEach(fila => {
        if (fila.children[0].textContent === nombreProducto) {
            fila.remove();
        }
    });
}

// 5. ELIMINAR EMPLEADOS Y ACTUALIZAR CONTADOR
function eliminarEmpleado(boton) {
    boton.closest('tr').remove();
    actualizarEmpleados();
}

function actualizarEmpleados() {
    document.getElementById('conteo-emp').textContent = tablaEmp.querySelectorAll('tr').length;
}