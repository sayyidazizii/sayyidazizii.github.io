// ==========================================================================
// Nike Design System Portfolio - Core JavaScript
// Interactive 3D Web Developer Animation, Parallax Typography & Rock-Solid Navigation
// ==========================================================================

// Global Navigation & Modal Handlers (Available Immediately)
window.toggleMobileMenu = function(forceClose) {
    const dropdown = document.getElementById("mobileMenuDropdown");
    const hamIcon = document.getElementById("hamburgerIcon");
    const closeIcon = document.getElementById("closeMenuIcon");
    if (!dropdown) return;

    const isHidden = dropdown.classList.contains("hidden");
    if (!isHidden || forceClose === true) {
        dropdown.classList.add("hidden");
        if (hamIcon) hamIcon.classList.remove("hidden");
        if (closeIcon) closeIcon.classList.add("hidden");
    } else {
        dropdown.classList.remove("hidden");
        if (hamIcon) hamIcon.classList.add("hidden");
        if (closeIcon) closeIcon.classList.remove("hidden");
    }
};

window.openResumeModal = function() {
    let modal = document.getElementById("resumeModal");
    if (!modal) {
        const modalHTML = `
        <div id="resumeModal" class="hidden">
            <!-- Backdrop Overlay (Layer 1) -->
            <div class="modal-backdrop-overlay" onclick="closeResumeModal()" aria-hidden="true"></div>

            <!-- Centered Modal Card (Layer 2) -->
            <div class="modal-card-box p-4 sm:p-6">
                <button type="button" onclick="closeResumeModal()" class="absolute top-3 right-3 w-8 h-8 rounded-full bg-soft-cloud hover:bg-hairline flex items-center justify-center text-mute hover:text-ink transition-colors font-bold text-base cursor-pointer select-none" aria-label="Close">✕</button>
                <div class="flex items-center gap-2 mb-2">
                    <span class="badge-promo text-[10px]">VERIFIED PROFILE</span>
                </div>
                <h3 class="font-display-campaign text-2xl sm:text-3xl text-ink leading-tight mb-0.5">SAYYID SYAFIQ</h3>
                <p class="text-[11px] sm:text-xs text-mute uppercase tracking-wider font-semibold mb-3">Programmer &amp; Web Developer</p>
                
                <div class="space-y-2 text-xs sm:text-sm text-charcoal border-t border-hairline pt-3 mb-4">
                    <div class="flex justify-between items-start py-1 border-b border-hairline-soft gap-2">
                        <span class="text-mute shrink-0 font-medium">Location</span>
                        <span class="font-semibold text-ink text-right break-words min-w-0">Surakarta, Indonesia</span>
                    </div>
                    <div class="flex justify-between items-start py-1 border-b border-hairline-soft gap-2">
                        <span class="text-mute shrink-0 font-medium">Core Stack</span>
                        <span class="font-semibold text-ink text-right break-words min-w-0">PHP 8, Laravel, Next.js, SQL</span>
                    </div>
                    <div class="flex justify-between items-start py-1 border-b border-hairline-soft gap-2">
                        <span class="text-mute shrink-0 font-medium">Experience</span>
                        <span class="font-semibold text-ink text-right break-words min-w-0">3+ Years Industry</span>
                    </div>
                    <div class="flex justify-between items-start py-1 border-b border-hairline-soft gap-2">
                        <span class="text-mute shrink-0 font-medium">Education</span>
                        <span class="font-semibold text-ink text-right break-words min-w-0">Universitas Terbuka (S1 SI)</span>
                    </div>
                </div>

                <div class="flex flex-col sm:flex-row gap-2">
                    <a href="mailto:sayyidsyafiq234@gmail.com?subject=Request%20CV%20Sayyid%20Syafiq" class="btn-primary w-full text-center py-2.5 text-xs sm:text-sm font-semibold">
                        Request Full CV (PDF)
                    </a>
                    <a href="https://linkedin.com/in/sayyidazizii" target="_blank" class="btn-secondary w-full text-center py-2.5 text-xs sm:text-sm font-semibold">
                        View LinkedIn
                    </a>
                </div>
            </div>
        </div>`;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        modal = document.getElementById("resumeModal");
    }

    if (modal) {
        modal.classList.remove("hidden");
        document.body.style.overflow = "hidden";
    }
};

