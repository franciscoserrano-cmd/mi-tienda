document.addEventListener("DOMContentLoaded", () => {
  const boton = document.querySelector('.categoria-toggle');
  const navbar = document.querySelector('.navbar');

  boton.addEventListener('click', () => {
    navbar.classList.toggle('active');
  });
});