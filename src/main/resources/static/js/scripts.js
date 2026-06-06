window.addEventListener('DOMContentLoaded', event => {

    // Navbar shrink function
    var navbarShrink = function () {
        const navbarCollapsible = document.body.querySelector('#mainNav');
        if (!navbarCollapsible) {
            return;
        }
        if (window.scrollY === 0) {
            navbarCollapsible.classList.remove('navbar-shrink')
        } else {
            navbarCollapsible.classList.add('navbar-shrink')
        }

    };

    // Shrink the navbar 
    navbarShrink();

    // Shrink the navbar when page is scrolled
    document.addEventListener('scroll', navbarShrink);

    // Activate Bootstrap scrollspy on the main nav element
    const mainNav = document.body.querySelector('#mainNav');
    if (mainNav) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#mainNav',
            rootMargin: '0px 0px -40%',
        });
    };

    // Collapse responsive navbar when toggler is visible
    const navbarToggler = document.body.querySelector('.navbar-toggler');
    const responsiveNavItems = [].slice.call(
        document.querySelectorAll('#navbarResponsive .nav-link')
    );
    responsiveNavItems.map(function (responsiveNavItem) {
        responsiveNavItem.addEventListener('click', () => {
            if (window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click();
            }
        });
    });

});
    function mostrarUsuarios() {
        fetch('/usuarios')
            .then(res => res.json())
            .then(data => {
                let html = '<h3>Usuarios Registrados</h3><table class="table table-striped">';
                html += '<thead><tr><th>Nombre</th><th>Email</th></tr></thead><tbody>';
                data.forEach(u => {
                    html += `<tr><td>${u.usuario}</td><td>${u.email}</td></tr>`;
                });
                html += '</tbody></table>';
                document.getElementById('tablaContenido').innerHTML = html;
                document.getElementById('tablaModal').style.display = 'block';
            });
    }

    function mostrarMascotas() {
        fetch('/mascotas')
            .then(res => res.json())
            .then(data => {
                let html = '<h3>Mascotas Disponibles</h3><table class="table table-striped">';
                html += '<thead><tr><th>Nombre</th><th>Especie</th><th>Edad</th></tr></thead><tbody>';
                data.forEach(m => {
                    html += `<tr><td>${m.nombre}</td><td>${m.especie}</td><td>${m.edad}</td></tr>`;
                });
                html += '</tbody></table>';
                document.getElementById('tablaContenido').innerHTML = html;
                document.getElementById('tablaModal').style.display = 'block';
            });
    }

function cerrarModal() {
    document.getElementById('tablaModal').style.display = 'none';
}

function mostrarLogin() {
    document.getElementById('loginModal').style.display = 'flex';
}

function cerrarLogin() {
    document.getElementById('loginModal').style.display = 'none';
}

function mostrarFormLogin() {
    document.getElementById('loginModal').style.display = 'none';
    document.getElementById('formLoginModal').style.display = 'flex';
}

function cerrarFormLogin() {
    document.getElementById('formLoginModal').style.display = 'none';
    document.getElementById('loginUsuario').value = '';
    document.getElementById('loginContrasena').value = '';
    document.getElementById('mensajeLogin').innerHTML = '';
}

function mostrarFormRegistro() {
    document.getElementById('loginModal').style.display = 'none';
    document.getElementById('formRegistroModal').style.display = 'flex';
}

function cerrarFormRegistro() {
    document.getElementById('formRegistroModal').style.display = 'none';
    document.getElementById('regUsuario').value = '';
    document.getElementById('regEmail').value = '';
    document.getElementById('regContrasena').value = '';
    document.getElementById('mensajeRegistro').innerHTML = '';
}

