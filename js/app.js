let carrito = [];

function agregarAlCarrito(nombre, precio) {
  carrito.push({ nombre, precio });
  actualizarContador();
  alert(nombre + " se agregó al carrito");
}

function actualizarContador() {
  document.getElementById('contador-carrito').textContent = carrito.length;
}