import { agregarAlCarrito } from './carrito.js';

const params = new URLSearchParams(window.location.search);
const categoriaParam = params.get('cat');

const container = document.getElementById('productos-container');
const titulo = document.getElementById('titulo-categoria');

titulo.textContent = categoriaParam ?? 'Categoría no encontrada';

async function cargarProductos() {

  if (!categoriaParam) {
    container.innerHTML = '<p>Error: No se especificó la categoría.</p>';
    return;
  }

  const categoriaBuscada = categoriaParam.trim().toLowerCase();

  const res = await fetch('/productos');
  const productos = await res.json();

  const filtrados = productos.filter(
    p => p.categoria.toLowerCase().trim() === categoriaBuscada
  );

  if (filtrados.length === 0) {
    container.innerHTML = '<p>No hay productos en esta categoría.</p>';
    return;
  }

  filtrados.forEach(producto => {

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

}

cargarProductos();