function registrar() {
    const usuario = document.getElementById('regUsuario').value;
    const email = document.getElementById('regEmail').value;
    const contrasena = document.getElementById('regContrasena').value;

    fetch('/registro', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `usuario=${usuario}&contrasena=${contrasena}&email=${email}`
    })
    .then(res => res.text())
    .then(data => {
        if (data === 'ok') {
            document.getElementById('mensajeRegistro').innerHTML = '<span class="text-success">¡Registro exitoso!</span>';
            setTimeout(() => cerrarFormRegistro(), 2000);
        }
    });
}
function iniciarSesion(event) {
    event.preventDefault();
    const usuario = document.getElementById('loginUsuario').value;
    const contrasena = document.getElementById('loginContrasena').value;

    fetch(`/principal?usuario=${usuario}&contrasena=${contrasena}`)
        .then(res => res.text())
        .then(data => {
            if (data === 'ok') {
                sessionStorage .setItem('usuarioActivo', usuario);
                actualizarNavbar();
                cerrarFormLogin();
            } else {
                document.getElementById('mensajeLogin').innerHTML = '<span class="text-danger">Usuario o contraseña incorrectos</span>';
            }
        });
}

function actualizarNavbar() {
    const usuario = sessionStorage .getItem('usuarioActivo');
    const navbar = document.getElementById('navbarBrand');
    const btnCerrarSesion = document.getElementById('btnCerrarSesion');
    if (usuario) {
        navbar.textContent = 'Bienvenido/a, ' + usuario;
        btnCerrarSesion.style.display = 'block';
    } else {
        navbar.textContent = 'Bienvenido/a';
        btnCerrarSesion.style.display = 'none';
    }
}

document.addEventListener('DOMContentLoaded', actualizarNavbar);

function cargarMascotas() {
    fetch('/mascotas')
        .then(res => res.json())
        .then(data => {
            window.todasLasMascotasCache = data;
            mostrarTarjetasMascotas(data);
        });
}

function mostrarTarjetasMascotas(data) {
    const contenedor = document.getElementById('contenedorMascotas');
    contenedor.innerHTML = '';
    if (data.length === 0) {
        contenedor.innerHTML = '<p class="text-center text-muted">No se encontraron mascotas.<br></p>';
        return;
    }
    data.forEach(m => {
        contenedor.innerHTML += `
        <div class="row gx-0 mb-5 justify-content-center">
            <div class="col-lg-10">
                <div style="border: 3px solid #64a19d; border-radius: 10px; display: flex; overflow: hidden;">
                    <div style="width: 45%; min-height: 300px;">
                        <img style="width:100%; height:100%; object-fit:cover;" src="${m.foto}" alt="${m.nombre}" />
                    </div>
                    <div style="width: 55%; padding: 30px; background: white; display: flex; flex-direction: column; justify-content: space-between;">
                        <div>
                            <p><strong>Nombre:</strong> ${m.nombre}</p>
                            <p><strong>Edad:</strong> ${m.edad} años</p>
                            <p><strong>Sexo:</strong> ${m.sexo}</p>
                            <p><strong>Especie:</strong> ${m.especie}</p>
                            <p><strong>Raza:</strong> ${m.raza}</p>
                            <p><strong>Condiciones:</strong> ${m.condiciones}</p>
                            <p><strong>Personalidad:</strong> ${m.personalidad}</p>
                        </div>
                        <div>
                            <button class="btn btn-primary" onclick="abrirAdopcion(${m.id}, '${m.nombre}')">Adoptar</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>`;
    });
}

document.addEventListener('DOMContentLoaded', cargarMascotas);

function abrirAdopcion(id, nombre) {
    document.getElementById('adopcionMascotaId').value = id;
    document.getElementById('nombreMascotaAdopcion').textContent = nombre;
    document.getElementById('mensajeAdopcion').innerHTML = '';
    document.getElementById('adopcionModal').style.display = 'flex';
}

