// Main JS - Interaction & Animation

document.addEventListener('DOMContentLoaded', () => {
    initCursor();
    initScrollAnimations();
});

// Custom Cursor - Optimized
function initCursor() {
    const cursor = document.querySelector('#cursor-follower');
    if (!cursor) return;

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;

    // Track mouse position
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Smooth animation loop
    function animate() {
        // Linear interpolation for smooth lag
        const speed = 0.2;
        cursorX += (mouseX - cursorX) * speed;
        cursorY += (mouseY - cursorY) * speed;

        // Use translate3d for GPU acceleration
        cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;

        requestAnimationFrame(animate);
    }

    // Start animation loop
    animate();

    // Hover effects management
    const interactiveElements = document.querySelectorAll('a, button, .card, .project-card, .stat-card');

    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('active');
        });

        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('active');
        });
    });
}

// Scroll Animations (Intersection Observer)
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        // Remove negative rootMargin to fix "flicker" at edges
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Elements to animate will be added here
    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
}
