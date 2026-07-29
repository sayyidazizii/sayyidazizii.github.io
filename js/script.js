// Nocturne Minimal Main Script
document.addEventListener('DOMContentLoaded', () => {
    // Scroll reveal observer
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('opacity-100', 'translate-y-0');
                entry.target.classList.remove('opacity-0', 'translate-y-4');
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.scroll-reveal, .glass-card, .tonal-card, .nocturne-card, .project-card');
    revealElements.forEach(el => {
        el.classList.add('transition-all', 'duration-700', 'opacity-0', 'translate-y-4');
        observer.observe(el);
    });

    // Header scroll background threshold
    const header = document.querySelector('nav') || document.querySelector('header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 20) {
                header.classList.add('shadow-xl', 'bg-background/95');
            } else {
                header.classList.remove('shadow-xl');
            }
        });
    }

    // Scroll to Top button behavior
    const scrollBtn = document.getElementById("scrollTopBtn");
    if (scrollBtn) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 300) {
                scrollBtn.classList.add("show");
            } else {
                scrollBtn.classList.remove("show");
            }
        });
        scrollBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    }
});

/* ── MOBILE MENU TOGGLE ── */
function toggleMobileMenu() {
    const menu = document.getElementById("mobileMenu");
    const overlay = document.getElementById("mobileMenuOverlay");
    if (menu && overlay) {
        const isOpen = !menu.classList.contains("hidden");
        if (isOpen) {
            menu.classList.add("hidden");
            overlay.classList.add("hidden");
            document.body.style.overflow = "";
        } else {
            menu.classList.remove("hidden");
            overlay.classList.remove("hidden");
            document.body.style.overflow = "hidden";
        }
    }
}

document.addEventListener("keydown", e => { 
    if (e.key === "Escape") {
        const menu = document.getElementById("mobileMenu");
        if (menu && !menu.classList.contains("hidden")) {
            toggleMobileMenu();
        }
    }
});

/* ── RESUME MODAL ── */
function openResumeModal() {
    alert("Sayyid Syafiq's Resume:\n\nRole: Programmer & Web Developer\nLocation: Karanganyar, Surakarta, Jawa Tengah\nEmail: sayyidsyafiq234@gmail.com\n\nContact via email or LinkedIn to request the full PDF resume!");
}
