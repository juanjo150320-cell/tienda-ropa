let carrito = [];

function agregarAlCarrito(nombre, precio) {
  carrito.push({ nombre, precio });
  actualizarContador();
}

function actualizarContador() {
  document.getElementById('contador-carrito').textContent = carrito.length;
}

function mostrarCarrito() {
  const lista = document.getElementById('lista-carrito');
  const total = document.getElementById('total-carrito');
  lista.innerHTML = '';

  let suma = 0;
  carrito.forEach(producto => {
    const item = document.createElement('li');
    item.textContent = producto.nombre + ' - $' + producto.precio.toLocaleString();
    lista.appendChild(item);
    suma += producto.precio;
  });

  total.textContent = 'Total: $' + suma.toLocaleString();
  document.getElementById('modal-carrito').classList.remove('oculto');
}

function cerrarCarrito() {
  document.getElementById('modal-carrito').classList.add('oculto');
}

function finalizarCompra() {
  if (carrito.length === 0) {
    alert('Tu carrito está vacío');
    return;
  }
  alert('¡Gracias por tu compra! Total: $' + carrito.reduce((a, p) => a + p.precio, 0).toLocaleString());
  carrito = [];
  actualizarContador();
  cerrarCarrito();
}