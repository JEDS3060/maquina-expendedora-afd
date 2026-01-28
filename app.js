const CAPACIDAD_MAXIMA = 25; 
let estadoActual = 0; // q0

// LISTA DE PRODUCTOS 
const productos = [
    { id: 'P1', nombre: 'Picafresa', precio: 1 },
    { id: 'P2', nombre: 'Chicle', precio: 2 },
    { id: 'P3', nombre: 'Bocadin', precio: 3 },
    { id: 'P4', nombre: 'Mazapán', precio: 4 },
    { id: 'P5', nombre: 'Agua Chica', precio: 5 },
    { id: 'P6', nombre: 'Mamut', precio: 6 },
    { id: 'P7', nombre: 'Chetos BB', precio: 7 },
    { id: 'P8', nombre: 'Cacahuates', precio: 8 },
    { id: 'P9', nombre: 'Jugo', precio: 10 },
    { id: 'P10', nombre: 'Barritas', precio: 12 },
    { id: 'P11', nombre: 'Sabritas', precio: 14 },
    { id: 'P12', nombre: 'Sandwich', precio: 18 },
    { id: 'P13', nombre: 'Leche', precio: 20 },
    { id: 'P14', nombre: 'Snicker', precio: 22 },
    { id: 'P15', nombre: 'Coca Cola', precio: 25 }
];

function procesar(entrada, idProducto = null) {
    const qAnterior = estadoActual;
    let mensaje = "";
    let tipoMensaje = "neutral";
    let simboloLog = entrada;
    

    let estadoDestinoLog = ""; 


    if (['1', '2', '5', '10'].includes(entrada)) {
        const valorMoneda = parseInt(entrada);
        
        if (estadoActual + valorMoneda <= CAPACIDAD_MAXIMA) {
            estadoActual += valorMoneda;
            mensaje = `Moneda $${valorMoneda} aceptada.`;
            tipoMensaje = "exito";
            estadoDestinoLog = `q${estadoActual}`;
        } else {
            mensaje = `⚠️ Límite ($25) excedido. Se devuelve $${valorMoneda}.`;
            tipoMensaje = "error";
            estadoDestinoLog = `q${estadoActual}`;
        }
    }

    // PX.DEVOLVER
    else if (entrada === 'D') {
        const montoDevuelto = estadoActual;
        estadoActual = 0;
        mensaje = `🔄 Cambio devuelto: $${montoDevuelto}.`;
        
        // EN EL LOG: Mostramos qd + monto (ej. qd15)
        if (montoDevuelto > 0) {
            estadoDestinoLog = `qd${montoDevuelto}`;
        } else {
            estadoDestinoLog = `q0`;
        }
    }

    // PRODUCTO
    else if (entrada === 'P') {
        const producto = productos.find(p => p.id === idProducto);
        simboloLog = `P(${idProducto})`;
        
        if (estadoActual >= producto.precio) {
            const cambio = estadoActual - producto.precio;
            
            // Lógica interna: Reiniciamos a 0
            estadoActual = 0;
            
            if (cambio > 0) {
                estadoDestinoLog = `qd${cambio}`;
            } else {
                estadoDestinoLog = `q0`;
            }

            mensaje = `✅ Entregado: ${producto.nombre}. Cambio: $${cambio}`;
            tipoMensaje = "exito";
        } else {
            const faltante = producto.precio - estadoActual;
            mensaje = `❌ Saldo insuficiente. Faltan $${faltante}.`;
            tipoMensaje = "error";
            // Log de rebote: Se queda donde estaba
            estadoDestinoLog = `q${qAnterior}`;
        }
    }

    actualizarInterfaz();
    agregarHistorial(qAnterior, simboloLog, estadoDestinoLog, mensaje, tipoMensaje);
}

// --- 3. FUNCIONES DE INTERFAZ ---
function iniciarSistema() {
    const contenedor = document.getElementById('contenedorProductos');
    
    productos.forEach(p => {
        const boton = document.createElement('div');
        boton.className = 'btn-prod';
        boton.id = `btn-${p.id}`;
        boton.onclick = () => procesar('P', p.id);
        
        boton.innerHTML = `
            <div class="contenedor-img-prod">
                <img src="img/${p.id}.png" alt="${p.nombre}" class="img-prod" onerror="this.src='https://placehold.co/60x60?text=IMG'">
            </div>
            <div class="info-prod">
                <span class="nombre-prod">${p.nombre}</span>
                <span class="precio-prod">$${p.precio}</span>
            </div>
        `;
        contenedor.appendChild(boton);
    });
    
    actualizarInterfaz();
}

function actualizarInterfaz() {
    // Pantalla muestra siempre el estado real (q0...q25)
    document.getElementById('lblEstado').innerText = `q${estadoActual}`;
    document.getElementById('lblSaldo').innerText = estadoActual;
    document.getElementById('btnDevolver').disabled = (estadoActual === 0);

    productos.forEach(p => {
        const boton = document.getElementById(`btn-${p.id}`);
        if (estadoActual >= p.precio) {
            boton.classList.add('alcance');
        } else {
            boton.classList.remove('alcance');
        }
    });
}

function agregarHistorial(qAnt, entrada, etiquetaDestino, msg, tipo) {
    const tabla = document.getElementById('tablaHistorial');
    const fila = document.createElement('div');
    fila.className = 'fila-historial';
    const hora = new Date().toLocaleTimeString('es-MX', { hour12: false });
    
    let claseColor = '';
    if (tipo === 'error') claseColor = 'msg-error';
    if (tipo === 'exito') claseColor = 'msg-exito';

    fila.innerHTML = `
        <div>${hora}</div>
        <div style="font-weight:bold">q${qAnt} → ${etiquetaDestino}</div>
        <div>${entrada}</div>
        <div class="${claseColor}">${msg}</div>
    `;
    tabla.insertBefore(fila, tabla.firstChild);
}

iniciarSistema();