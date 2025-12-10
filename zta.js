// Parallax scrolling effect
(function() {
    // Cache all parallax sections
    const sections = document.querySelectorAll('.parallax');

    // Scroll handler using requestAnimationFrame for smoothness
    let ticking = false;

    function updateParallax() {
        const scrolled = window.pageYOffset;

        sections.forEach(section => {
            // Background moves slower than scroll
            section.style.backgroundPositionY = -(scrolled * 0.3) + 'px';

            // Foreground floating text moves at a different speed
            const text = section.querySelector('.floating-text');
            if (text) {
                text.style.transform = `translate(-50%, calc(-50% + ${scrolled * 0.2}px))`;
            }
        });

        ticking = false;
    }

    function onScroll() {
        if (!ticking) {
            window.requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }

    // Attach scroll listener
    window.addEventListener('scroll', onScroll);
})();
