document.addEventListener("DOMContentLoaded", () => {
    const faders = document.querySelectorAll('.fade-in');

    const options = {
        threshold: 0.2
    };

    const appearOnScroll = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Optional: stagger children
                const children = entry.target.children;
                Array.from(children).forEach((child, index) => {
                    child.style.transitionDelay = `${index * 0.2}s`;
                });

                observer.unobserve(entry.target);
            }
        });
    };

    const observer = new IntersectionObserver(appearOnScroll, options);

    faders.forEach(fader => observer.observe(fader));
});