window.closeResumeModal = function() {
    const modal = document.getElementById("resumeModal");
    if (modal) {
        modal.classList.add("hidden");
        document.body.style.overflow = "";
    }
};

// Global Escape Key to close modal
window.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        window.closeResumeModal();
    }
});

// DOM Ready Initialization
document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Mobile Navigation Listeners
    initMobileNav();

    // 2. Initialize 3D Developer Animation (if canvas exists)
    try {
        init3DDeveloperScene();
    } catch (err) {
        console.warn('3D Scene initialization skipped:', err);
    }

    // 3. Initialize Scroll Reveal Observer
    try {
        initScrollReveal();
    } catch (err) {
        console.warn('Scroll reveal skipped:', err);
    }

    // 4. Initialize Parallax Typography & Scroll Effects
    try {
        initParallaxScroll();
    } catch (err) {
        console.warn('Parallax scroll skipped:', err);
    }

    // 5. Initialize Interactive 3D Tilt on Product Cards
    try {
        initCard3DTilt();
    } catch (err) {
        console.warn('3D tilt skipped:', err);
    }

    // 6. Scroll to Top Button
    try {
        initScrollToTop();
    } catch (err) {
        console.warn('Scroll to top skipped:', err);
    }

    // 7. Projects Filtering & Search (if on projects.html)
    try {
        initProjectFilter();
    } catch (err) {
        console.warn('Project filter skipped:', err);
    }

    // 8. Hero Headline Rotating Words Animation (index.html)
    try {
        initHeroWordRotator();
    } catch (err) {
        console.warn('Hero word rotator skipped:', err);
    }
});

/* ==========================================================================
   Mobile Navigation Setup & Event Listeners
   ========================================================================== */
function initMobileNav() {
    const dropdown = document.getElementById("mobileMenuDropdown");

    if (dropdown) {
        // Auto-close when clicking any link inside the mobile dropdown
        const links = dropdown.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                window.toggleMobileMenu(true);
            });
        });
    }

    // Close on desktop resize
    window.addEventListener('resize', () => {
        if (window.innerWidth >= 768) {
            window.toggleMobileMenu(true);
        }
    });

    // Escape key listener for menu and modal
    document.addEventListener("keydown", e => { 
        if (e.key === "Escape") {
            window.toggleMobileMenu(true);
            window.closeResumeModal();
        }
    });
}
/* ==========================================================================
   1. Interactive 3D Human Web Developer Scene (David Heckhoff 3D Studio)
   ========================================================================== */
function init3DDeveloperScene() {
    const canvas = document.getElementById("developer3DCanvas");
    if (!canvas) return;

    if (window.Developer3D && typeof window.Developer3D.init === "function") {
        window.Developer3D.init(canvas, {
            basePath: "assets/",
            enableSound: false
        });
    } else if (typeof window.init3DDeveloperRoom === "function") {
        window.init3DDeveloperRoom(canvas, {
            basePath: "assets/",
            enableSound: false
        });
    } else {
        console.warn("[3D Developer] Developer3D module not yet loaded");
    }
}

/* ==========================================================================
   2. Scroll Reveal Observer
   ========================================================================== */
function initScrollReveal() {
    const observerOptions = { threshold: 0.08, rootMargin: '0px 0px -40px 0px' };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const elementsToReveal = document.querySelectorAll('.product-card, .disclosure-row, .reveal-item, .editorial-panel');
    elementsToReveal.forEach(el => {
        el.classList.add('reveal-item');
        observer.observe(el);
    });
}

/* ==========================================================================
   3. Parallax Typography & Scroll Effects
   ========================================================================== */
function initParallaxScroll() {
    const watermarks = document.querySelectorAll('.parallax-watermark');
    if (!watermarks.length) return;

    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
                const safeScrollY = Math.max(0, scrollY);
                const isMobile = window.innerWidth < 768;

                watermarks.forEach(wm => {
                    const speed = parseFloat(wm.getAttribute('data-speed') || '0.15');
                    const direction = wm.getAttribute('data-direction') || 'horizontal';
                    const effectiveSpeed = isMobile ? speed * 0.5 : speed;
                    
                    if (direction === 'horizontal') {
                        wm.style.transform = `translateX(${-safeScrollY * effectiveSpeed}px)`;
                    } else {
                        wm.style.transform = `translateY(${safeScrollY * effectiveSpeed}px)`;
                    }
                });
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
}

