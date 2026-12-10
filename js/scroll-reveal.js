function initScrollAnimations() {

    // Accessibility and browser compatibility
    if (
        !("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
        return;
    }

    // Independent animation targets
    const targets = document.querySelectorAll(`
        #home,

        .about-title,
        .about-illustrations,
        .about-description,
        .villas-title,
        .villa-image,
        .villas-featured-content,
        .villas-featured-img,
        .villa-gallery-image,
        .offers .fade-in,
        .testimonials-title,
        .testimonial,
        #footer
    `);

    // Activate conditional animations in Offers and Testimonials
    const conditionalSections = document.querySelectorAll(
        "#offers, #testimonials"
    );

    // Configure the activation boundary
    const offset = Math.round(window.innerHeight * 0.15);

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {

                if (!entry.isIntersecting) {
                    return;
                }

                const target = entry.target;

                // Activate the existing CSS animations
                target.classList.remove("is-pending");
                target.classList.add("is-visible");

                // Prevent animations from repeating
                observer.unobserve(target);

            });
        },
        {
            root: null,
            rootMargin: `0px 0px -${offset}px 0px`,
            threshold: 0
        }
    );

    // Pause each animation independently
    targets.forEach((target) => {
        target.classList.add("is-pending");
    });

    // Initialize section-dependent CSS animations
    conditionalSections.forEach((section) => {
        section.classList.add("is-visible");
    });

    // Start observing
    targets.forEach((target) => {
        observer.observe(target);
    });
}

initScrollAnimations();