let currentSlide = 1;
const totalSlides = 4;

function changeSlide(direction) {
    // Ocultar actual
    document.getElementById(`slide-${currentSlide}`).classList.remove('active');
    
    // Cambiar número
    currentSlide += direction;
    
    // Validar límites
    if (currentSlide < 1) currentSlide = totalSlides;
    if (currentSlide > totalSlides) currentSlide = 1;
    
    // Mostrar nueva
    document.getElementById(`slide-${currentSlide}`).classList.add('active');
    
    // Actualizar barra de progreso y contador
    actualizarUI();
}

function actualizarUI() {
    // Actualiza el texto (ej. 2 / 4)
    document.getElementById('slide-counter').innerText = `${currentSlide} / ${totalSlides}`;
    
    // Actualiza el ancho de la barra superior en porcentaje
    const porcentaje = (currentSlide / totalSlides) * 100;
    document.getElementById('progress-bar').style.width = `${porcentaje}%`;
}

// Escuchar las flechas del teclado
document.addEventListener('keydown', function(event) {
    if (event.key === 'ArrowRight') {
        changeSlide(1); // Flecha derecha -> Siguiente
    } else if (event.key === 'ArrowLeft') {
        changeSlide(-1); // Flecha izquierda -> Anterior
    }
});