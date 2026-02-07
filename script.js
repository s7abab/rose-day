document.addEventListener('DOMContentLoaded', () => {
    
    // --- Petal Animation Engine ---
    const petalsContainer = document.getElementById('petals-container');
    const petalEmojis = ['🌹', '🌸', '🌺', '🌷', '🏵️'];
    // const petalEmojis = ['🌸']; // Can be just one type

    function createPetal() {
        const petal = document.createElement('div');
        petal.classList.add('petal');
        
        // Randomize petal appearance
        petal.innerText = petalEmojis[Math.floor(Math.random() * petalEmojis.length)];
        
        // Randomize position and animation properties
        const startLeft = Math.random() * 100; // 0% to 100%
        const animationDuration = Math.random() * 3 + 4; // 4s to 7s
        const animationDelay = Math.random() * 5; // 0s to 5s
        
        petal.style.left = `${startLeft}vw`;
        petal.style.animationDuration = `${animationDuration}s`;
        petal.style.animationDelay = `${animationDelay}s`;
        
        // To prevent too many DOM nodes, remove after animation
        petal.addEventListener('animationend', () => {
            petal.remove();
        });
        
        petalsContainer.appendChild(petal);
    }

    // Create petals periodically
    setInterval(createPetal, 300);

    // Initial burst
    for(let i = 0; i < 20; i++) {
        createPetal();
    }


    // --- Intersection Observer for Scroll Animations ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));


    // --- Smooth Scrolling for anchor links (if any are added) ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

});
