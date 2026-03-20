import { agregarAlCarrito } from './carrito.js';

document.getElementById('buscarBtn').addEventListener('click', buscarProductos);
document.getElementById('buscarInput').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') buscarProductos();
});

async function buscarProductos() {

  const texto = document.getElementById('buscarInput').value.toLowerCase().trim();

  const res = await fetch('/productos');
  const productos = await res.json();

  const resultados = productos.filter(p =>
    p.nombre.toLowerCase().includes(texto) ||
    p.descripcion.toLowerCase().includes(texto) ||
    p.categoria.toLowerCase().includes(texto)
  );

  mostrarResultados(resultados);

}

function mostrarResultados(productos) {

  const container = document.getElementById('productos-container');
  container.innerHTML = '';

  if (productos.length === 0) {
    container.innerHTML = '<p>No se encontraron productos.</p>';
    return;
  }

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
      agregarAlCarrito(producto.nombre, producto.precio);
      alert(`${producto.nombre} agregado al carrito`);
    });

    card.appendChild(link);
    card.appendChild(precio);
    card.appendChild(boton);

    container.appendChild(card);

  });

}