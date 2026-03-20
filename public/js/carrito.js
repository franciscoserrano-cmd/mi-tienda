import { guardarCarrito, cargarCarrito } from './storage.js';

let carrito = cargarCarrito();

export function agregarAlCarrito(nombre, precio, imagen) {

  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  carrito.push({
    nombre,
    precio,
    imagen,
    cantidad: 1
  });

  localStorage.setItem("carrito", JSON.stringify(carrito));
}


export function mostrarCarrito() {
  const ul = document.getElementById('carrito');
  const totalElement = document.getElementById('total');
  if (!ul) return;

  ul.innerHTML = '';
  let total = 0;

  carrito.forEach((p, index) => {
    total += p.precio * p.cantidad;

    const li = document.createElement('li');
    li.classList.add('carrito-item');
    li.innerHTML = `
      <div class="carrito-img">
        <img src="${p.imagen}" alt="${p.nombre}">
      </div>
      <div class="carrito-info">
        <h4>${p.nombre}</h4>
        <p>Precio unitario: $${p.precio}</p>
        <p>Cantidad: ${p.cantidad}</p>
        <p>Total: $${p.precio * p.cantidad}</p>
        <div class="carrito-botones">
          <button data-accion="sumar" data-index="${index}">+</button>
          <button data-accion="restar" data-index="${index}">-</button>
          <button data-accion="eliminar" data-index="${index}">🗑</button>
        </div>
      </div>
    `;
    ul.appendChild(li);
  });

  if (totalElement) {
    totalElement.textContent = `Total: $${total}`;
  }

  agregarEventosBotones();
}

function agregarEventosBotones() {
  document.querySelectorAll('button[data-accion]').forEach(btn => {
    const accion = btn.dataset.accion;
    const index = parseInt(btn.dataset.index);

    btn.addEventListener('click', () => {
      if (accion === 'sumar') {
        carrito[index].cantidad++;
      } else if (accion === 'restar') {
        carrito[index].cantidad--;
        if (carrito[index].cantidad <= 0) carrito.splice(index, 1);
      } else if (accion === 'eliminar') {
        carrito.splice(index, 1);
      }

      guardarCarrito(carrito);
      mostrarCarrito()
    });
  });
}