function cerrarAdopcion() {
    document.getElementById('adopcionModal').style.display = 'none';
    document.getElementById('adopNombre').value = '';
    document.getElementById('adopCedula').value = '';
    document.getElementById('adopTelefono').value = '';
    document.getElementById('adopEmail').value = '';
    document.getElementById('adopDireccion').value = '';
    document.getElementById('adopVivienda').value = '';
    document.getElementById('adopOtrasMascotas').value = '';
    document.getElementById('mensajeAdopcion').innerHTML = '';
}

function enviarAdopcion() {
    const mascotaId = document.getElementById('adopcionMascotaId').value;
    const mascotaNombre = document.getElementById('nombreMascotaAdopcion').textContent;
    const nombreCompleto = document.getElementById('adopNombre').value;
    const cedula = document.getElementById('adopCedula').value;
    const telefono = document.getElementById('adopTelefono').value;
    const email = document.getElementById('adopEmail').value;
    const direccion = document.getElementById('adopDireccion').value;
    const tipoVivienda = document.getElementById('adopVivienda').value;
    const otrosMascotas = document.getElementById('adopOtrasMascotas').value;

    fetch('/adopcion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `mascotaId=${mascotaId}&mascotaNombre=${mascotaNombre}&nombreCompleto=${nombreCompleto}&cedula=${cedula}&telefono=${telefono}&email=${email}&direccion=${direccion}&tipoVivienda=${tipoVivienda}&otrosMascotas=${otrosMascotas}`
    })
    .then(res => res.text())
    .then(data => {
        if (data === 'ok') {
            document.getElementById('mensajeAdopcion').innerHTML = '<span class="text-success">¡Gracias! Te estaremos contactando pronto.</span>';
            setTimeout(() => cerrarAdopcion(), 3000);
        }
    });
    
}

function cerrarSesion() {
    sessionStorage .removeItem('usuarioActivo');
    actualizarNavbar();
}

let calDate = new Date();

function renderCal() {
    const year = calDate.getFullYear();
    const month = calDate.getMonth();
    const monthName = new Intl.DateTimeFormat('es-ES', { month: 'long' }).format(calDate);
    document.getElementById('calTitle').innerText = `${monthName} ${year}`;

    const firstDay = new Date(year, month, 1).getDay();
    const lastDay = new Date(year, month + 1, 0).getDate();
    const today = new Date();
    const container = document.getElementById('calDays');
    container.innerHTML = '';

    for (let x = 0; x < firstDay; x++) {
        const empty = document.createElement('div');
        container.appendChild(empty);
    }

    for (let i = 1; i <= lastDay; i++) {
        const day = document.createElement('div');
        day.innerText = i;
        day.style.cssText = 'aspect-ratio:1; display:flex; align-items:center; justify-content:center; border-radius:10px; font-size:0.85rem; color:#1f2937;';
        if (i === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
            day.style.background = '#64a19d ';
            day.style.color = 'white';
            day.style.fontWeight = 'bold';
        }
        container.appendChild(day);
    }
}

function calPrev() { calDate.setMonth(calDate.getMonth() - 1); renderCal(); }
function calNext() { calDate.setMonth(calDate.getMonth() + 1); renderCal(); }

document.addEventListener('DOMContentLoaded', renderCal);

function abrirCita(servicio) {
    document.getElementById('citaServicio').value = servicio;
    document.getElementById('nombreServicioCita').textContent = servicio;
    document.getElementById('mensajeCita').innerHTML = '';
    document.getElementById('citaModal').style.display = 'flex';
}

function cerrarCita() {
    document.getElementById('citaModal').style.display = 'none';
    document.getElementById('citaNombre').value = '';
    document.getElementById('citaTelefono').value = '';
    document.getElementById('citaMascota').value = '';
    document.getElementById('citaFecha').value = '';
    document.getElementById('citaHora').value = '';
    document.getElementById('mensajeCita').innerHTML = '';
}

