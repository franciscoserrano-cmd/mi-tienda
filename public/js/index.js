import { agregarAlCarrito } from './carrito.js';

document.addEventListener('DOMContentLoaded', async () => {

  const container = document.getElementById('productos-container');

  const res = await fetch('/productos');
  const productos = await res.json();

  productos.forEach(producto => {

    const card = document.createElement('div');
    card.classList.add('producto-card');

    const link = document.createElement('a');
    link.href = `producto.html?id=${producto.id}`;
    link.innerHTML = `
      <img src="${producto.imagen}" alt="${producto.nombre}">
      <h3>${producto.nombre}</h3>
    `;

    const precio = document.createElement('p');
    precio.innerHTML = `<strong>$${producto.precio}</strong>`;

    const boton = document.createElement('button');
    boton.textContent = 'Agregar al carrito';

    boton.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      agregarAlCarrito(producto.nombre, producto.precio, producto.imagen);
      alert(`${producto.nombre} agregado al carrito`);
    });

    card.appendChild(link);
    card.appendChild(precio);
    card.appendChild(boton);

    container.appendChild(card);

  });

});