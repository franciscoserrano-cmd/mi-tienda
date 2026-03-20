import { agregarAlCarrito } from './carrito.js';

// obtener id desde la URL
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

async function cargarProducto() {

  const res = await fetch(`/productos`);
  const productos = await res.json();

  const producto = productos.find(p => p.id == id);

  if (producto) {

    document.getElementById('producto-img').src = producto.imagen;
    document.getElementById('producto-img').alt = producto.nombre;

    document.getElementById('producto-nombre').textContent = producto.nombre;
    document.getElementById('producto-descripcion').textContent = producto.descripcion;
    document.getElementById('producto-precio').textContent = `$${producto.precio}`;

    document.getElementById('btn-agregar').addEventListener('click', () => {
      agregarAlCarrito(producto.nombre, producto.precio, producto.imagen);
      alert(`${producto.nombre} agregado al carrito`);
    });

  } else {
    document.body.innerHTML = "<h2>Producto no encontrado</h2>";
  }
}

cargarProducto();