function enviarCita() {
    const nombreDueno = document.getElementById('citaNombre').value;
    const telefono = document.getElementById('citaTelefono').value;
    const nombreMascota = document.getElementById('citaMascota').value;
    const servicio = document.getElementById('citaServicio').value;
    const fecha = document.getElementById('citaFecha').value;
    const hora = document.getElementById('citaHora').value;

    fetch('/cita', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `nombreDueno=${nombreDueno}&telefono=${telefono}&nombreMascota=${nombreMascota}&servicio=${servicio}&fecha=${fecha}&hora=${hora}`
    })
    .then(res => res.text())
    .then(data => {
        if (data === 'ok') {
            document.getElementById('mensajeCita').innerHTML = '<span class="text-success">¡Cita agendada! Te estaremos contactando pronto.</span>';
            setTimeout(() => cerrarCita(), 3000);
        }
    });
}

function mostrarAdopciones() {
    fetch('/adopciones')
        .then(res => res.json())
        .then(data => {
            let html = '<h3>Solicitudes de Adopción</h3><table class="table table-striped">';
            html += '<thead><tr><th>Mascota</th><th>Nombre</th><th>Cédula</th><th>Teléfono</th><th>Email</th><th>Dirección</th><th>Vivienda</th><th>Otras mascotas</th></tr></thead><tbody>';
            data.forEach(a => {
                html += `<tr>
                    <td>${a.mascotaNombre}</td>
                    <td>${a.nombreCompleto}</td>
                    <td>${a.cedula}</td>
                    <td>${a.telefono}</td>
                    <td>${a.email}</td>
                    <td>${a.direccion}</td>
                    <td>${a.tipoVivienda}</td>
                    <td>${a.otrosMascotas}</td>
                </tr>`;
            });
            html += '</tbody></table>';
            document.getElementById('tablaContenido').innerHTML = html;
            document.getElementById('tablaModal').style.display = 'block';
        });
}

function mostrarCitas() {
    fetch('/citas')
        .then(res => res.json())
        .then(data => {
            let html = '<h3>Citas Agendadas</h3><table class="table table-striped">';
            html += '<thead><tr><th>Dueño</th><th>Teléfono</th><th>Mascota</th><th>Servicio</th><th>Fecha</th><th>Hora</th></tr></thead><tbody>';
            data.forEach(c => {
                html += `<tr>
                    <td>${c.nombreDueno}</td>
                    <td>${c.telefono}</td>
                    <td>${c.nombreMascota}</td>
                    <td>${c.servicio}</td>
                    <td>${c.fecha}</td>
                    <td>${c.hora}</td>
                </tr>`;
            });
            html += '</tbody></table>';
            document.getElementById('tablaContenido').innerHTML = html;
            document.getElementById('tablaModal').style.display = 'block';
        });
}

let todosLosProductos = [];

function cargarProductos() {
    fetch('/productos')
        .then(res => res.json())
        .then(data => {
            todosLosProductos = data;
            mostrarProductos(data);
        });
}

function filtrarProductos(categoria) {
    if (categoria === 'todos') {
        mostrarProductos(todosLosProductos);
    } else {
        const filtrados = todosLosProductos.filter(p => p.categoria === categoria);
        mostrarProductos(filtrados);
    }
}

function mostrarProductos(productos) {
    const contenedor = document.getElementById('contenedorProductos');
    contenedor.innerHTML = '';
    productos.forEach(p => {
        contenedor.innerHTML += `
        <div class="col-md-3 mb-4">
            <div style="border: 3px solid #64a19d; border-radius:10px; background:white; height:100%; overflow:hidden;">
                <img src="${p.foto}" alt="${p.nombre}" style="width:100%; height:180px; object-fit:cover;" 
                     onerror="this.src='assets/img/favicon.ico'"/>
                <div style="padding:15px;">
                    <span style="background:#64a19d; color:white; padding:3px 10px; border-radius:20px; font-size:0.8rem;">${p.categoria}</span>
                    <h5 class="mt-2">${p.nombre}</h5>
                    <p class="text-muted" style="font-size:0.9rem;">${p.descripcion}</p>
                    <p><strong>$${p.precio.toLocaleString()}</strong></p>
                    <button class="btn btn-primary w-100 mt-2" 
                        ${p.stock > 0 ? `onclick="abrirCompra(${p.id}, '${p.nombre}', ${p.precio})"` : 'disabled'}
                        style="${p.stock <= 0 ? 'opacity:0.5;cursor:not-allowed;' : ''}">
                        ${p.stock > 0 ? 'Comprar' : 'Agotado'}
                    </button>
                </div>
            </div>
        </div>`;
    });
}

