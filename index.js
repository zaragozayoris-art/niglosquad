document.addEventListener("DOMContentLoaded", () => {
    // 1. Animation d'apparition (Fade-in) au scroll
    const hiddenElements = document.querySelectorAll('.hidden');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                // Optionnel : empêche l'animation de se rejouer en boucle quand on remonte
                observer.unobserve(entry.target); 
            }
        });
    }, {
        threshold: 0.1, // Se déclenche quand 10% de l'élément est visible
    });

    hiddenElements.forEach((el) => observer.observe(el));
    
    // 2. Défilement fluide (Smooth scroll) pour les ancres
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});