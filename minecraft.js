document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Gestion de la copie de l'IP du serveur
    const copyBtn = document.getElementById("copy-btn");
    const ipText = document.getElementById("server-ip").innerText;

    copyBtn.addEventListener("click", () => {
        // Utilisation de l'API Clipboard pour copier le texte
        navigator.clipboard.writeText(ipText).then(() => {
            // Changement d'état visuel du bouton
            copyBtn.innerText = "Copié !";
            copyBtn.classList.add("copied");

            // Retour à l'état initial après 2 secondes
            setTimeout(() => {
                copyBtn.innerText = "Copier l'IP";
                copyBtn.classList.remove("copied");
            }, 2000);
        }).catch(err => {
            console.error("Erreur lors de la copie : ", err);
        });
    });

    // 2. Animation d'apparition (Fade-in) au scroll
    const hiddenElements = document.querySelectorAll('.hidden');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target); // L'animation ne se joue qu'une fois
            }
        });
    }, {
        threshold: 0.15
    });

    hiddenElements.forEach((el) => observer.observe(el));
});