document.addEventListener('DOMContentLoaded', cargarProductos);

function abrirCompra(id, nombre, precio) {
    document.getElementById('compraProductoId').value = id;
    document.getElementById('nombreProductoCompra').textContent = nombre;
    document.getElementById('precioProductoCompra').textContent = '$' + precio.toLocaleString();
    document.getElementById('compraPrecioUnitario').value = precio;
    document.getElementById('compraCantidad').value = 1;
    document.getElementById('compraTotal').textContent = '$' + precio.toLocaleString();
    document.getElementById('mensajeCompra').innerHTML = '';
    document.getElementById('compraModal').style.display = 'flex';
}

function actualizarTotal() {
    const cantidad = parseInt(document.getElementById('compraCantidad').value) || 1;
    const precio = parseFloat(document.getElementById('compraPrecioUnitario').value);
    const total = cantidad * precio;
    document.getElementById('compraTotal').textContent = '$' + total.toLocaleString();
}

function cerrarCompra() {
    document.getElementById('compraModal').style.display = 'none';
    document.getElementById('compraNombre').value = '';
    document.getElementById('compraTelefono').value = '';
    document.getElementById('compraDireccion').value = '';
    document.getElementById('compraMetodoPago').value = '';
    document.getElementById('compraCantidad').value = 1;
    document.getElementById('numeroNequi').value = '';
    document.getElementById('panelNequi').style.display = 'none';
    document.getElementById('mensajeCompra').innerHTML = '';
}

function enviarCompra() {
    const productoId = document.getElementById('compraProductoId').value;
    const productoNombre = document.getElementById('nombreProductoCompra').textContent;
    const cantidad = document.getElementById('compraCantidad').value;
    const nombre = document.getElementById('compraNombre').value;
    const telefono = document.getElementById('compraTelefono').value;
    const direccion = document.getElementById('compraDireccion').value;
    const metodoPago = document.getElementById('compraMetodoPago').value;
    const numeroNequi = document.getElementById('numeroNequi').value;

    if (!nombre || !telefono || !direccion || !metodoPago) {
        document.getElementById('mensajeCompra').innerHTML = '<span class="text-danger">Por favor completa todos los campos.</span>';
        return;
    }

    if (metodoPago === 'Nequi' && numeroNequi.length < 10) {
        document.getElementById('mensajeCompra').innerHTML = '<span class="text-danger">Por favor ingresa tu número de Nequi válido.</span>';
        return;
    }

    // Simular procesando pago por Nequi
    if (metodoPago === 'Nequi') {
        document.getElementById('mensajeCompra').innerHTML = '<span style="color:#8B5CF6;">⏳ Procesando pago por Nequi...</span>';
        setTimeout(() => procesarCompra(productoId, productoNombre, cantidad, nombre, telefono, direccion, metodoPago), 2000);
    } else {
        procesarCompra(productoId, productoNombre, cantidad, nombre, telefono, direccion, metodoPago);
    }
}

