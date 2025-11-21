// Manejo del formulario de contacto
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Aquí normalmente enviaríamos los datos a un servidor
    // Por ahora, solo mostraremos el mensaje de confirmación
    
    document.getElementById('confirmationMessage').style.display = 'block';
    
    // Limpiar el formulario
    document.getElementById('contactForm').reset();
    
    // Ocultar el mensaje después de 5 segundos
    setTimeout(function() {
        document.getElementById('confirmationMessage').style.display = 'none';
    }, 5000);
});

// Navegación suave
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        if (this.getAttribute('href').startsWith('#')) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});