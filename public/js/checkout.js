import { cargarCarrito } from './storage.js';

document.getElementById('checkout')?.addEventListener('click', async () => {

  const carrito = cargarCarrito();

  const res = await fetch("http://localhost:3000/crear-pago", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ carrito })
  });

  const data = await res.json();

  window.location.href = data.url;

});