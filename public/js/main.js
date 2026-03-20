import { agregarAlCarrito, mostrarCarrito } from './carrito-page.js';

document.getElementById('carrito').forEach(btn => {
  btn.addEventListener('click', () => {
    const nombre = btn.dataset.nombre;
    const precio = parseFloat(btn.dataset.precio);
    agregarAlCarrito(nombre, precio);
    mostrarCarrito();
  });
});
