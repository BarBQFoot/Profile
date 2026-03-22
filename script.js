// script.js
document.addEventListener("DOMContentLoaded", () => {
    // 1. Reveal Animations on Scroll
    const observerOptions = {
        threshold: 0.15, // Trigger when 15% is visible
        rootMargin: "0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // observer.unobserve(entry.target); // Optional: reveal only once
            }
        });
    }, observerOptions);

    const elementsToReveal = document.querySelectorAll('.reveal');
    elementsToReveal.forEach((el) => {
        observer.observe(el);
    });
});
