
document.querySelectorAll('.sidebar label').forEach(label => {
label.addEventListener('click', () => {
    // Quitar active de todos los paneles
    document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
    // Mostrar el panel correspondiente
    const target = label.getAttribute('for');
    const panel = document.querySelector(`.panel.${target}`);
    if(panel) panel.classList.add('active');
});
});
// Carrusel automático
document.addEventListener('DOMContentLoaded', () => {
const carousels = document.querySelectorAll('.carousel');
carousels.forEach(carousel => {
    const images = carousel.querySelectorAll('img');
    let current = 0;
    images[current].classList.add('active');
    setInterval(() => {
    images[current].classList.remove('active');
    current = (current + 1) % images.length;
    images[current].classList.add('active');
    }, 4000);
});
});