/* ==========================================================================
   4. Interactive 3D Mouse Tilt for Cards
   ========================================================================== */
function initCard3DTilt() {
    const cards = document.querySelectorAll('.product-card, .hover-tilt');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -4;
            const rotateY = ((x - centerX) / centerX) * 4;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
        });
    });
}

/* ==========================================================================
   5. Scroll to Top Button
   ========================================================================== */
function initScrollToTop() {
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
}

/* ==========================================================================
   6. Projects Filtering & Search
   ========================================================================== */
function initProjectFilter() {
    const filterChips = document.querySelectorAll('.filter-chip[data-filter]');
    const searchInput = document.getElementById('projectSearch');
    const projectCards = document.querySelectorAll('.product-card[data-category]');

    if (!filterChips.length && !searchInput) return;

    let currentFilter = 'all';
    let currentSearch = '';

    function filterProjects() {
        projectCards.forEach(card => {
            const categories = (card.getAttribute('data-category') || '').toLowerCase();
            const title = (card.querySelector('h3')?.innerText || '').toLowerCase();
            const desc = (card.querySelector('.project-desc')?.innerText || '').toLowerCase();

            const matchesCategory = currentFilter === 'all' || categories.includes(currentFilter.toLowerCase());
            const matchesSearch = !currentSearch || title.includes(currentSearch) || desc.includes(currentSearch) || categories.includes(currentSearch);

            if (matchesCategory && matchesSearch) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    }

    filterChips.forEach(chip => {
        chip.addEventListener('click', () => {
            filterChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            currentFilter = chip.getAttribute('data-filter') || 'all';
            filterProjects();
        });
    });

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentSearch = e.target.value.toLowerCase().trim();
            filterProjects();
        });
    }
}

/* ==========================================================================
   7. Hero Rotating Headline Text Animation
   ========================================================================== */
function initHeroWordRotator() {
    const wordEl = document.getElementById('heroRotatingWord');
    if (!wordEl) return;

    let words = ["PRECISION.", "PASSION.", "PERFORMANCE."];
    try {
        const customWords = wordEl.getAttribute('data-words');
        if (customWords) {
            const parsed = JSON.parse(customWords);
            if (Array.isArray(parsed) && parsed.length > 0) {
                words = parsed;
            }
        }
    } catch (e) {
        console.warn('Custom words parsing failed, using default words:', e);
    }

    let currentIndex = 0;
    const displayDuration = 2600; // Duration word stays still
    const animDuration = 550;     // Duration of exit transition
    let rotatorInterval = null;

    function nextWord() {
        if (document.hidden) return;

        // 1. Exit current word (slide up & fade out)
        wordEl.classList.remove('word-active', 'word-enter');
        wordEl.classList.add('word-exit');

        setTimeout(() => {
            // 2. Advance index and change text
            currentIndex = (currentIndex + 1) % words.length;
            wordEl.textContent = words[currentIndex];

            // 3. Position below ready to enter
            wordEl.classList.remove('word-exit');
            wordEl.classList.add('word-enter');

            // Force reflow
            void wordEl.offsetWidth;

            // 4. Animate to active (slide up into place)
            requestAnimationFrame(() => {
                wordEl.classList.remove('word-enter');
                wordEl.classList.add('word-active');
            });
        }, animDuration);
    }

    function startRotator() {
        if (!rotatorInterval) {
            rotatorInterval = setInterval(nextWord, displayDuration + animDuration);
        }
    }

    function stopRotator() {
        if (rotatorInterval) {
            clearInterval(rotatorInterval);
            rotatorInterval = null;
        }
    }

    // Initialize initial state
    wordEl.classList.add('word-active');
    startRotator();

    // Pause on hidden tab to avoid timer backlog
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            stopRotator();
        } else {
            startRotator();
        }
    });
}
