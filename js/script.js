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
        <div id="resumeModal" class="fixed inset-0 z-[100000] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm transition-opacity">
            <div class="bg-white text-ink w-full max-w-lg p-6 sm:p-8 relative border border-hairline shadow-2xl">
                <button onclick="closeResumeModal()" class="absolute top-4 right-4 w-8 h-8 rounded-full bg-soft-cloud flex items-center justify-center text-mute hover:text-ink transition-colors font-bold text-lg" aria-label="Close">✕</button>
                <div class="flex items-center gap-3 mb-4">
                    <span class="badge-promo">VERIFIED PROFILE</span>
                </div>
                <h3 class="font-display-campaign text-3xl sm:text-4xl text-ink mb-1">SAYYID SYAFIQ</h3>
                <p class="text-sm text-mute uppercase tracking-wider font-semibold mb-6">Programmer &amp; Web Developer</p>
                
                <div class="space-y-4 text-sm text-charcoal border-t border-hairline pt-4 mb-6">
                    <div class="flex justify-between py-1 border-b border-hairline-soft">
                        <span class="text-mute">Location</span>
                        <span class="font-medium text-ink">Karanganyar, Surakarta, ID</span>
                    </div>
                    <div class="flex justify-between py-1 border-b border-hairline-soft">
                        <span class="text-mute">Core Stack</span>
                        <span class="font-medium text-ink">PHP, Laravel, JS, Flutter, PostgreSQL</span>
                    </div>
                    <div class="flex justify-between py-1 border-b border-hairline-soft">
                        <span class="text-mute">Experience</span>
                        <span class="font-medium text-ink">3+ Years Industry Experience</span>
                    </div>
                    <div class="flex justify-between py-1 border-b border-hairline-soft">
                        <span class="text-mute">Education</span>
                        <span class="font-medium text-ink">Universitas Terbuka (S1 SI)</span>
                    </div>
                </div>

                <div class="flex flex-col sm:flex-row gap-3">
                    <a href="mailto:sayyidsyafiq234@gmail.com?subject=Request%20CV%20Sayyid%20Syafiq" class="btn-primary flex-1 text-center py-3">
                        Request Full CV (PDF)
                    </a>
                    <a href="https://linkedin.com/in/sayyidazizii" target="_blank" class="btn-secondary flex-1 text-center py-3">
                        View LinkedIn
                    </a>
                </div>
            </div>
        </div>`;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        modal = document.getElementById("resumeModal");
    } else {
        modal.classList.remove("hidden");
    }
    document.body.style.overflow = "hidden";
};

window.closeResumeModal = function() {
    const modal = document.getElementById("resumeModal");
    if (modal) {
        modal.classList.add("hidden");
        document.body.style.overflow = "";
    }
};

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
   1. Interactive 3D Web Developer Scene (Three.js WebGL)
   ========================================================================== */
function init3DDeveloperScene() {
    const canvas = document.getElementById('developer3DCanvas');
    if (!canvas || typeof THREE === 'undefined') return;

    const container = canvas.parentElement;
    let width = container.clientWidth || 360;
    let height = container.clientHeight || 420;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 3, 14);

    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const directionalLight1 = new THREE.DirectionalLight(0xffffff, 1.2);
    directionalLight1.position.set(5, 12, 8);
    scene.add(directionalLight1);

    const pointLight = new THREE.PointLight(0x111111, 2, 20);
    pointLight.position.set(-4, -2, 6);
    scene.add(pointLight);

    // Master Group for 3D Developer Scene
    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    // --- A. 3D Developer Laptop Workstation ---
    const laptopGroup = new THREE.Group();

    // Laptop Base
    const baseGeo = new THREE.BoxGeometry(4.6, 0.2, 3.2);
    const darkMetalMat = new THREE.MeshStandardMaterial({
        color: 0x111111,
        roughness: 0.2,
        metalness: 0.8
    });
    const laptopBase = new THREE.Mesh(baseGeo, darkMetalMat);
    laptopGroup.add(laptopBase);

    // Trackpad
    const trackpadGeo = new THREE.PlaneGeometry(1.4, 0.9);
    const trackpadMat = new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.4 });
    const trackpad = new THREE.Mesh(trackpadGeo, trackpadMat);
    trackpad.rotation.x = -Math.PI / 2;
    trackpad.position.set(0, 0.11, 0.8);
    laptopGroup.add(trackpad);

    // Keyboard Area
    const kbGeo = new THREE.PlaneGeometry(3.8, 1.4);
    const kbMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.6 });
    const keyboard = new THREE.Mesh(kbGeo, kbMat);
    keyboard.rotation.x = -Math.PI / 2;
    keyboard.position.set(0, 0.11, -0.4);
    laptopGroup.add(keyboard);

    // Laptop Screen Lid
    const lidGroup = new THREE.Group();
    lidGroup.position.set(0, 0.1, -1.6); // Hinge position

    const lidGeo = new THREE.BoxGeometry(4.6, 3.0, 0.15);
    const lidMesh = new THREE.Mesh(lidGeo, darkMetalMat);
    lidMesh.position.set(0, 1.5, 0);
    lidGroup.add(lidMesh);

    // Code Screen Display Canvas Texture
    const codeCanvas = document.createElement('canvas');
    codeCanvas.width = 512;
    codeCanvas.height = 340;
    const ctx = codeCanvas.getContext('2d');

    const codeTexture = new THREE.CanvasTexture(codeCanvas);
    const screenMat = new THREE.MeshBasicMaterial({ map: codeTexture });
    const screenGeo = new THREE.PlaneGeometry(4.3, 2.7);
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.set(0, 1.5, 0.08);
    lidGroup.add(screenMesh);

    // Angle open lid
    lidGroup.rotation.x = -0.22;
    laptopGroup.add(lidGroup);

    masterGroup.add(laptopGroup);

    // --- B. Floating 3D Geometric Code & Architecture Tokens ---
    const floatingElements = [];

    function createTechToken(geo, matColor, x, y, z, rotSpeed) {
        const mat = new THREE.MeshStandardMaterial({
            color: matColor,
            wireframe: false,
            roughness: 0.2,
            metalness: 0.7
        });
        const wireMat = new THREE.MeshBasicMaterial({ color: 0x111111, wireframe: true });
        
        const mesh = new THREE.Mesh(geo, mat);
        const wire = new THREE.Mesh(geo, wireMat);
        mesh.add(wire);
        mesh.position.set(x, y, z);
        masterGroup.add(mesh);

        floatingElements.push({
            mesh: mesh,
            initialY: y,
            rotSpeed: rotSpeed,
            floatSpeed: 0.8 + Math.random() * 0.8,
            offset: Math.random() * Math.PI * 2
        });
    }

    // Token 1: Octahedron
    createTechToken(new THREE.OctahedronGeometry(0.85, 0), 0xf0f0f0, -3.8, 2.8, 1.2, { x: 0.015, y: 0.02, z: 0.01 });

    // Token 2: Icosahedron
    createTechToken(new THREE.IcosahedronGeometry(0.7, 0), 0x111111, 3.8, 2.4, 0.5, { x: 0.01, y: 0.018, z: 0.012 });

    // Token 3: Torus Ring
    createTechToken(new THREE.TorusGeometry(0.75, 0.2, 16, 32), 0xe0e0e0, -3.2, -1.2, 2.2, { x: 0.02, y: 0.015, z: 0 });

    // Token 4: Box / Data Block
    createTechToken(new THREE.BoxGeometry(0.9, 0.9, 0.9), 0x333333, 3.4, -1.0, 1.8, { x: 0.012, y: 0.012, z: 0.02 });

    // --- C. Orbital Wireframe Rings Around Workspace ---
    const ring1Geo = new THREE.TorusGeometry(5.2, 0.025, 16, 100);
    const ring1Mat = new THREE.MeshBasicMaterial({ color: 0x999999, transparent: true, opacity: 0.4 });
    const orbitRing1 = new THREE.Mesh(ring1Geo, ring1Mat);
    orbitRing1.rotation.x = Math.PI / 3;
    masterGroup.add(orbitRing1);

    const ring2Geo = new THREE.TorusGeometry(4.4, 0.02, 16, 100);
    const ring2Mat = new THREE.MeshBasicMaterial({ color: 0x111111, transparent: true, opacity: 0.35 });
    const orbitRing2 = new THREE.Mesh(ring2Geo, ring2Mat);
    orbitRing2.rotation.x = -Math.PI / 4;
    orbitRing2.rotation.y = Math.PI / 6;
    masterGroup.add(orbitRing2);

    // --- D. Particle Galaxy ---
    const particlesCount = 120;
    const particleGeo = new THREE.BufferGeometry();
    const posArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i += 3) {
        posArray[i] = (Math.random() - 0.5) * 16;
        posArray[i + 1] = (Math.random() - 0.5) * 12;
        posArray[i + 2] = (Math.random() - 0.5) * 14;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particleMat = new THREE.PointsMaterial({
        size: 0.08,
        color: 0x111111,
        transparent: true,
        opacity: 0.5
    });
    const particlesMesh = new THREE.Points(particleGeo, particleMat);
    scene.add(particlesMesh);

    // --- Mouse Parallax ---
    let targetRotX = 0.2;
    let targetRotY = -0.3;

    window.addEventListener('mousemove', (e) => {
        const normX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
        const normY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
        targetRotY = normX * 0.55 - 0.2;
        targetRotX = -normY * 0.35 + 0.15;
    });

    window.addEventListener('touchmove', (e) => {
        if (e.touches.length > 0) {
            const touch = e.touches[0];
            const normX = (touch.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
            const normY = (touch.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
            targetRotY = normX * 0.4 - 0.2;
            targetRotX = -normY * 0.25 + 0.15;
        }
    }, { passive: true });

    // Animated Code typing loop
    const codeLines = [
        "const developer = new WebDeveloper({",
        "  name: 'Sayyid Syafiq',",
        "  stack: ['PHP 8', 'Laravel', 'JS'],",
        "  database: ['PostgreSQL', 'SQL Server'],",
        "  status: 'ACTIVE_DEVELOPMENT',",
        "  performance: 100",
        "});",
        "",
        "developer.buildArchitectures();",
        "developer.optimizeSpeed({ uptime: '99.9%' });",
        "// High Performance Code System"
    ];
    let lineIndex = 0;
    let charIndex = 0;
    let lastCodeUpdate = 0;

    function updateCodeScreen(time) {
        if (time - lastCodeUpdate > 45) {
            lastCodeUpdate = time;
            ctx.fillStyle = '#0e0e0e';
            ctx.fillRect(0, 0, codeCanvas.width, codeCanvas.height);

            // Screen Header
            ctx.fillStyle = '#1c1c1c';
            ctx.fillRect(0, 0, codeCanvas.width, 28);
            ctx.fillStyle = '#ff5f56';
            ctx.beginPath(); ctx.arc(16, 14, 5, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#ffbd2e';
            ctx.beginPath(); ctx.arc(32, 14, 5, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#27c93f';
            ctx.beginPath(); ctx.arc(48, 14, 5, 0, Math.PI * 2); ctx.fill();

            // Code lines
            ctx.font = '14px "JetBrains Mono", monospace';
            let currentY = 54;

            for (let i = 0; i <= lineIndex && i < codeLines.length; i++) {
                let text = codeLines[i];
                if (i === lineIndex) {
                    text = text.substring(0, charIndex);
                }

                if (text.includes('const') || text.includes('new') || text.includes('return')) {
                    ctx.fillStyle = '#beaffd';
                } else if (text.includes('//')) {
                    ctx.fillStyle = '#707072';
                } else if (text.includes("'")) {
                    ctx.fillStyle = '#1eaa52';
                } else {
                    ctx.fillStyle = '#e5e5e5';
                }
                ctx.fillText(text, 20, currentY);
                currentY += 22;
            }

            // Cursor blink
            if (Math.floor(time / 400) % 2 === 0) {
                ctx.fillStyle = '#ffffff';
                const textWidth = ctx.measureText(codeLines[lineIndex] ? codeLines[lineIndex].substring(0, charIndex) : '').width;
                ctx.fillRect(22 + textWidth, currentY - 36, 8, 14);
            }

            charIndex++;
            if (lineIndex < codeLines.length && charIndex > codeLines[lineIndex].length + 4) {
                charIndex = 0;
                lineIndex++;
                if (lineIndex >= codeLines.length) {
                    lineIndex = 0;
                }
            }

            codeTexture.needsUpdate = true;
        }
    }

    // Animation Loop
    let clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);

        const elapsedTime = clock.getElapsedTime();
        const timeMs = performance.now();

        updateCodeScreen(timeMs);

        masterGroup.rotation.y += (targetRotY - masterGroup.rotation.y) * 0.05;
        masterGroup.rotation.x += (targetRotX - masterGroup.rotation.x) * 0.05;

        masterGroup.position.y = Math.sin(elapsedTime * 1.2) * 0.15;

        floatingElements.forEach(item => {
            item.mesh.rotation.x += item.rotSpeed.x;
            item.mesh.rotation.y += item.rotSpeed.y;
            item.mesh.rotation.z += item.rotSpeed.z;
            item.mesh.position.y = item.initialY + Math.sin(elapsedTime * item.floatSpeed + item.offset) * 0.25;
        });

        orbitRing1.rotation.z += 0.005;
        orbitRing2.rotation.z -= 0.004;
        particlesMesh.rotation.y = elapsedTime * 0.02;

        renderer.render(scene, camera);
    }

    animate();

    // Resize Handler
    window.addEventListener('resize', () => {
        width = container.clientWidth || 360;
        height = container.clientHeight || 420;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
    });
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
                const scrollY = window.pageYOffset;
                watermarks.forEach(wm => {
                    const speed = parseFloat(wm.getAttribute('data-speed') || '0.15');
                    const direction = wm.getAttribute('data-direction') || 'horizontal';
                    
                    if (direction === 'horizontal') {
                        wm.style.transform = `translateX(${-scrollY * speed}px)`;
                    } else {
                        wm.style.transform = `translateY(${scrollY * speed}px)`;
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
