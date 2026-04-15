// UOG Sialkot - Premium Interaction Script
document.addEventListener('DOMContentLoaded', () => {
    
    // Smooth Scrolling for all internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 90,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navigation Shrink Effect
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            nav.style.height = '70px';
            nav.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
        } else {
            nav.style.height = '90px';
            nav.style.boxShadow = 'none';
        }
    });

    // Reveal on Scroll Logic
    const revealElements = document.querySelectorAll('section, .program-card, .hero-content, .hero-image');
    
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(40px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.23, 1, 0.32, 1)';
        observer.observe(el);
    });

    // Dynamic Greeting based on time (Optional farzi detail)
    const tagline = document.querySelector('.tagline');
    if (tagline) {
        const hour = new Date().getHours();
        let greeting = "Academic Excellence";
        if (hour < 12) greeting = "Good Morning | Academic Excellence";
        else if (hour < 18) greeting = "Good Afternoon | Academic Excellence";
        else greeting = "Good Evening | Academic Excellence";
        tagline.textContent = greeting;
    }
});
