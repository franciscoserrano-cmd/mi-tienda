import { mostrarCarrito } from './carrito.js';

document.addEventListener('DOMContentLoaded', () => {
  mostrarCarrito();

  document.getElementById('checkout')?.addEventListener('click', async () => {
    const carrito = JSON.parse(localStorage.getItem('carrito') || '[]');

    try {

    const res = await fetch('/crear-pago', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ carrito }),
    });

    const data = await res.json();
    if (!res.ok) {
      console.error(data);
      alert('Error al iniciar el pago');
      return;
    }

    window.location.href = data.url;

    } catch (error) {
      console.error('Error en la solicitud de pago:', error);
      alert('No se pudo conectar con el servidor');
    }
  });
});