function procesarCompra(productoId, productoNombre, cantidad, nombre, telefono, direccion, metodoPago) {
    fetch('/compra', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `productoId=${productoId}&productoNombre=${productoNombre}&cantidad=${cantidad}&nombre=${nombre}&telefono=${telefono}&direccion=${direccion}&metodoPago=${metodoPago}`
    })
    .then(res => res.text())
    .then(data => {
        if (data === 'ok') {
            const transaccion = Math.floor(Math.random() * 9000000) + 1000000;
            if (metodoPago === 'Nequi') {
                document.getElementById('mensajeCompra').innerHTML = `
                    <div style="border:2px solid #8B5CF6; border-radius:10px; padding:15px; background:#F5F3FF;">
                        <p style="color:#8B5CF6; font-size:1.2rem;">✅ ¡Pago exitoso!</p>
                        <p style="font-size:0.85rem;">Número de transacción:</p>
                        <h5 style="color:#8B5CF6;">#${transaccion}</h5>
                        <p style="font-size:0.85rem;" class="text-muted">Tu pedido será enviado pronto. ¡Gracias por apoyarnos!</p>
                    </div>`;
            } else {
                document.getElementById('mensajeCompra').innerHTML = '<span class="text-success">¡Compra confirmada! Tu pedido será enviado pronto. ¡Gracias por apoyarnos!</span>';
            }
            cargarProductos();
            setTimeout(() => cerrarCompra(), 4000);
        } else if (data === 'stock') {
            document.getElementById('mensajeCompra').innerHTML = '<span class="text-danger">No hay suficiente stock disponible.</span>';
        } else {
            document.getElementById('mensajeCompra').innerHTML = '<span class="text-danger">Error al procesar la compra.</span>';
        }
    });
}

function mostrarCompras() {
    fetch('/compras')
        .then(res => res.json())
        .then(data => {
            let html = '<h3>Compras realizadas</h3><table class="table table-striped">';
            html += '<thead><tr><th>Producto</th><th>Cantidad</th><th>Total</th><th>Nombre</th><th>Teléfono</th><th>Dirección</th><th>Pago</th></tr></thead><tbody>';
            data.forEach(c => {
                html += `<tr>
                    <td>${c.productoNombre}</td>
                    <td>${c.cantidad}</td>
                    <td>$${c.total.toLocaleString()}</td>
                    <td>${c.nombre}</td>
                    <td>${c.telefono}</td>
                    <td>${c.direccion}</td>
                    <td>${c.metodoPago}</td>
                </tr>`;
            });
            html += '</tbody></table>';
            document.getElementById('tablaContenido').innerHTML = html;
            document.getElementById('tablaModal').style.display = 'block';
        });
}

function mostrarProductos2() {
    fetch('/productos')
        .then(res => res.json())
        .then(data => {
            let html = '<h3>Productos</h3><table class="table table-striped">';
            html += '<thead><tr><th>Nombre</th><th>Categoría</th><th>Descripción</th><th>Precio</th><th>Stock</th></tr></thead><tbody>';
            data.forEach(p => {
                html += `<tr>
                    <td>${p.nombre}</td>
                    <td>${p.categoria}</td>
                    <td>${p.descripcion}</td>
                    <td>$${p.precio.toLocaleString()}</td>
                    <td>${p.stock}</td>
                </tr>`;
            });
            html += '</tbody></table>';
            document.getElementById('tablaContenido').innerHTML = html;
            document.getElementById('tablaModal').style.display = 'block';
        });
}

function buscarMascotas() {
    const texto = document.getElementById('buscadorMascotas').value.toLowerCase();
    const todasLasMascotas = window.todasLasMascotasCache || [];
    const filtradas = todasLasMascotas.filter(m =>
        m.nombre.toLowerCase().includes(texto) ||
        m.especie.toLowerCase().includes(texto)
    );
    mostrarTarjetasMascotas(filtradas);
}

function mostrarPago() {
    const metodo = document.getElementById('compraMetodoPago').value;
    const panelNequi = document.getElementById('panelNequi');
    const total = document.getElementById('compraTotal').textContent;
    if (metodo === 'Nequi') {
        document.getElementById('montoNequi').textContent = total;
        panelNequi.style.display = 'block';
    } else {
        panelNequi.style.display = 'none';
    }
}