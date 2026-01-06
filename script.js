document.addEventListener('DOMContentLoaded', () => {
    // Navegación Móvil
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    burger.addEventListener('click', () => {
        // Toggle Nav
        nav.classList.toggle('nav-active');

        // Burger Animation
        burger.classList.toggle('toggle');
    });

    // Cerrar menú al hacer click en un enlace
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('nav-active');
            burger.classList.remove('toggle');
        });
    });

    // Smooth Scroll para enlaces internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Inicializar Mapa Leaflet
    // Coordenadas aproximadas de Juan Farrell 2043, Lanús
    const lat = -34.6938;
    const lng = -58.4069;
    
    // Crear mapa centrado
    const map = L.map('map').setView([lat, lng], 9);

    // Agregar capa de OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    // Agregar Marcador en la base operativa
    const marker = L.marker([lat, lng]).addTo(map)
        .bindPopup('<b>RefriTécnicos Leonel</b><br>Base Operativa<br>Juan Farrell 2043, Lanús')
        .openPopup();

    // Agregar Círculo de 50km (50000 metros)
    const circle = L.circle([lat, lng], {
        color: '#007bff',       // Color del borde (azul)
        fillColor: '#007bff',   // Color de relleno
        fillOpacity: 0.2,       // Transparencia del relleno
        radius: 50000           // Radio en metros (50km)
    }).addTo(map);

    // Ajustar el zoom para que se vea todo el círculo
    map.fitBounds(circle.getBounds());
});
