document.addEventListener('DOMContentLoaded', function() {
    const sections = document.querySelectorAll('section');
    
    // Functie om secties een voor een te animeren
    function animateSections() {
        sections.forEach((section, index) => {
            setTimeout(() => {
                section.classList.add('animate');
            }, index * 150); // 150ms vertraging tussen elke sectie
        });
    }
    
    // Start animaties na korte vertraging
    setTimeout(animateSections, 300);
});