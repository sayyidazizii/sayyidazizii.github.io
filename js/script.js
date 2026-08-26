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
   1. Interactive 3D Web Developer Laptop & Logic Mind Map (Three.js WebGL)
   ========================================================================== */
function init3DDeveloperScene() {
    const canvas = document.getElementById('developer3DCanvas');
    if (!canvas || typeof THREE === 'undefined') return;

    const container = canvas.parentElement;
    let width = container.clientWidth || 360;
    let height = container.clientHeight || 420;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 1000);
    camera.position.set(0, 1.6, 12.0);

    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance"
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.3);
    keyLight.position.set(6, 12, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x90c0ff, 0.85);
    rimLight.position.set(-6, 8, -6);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0xfff0e6, 0.45, 30);
    fillLight.position.set(0, -4, 6);
    scene.add(fillLight);

    // Master Group (Shifted higher up)
    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    // Responsive Positioning System (Centered on all viewports, zero clipping, elevated & bold)
    function updateLayoutResponsive() {
        const w = window.innerWidth;
        const isMobile = w < 768;
        const isTablet = w >= 768 && w < 1024;

        if (isMobile) {
            masterGroup.position.set(0, 1.35, 0); // Elevated right up to hug the text snugly
            masterGroup.scale.set(1.05, 1.05, 1.05);
            camera.position.set(0, 1.25, 13.0);
        } else if (isTablet) {
            masterGroup.position.set(0, 0.9, 0); // Centered on tablet
            masterGroup.scale.set(1.1, 1.1, 1.1);
            camera.position.set(0, 1.2, 12.6);
        } else {
            masterGroup.position.set(0, 0.95, 0); // Centered within desktop canvas stage (no left clipping!)
            masterGroup.scale.set(1.18, 1.18, 1.18);
            camera.position.set(0, 1.2, 12.0);
        }
    }
    updateLayoutResponsive();

    // ==========================================================================
    // A. 3D Developer Laptop (Foreground Layer)
    // ==========================================================================
    const laptopGroup = new THREE.Group();
    laptopGroup.scale.set(0.48, 0.48, 0.48);
    laptopGroup.position.set(0, -1.05, 0.6); // Placed in foreground, elevated higher
    masterGroup.add(laptopGroup);

    const chassisMat = new THREE.MeshStandardMaterial({
        color: 0x1b1c20,
        roughness: 0.28,
        metalness: 0.82
    });

    const darkBezelMat = new THREE.MeshStandardMaterial({
        color: 0x090a0c,
        roughness: 0.5,
        metalness: 0.2
    });

    // 1. Laptop Base Body
    const baseGeo = new THREE.BoxGeometry(5.4, 0.24, 3.7);
    const laptopBase = new THREE.Mesh(baseGeo, chassisMat);
    laptopBase.position.y = -0.12;
    laptopGroup.add(laptopBase);

    // Front Notch / Opener indent
    const notchGeo = new THREE.BoxGeometry(1.4, 0.06, 0.08);
    const notchMat = new THREE.MeshStandardMaterial({ color: 0x101114, roughness: 0.5 });
    const notch = new THREE.Mesh(notchGeo, notchMat);
    notch.position.set(0, -0.05, 1.85);
    laptopGroup.add(notch);

    // Keyboard Deck Recess
    const deckGeo = new THREE.PlaneGeometry(4.8, 2.15);
    const deckMat = new THREE.MeshStandardMaterial({ color: 0x121316, roughness: 0.6, metalness: 0.3 });
    const keyboardDeck = new THREE.Mesh(deckGeo, deckMat);
    keyboardDeck.rotation.x = -Math.PI / 2;
    keyboardDeck.position.set(0, 0.005, -0.52);
    laptopGroup.add(keyboardDeck);

    // Procedural Chiclet Keyboard Texture
    const kbCanvas = document.createElement('canvas');
    kbCanvas.width = 1024;
    kbCanvas.height = 460;
    const kbCtx = kbCanvas.getContext('2d');

    function drawKeyboardTexture() {
        kbCtx.fillStyle = '#111215';
        kbCtx.fillRect(0, 0, kbCanvas.width, kbCanvas.height);

        const rows = [
            ['esc', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12', '⚡'],
            ['~', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', 'delete'],
            ['tab', 'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '[', ']', '\\'],
            ['caps', 'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';', "'", 'return'],
            ['shift', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', '<', '>', '?', 'shift'],
            ['fn', 'ctrl', 'opt', 'cmd', '      SPACEBAR      ', 'cmd', 'opt', '◀', '▲', '▼', '▶']
        ];

        const rowHeights = [45, 65, 65, 65, 65, 65];
        let currentY = 15;

        rows.forEach((row, rIdx) => {
            const h = rowHeights[rIdx];
            const gap = 8;
            const totalGaps = (row.length - 1) * gap;
            const availableWidth = kbCanvas.width - 30 - totalGaps;

            let colWeights = [];
            if (rIdx === 5) {
                colWeights = [1, 1, 1, 1.25, 5.5, 1.25, 1, 0.9, 0.9, 0.9, 0.9];
            } else if (rIdx === 4) {
                colWeights = [1.8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.2];
            } else if (rIdx === 3) {
                colWeights = [1.6, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.9];
            } else if (rIdx === 2) {
                colWeights = [1.4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.4];
            } else if (rIdx === 1) {
                colWeights = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.8];
            } else {
                colWeights = new Array(row.length).fill(1);
            }

            const totalWeight = colWeights.reduce((a, b) => a + b, 0);
            let currentX = 15;

            row.forEach((key, kIdx) => {
                const w = (colWeights[kIdx] / totalWeight) * availableWidth;
                
                kbCtx.fillStyle = '#1c1d22';
                kbCtx.beginPath();
                if (typeof kbCtx.roundRect === 'function') {
                    kbCtx.roundRect(currentX, currentY, w, h, 6);
                } else {
                    kbCtx.rect(currentX, currentY, w, h);
                }
                kbCtx.fill();

                kbCtx.strokeStyle = '#2d2e36';
                kbCtx.lineWidth = 1.5;
                kbCtx.stroke();

                kbCtx.fillStyle = '#c8cad2';
                kbCtx.font = rIdx === 0 ? 'bold 15px -apple-system, sans-serif' : 'bold 18px -apple-system, sans-serif';
                kbCtx.textAlign = 'center';
                kbCtx.textBaseline = 'middle';
                kbCtx.fillText(key, currentX + w / 2, currentY + h / 2);

                currentX += w + gap;
            });

            currentY += h + gap;
        });
    }

    drawKeyboardTexture();

    const kbTexture = new THREE.CanvasTexture(kbCanvas);
    const kbMeshMat = new THREE.MeshStandardMaterial({
        map: kbTexture,
        roughness: 0.45,
        metalness: 0.2
    });
    const kbMesh = new THREE.Mesh(new THREE.PlaneGeometry(4.7, 2.05), kbMeshMat);
    kbMesh.rotation.x = -Math.PI / 2;
    kbMesh.position.set(0, 0.008, -0.52);
    laptopGroup.add(kbMesh);

    // Large Glass Trackpad
    const trackpadGeo = new THREE.PlaneGeometry(1.9, 1.25);
    const trackpadMat = new THREE.MeshStandardMaterial({
        color: 0x222328,
        roughness: 0.25,
        metalness: 0.65
    });
    const trackpad = new THREE.Mesh(trackpadGeo, trackpadMat);
    trackpad.rotation.x = -Math.PI / 2;
    trackpad.position.set(0, 0.006, 0.95);
    laptopGroup.add(trackpad);

    const trackpadBorderGeo = new THREE.EdgesGeometry(trackpadGeo);
    const trackpadBorderMat = new THREE.LineBasicMaterial({ color: 0x383a44 });
    const trackpadBorder = new THREE.LineSegments(trackpadBorderGeo, trackpadBorderMat);
    trackpadBorder.rotation.x = -Math.PI / 2;
    trackpadBorder.position.set(0, 0.007, 0.95);
    laptopGroup.add(trackpadBorder);

    // Dual Speaker Perforations
    const speakerGeo = new THREE.PlaneGeometry(0.16, 1.9);
    const speakerMat = new THREE.MeshBasicMaterial({ color: 0x0f1013 });
    const leftSpeaker = new THREE.Mesh(speakerGeo, speakerMat);
    leftSpeaker.rotation.x = -Math.PI / 2;
    leftSpeaker.position.set(-2.55, 0.006, -0.52);
    laptopGroup.add(leftSpeaker);

    const rightSpeaker = leftSpeaker.clone();
    rightSpeaker.position.x = 2.55;
    laptopGroup.add(rightSpeaker);

    // 2. Screen Lid Assembly
    const lidGroup = new THREE.Group();
    lidGroup.position.set(0, 0, -1.85);

    const hingeGeo = new THREE.CylinderGeometry(0.09, 0.09, 5.0, 24);
    const hingeMat = new THREE.MeshStandardMaterial({ color: 0x141518, roughness: 0.3, metalness: 0.9 });
    const hinge = new THREE.Mesh(hingeGeo, hingeMat);
    hinge.rotation.z = Math.PI / 2;
    hinge.position.set(0, 0.02, 0);
    lidGroup.add(hinge);

    const lidGeo = new THREE.BoxGeometry(5.4, 3.55, 0.14);
    const lidMesh = new THREE.Mesh(lidGeo, chassisMat);
    lidMesh.position.set(0, 1.77, 0);
    lidGroup.add(lidMesh);

    const bezelGeo = new THREE.PlaneGeometry(5.2, 3.35);
    const screenBezel = new THREE.Mesh(bezelGeo, darkBezelMat);
    screenBezel.position.set(0, 1.77, 0.075);
    lidGroup.add(screenBezel);

    const camDot = new THREE.Mesh(
        new THREE.CircleGeometry(0.028, 16),
        new THREE.MeshBasicMaterial({ color: 0x152238 })
    );
    camDot.position.set(0, 3.36, 0.078);
    lidGroup.add(camDot);

    const ledDot = new THREE.Mesh(
        new THREE.CircleGeometry(0.012, 16),
        new THREE.MeshBasicMaterial({ color: 0x10b981 })
    );
    ledDot.position.set(0.07, 3.36, 0.078);
    lidGroup.add(ledDot);

    // High-Resolution Code Screen
    const screenCanvas = document.createElement('canvas');
    screenCanvas.width = 1024;
    screenCanvas.height = 660;
    const ctx = screenCanvas.getContext('2d');

    const screenTexture = new THREE.CanvasTexture(screenCanvas);
    screenTexture.minFilter = THREE.LinearFilter;
    screenTexture.magFilter = THREE.LinearFilter;

    const screenMat = new THREE.MeshBasicMaterial({ map: screenTexture });
    const screenGeo = new THREE.PlaneGeometry(4.95, 3.12);
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.set(0, 1.76, 0.077);
    lidGroup.add(screenMesh);

    lidGroup.rotation.x = -0.28;
    laptopGroup.add(lidGroup);

    // 3. Contact Shadow Beneath Laptop
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 512;
    shadowCanvas.height = 512;
    const sCtx = shadowCanvas.getContext('2d');
    const grad = sCtx.createRadialGradient(256, 256, 10, 256, 256, 240);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.45)');
    grad.addColorStop(0.35, 'rgba(0, 0, 0, 0.25)');
    grad.addColorStop(0.7, 'rgba(0, 0, 0, 0.08)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    sCtx.fillStyle = grad;
    sCtx.fillRect(0, 0, 512, 512);

    const shadowTexture = new THREE.CanvasTexture(shadowCanvas);
    const shadowGeo = new THREE.PlaneGeometry(8.5, 6.2);
    const shadowMat = new THREE.MeshBasicMaterial({
        map: shadowTexture,
        transparent: true,
        opacity: 0.45,
        depthWrite: false
    });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.y = -0.26;
    shadowMesh.position.z = -0.2;
    laptopGroup.add(shadowMesh);

    // ==========================================================================
    // B. Central PRD Atom & Clustered Mind Map (Foreground Layer - In Front of Screen)
    // ==========================================================================
    const mindMapGroup = new THREE.Group();
    mindMapGroup.position.set(0, -0.15, 1.45); // Placed directly in FRONT of the laptop screen
    masterGroup.add(mindMapGroup);

    // --- 1. Central PRD Atom Hub (Monochrome Slate / Silver Theme) ---
    const atomGroup = new THREE.Group();
    atomGroup.position.set(0, 0.95, 0); // Exact center in front of screen
    mindMapGroup.add(atomGroup);

    // PRD Nucleus Core Badge (Circular high-res canvas disc)
    const prdCanvas = document.createElement('canvas');
    prdCanvas.width = 256;
    prdCanvas.height = 256;
    const pCtx = prdCanvas.getContext('2d');

    pCtx.fillStyle = '#0f131a';
    pCtx.beginPath();
    pCtx.arc(128, 128, 116, 0, Math.PI * 2);
    pCtx.fill();

    pCtx.strokeStyle = '#64748b';
    pCtx.lineWidth = 6;
    pCtx.stroke();

    pCtx.fillStyle = 'rgba(100, 116, 139, 0.18)';
    pCtx.beginPath();
    pCtx.arc(128, 128, 98, 0, Math.PI * 2);
    pCtx.fill();

    // Central Icon & Text
    pCtx.textAlign = 'center';
    pCtx.textBaseline = 'middle';
    pCtx.fillStyle = '#ffffff';
    pCtx.font = '900 46px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    pCtx.fillText('PRD', 128, 114);

    pCtx.fillStyle = '#cbd5e1';
    pCtx.font = 'bold 15px "JetBrains Mono", monospace';
    pCtx.fillText('PRODUCT CORE', 128, 160);

    const prdTexture = new THREE.CanvasTexture(prdCanvas);
    prdTexture.minFilter = THREE.LinearFilter;
    const prdCoreMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(0.95, 0.95),
        new THREE.MeshBasicMaterial({ map: prdTexture, transparent: true, side: THREE.DoubleSide })
    );
    atomGroup.add(prdCoreMesh);

    // 3 Orbital Atom Electron Rings (Monochrome Slate / Chrome)
    const orbitRingMat = new THREE.MeshBasicMaterial({
        color: 0x94a3b8,
        transparent: true,
        opacity: 0.65
    });

    const ringRadius = 0.8;
    const ringThickness = 0.012;

    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(ringRadius, ringThickness, 16, 64), orbitRingMat);
    ring1.rotation.x = Math.PI / 3;
    atomGroup.add(ring1);

    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(ringRadius, ringThickness, 16, 64), orbitRingMat);
    ring2.rotation.y = Math.PI / 3;
    ring2.rotation.x = -Math.PI / 6;
    atomGroup.add(ring2);

    const ring3 = new THREE.Mesh(new THREE.TorusGeometry(ringRadius, ringThickness, 16, 64), orbitRingMat);
    ring3.rotation.x = -Math.PI / 3;
    ring3.rotation.z = Math.PI / 4;
    atomGroup.add(ring3);

    // 3 Orbiting Electron Spheres (Bright Silver / White)
    const electronMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
    const electronGeo = new THREE.SphereGeometry(0.042, 12, 12);

    const electron1 = new THREE.Mesh(electronGeo, electronMat);
    atomGroup.add(electron1);

    const electron2 = new THREE.Mesh(electronGeo, electronMat);
    atomGroup.add(electron2);

    const electron3 = new THREE.Mesh(electronGeo, electronMat);
    atomGroup.add(electron3);

    // --- 2. Satellite Mind Map Nodes (Monochrome Theme Matching Website) ---
    const mindMapNodes = [];

    function createMindMapCard(config) {
        const { icon, title, subtitle, tag, x, y, z, w = 1.48, h = 0.56 } = config;
        
        const cardCanvas = document.createElement('canvas');
        cardCanvas.width = 440;
        cardCanvas.height = 168;
        const cCtx = cardCanvas.getContext('2d');

        // Draw Card Background
        cCtx.fillStyle = 'rgba(15, 19, 26, 0.96)';
        cCtx.beginPath();
        if (typeof cCtx.roundRect === 'function') {
            cCtx.roundRect(6, 6, cardCanvas.width - 12, cardCanvas.height - 12, 14);
        } else {
            cCtx.rect(6, 6, cardCanvas.width - 12, cardCanvas.height - 12);
        }
        cCtx.fill();

        // Sleek Slate Border
        cCtx.strokeStyle = '#334155';
        cCtx.lineWidth = 3;
        cCtx.stroke();

        // Icon Circle on left
        cCtx.fillStyle = 'rgba(255, 255, 255, 0.08)';
        cCtx.beginPath();
        cCtx.arc(36, 38, 16, 0, Math.PI * 2);
        cCtx.fill();
        cCtx.strokeStyle = '#475569';
        cCtx.lineWidth = 1.5;
        cCtx.stroke();

        // Emoji Icon
        cCtx.font = '18px "Apple Color Emoji", "Segoe UI Emoji", sans-serif';
        cCtx.textAlign = 'center';
        cCtx.textBaseline = 'middle';
        cCtx.fillText(icon, 36, 38);

        // Tag pill on right
        cCtx.fillStyle = 'rgba(255, 255, 255, 0.06)';
        cCtx.beginPath();
        if (typeof cCtx.roundRect === 'function') {
            cCtx.roundRect(cardCanvas.width - 116, 20, 98, 28, 6);
        } else {
            cCtx.rect(cardCanvas.width - 116, 20, 98, 28);
        }
        cCtx.fill();
        cCtx.strokeStyle = '#475569';
        cCtx.lineWidth = 1.2;
        cCtx.stroke();

        cCtx.fillStyle = '#cbd5e1';
        cCtx.font = 'bold 12px "JetBrains Mono", monospace';
        cCtx.textAlign = 'center';
        cCtx.fillText(tag, cardCanvas.width - 67, 39);

        // Title
        cCtx.textAlign = 'left';
        cCtx.fillStyle = '#ffffff';
        cCtx.font = 'bold 22px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
        cCtx.fillText(title, 64, 42);

        // Divider Line
        cCtx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        cCtx.lineWidth = 1.2;
        cCtx.beginPath();
        cCtx.moveTo(20, 66);
        cCtx.lineTo(cardCanvas.width - 20, 66);
        cCtx.stroke();

        // Subtitle / Tech Stack
        cCtx.fillStyle = '#94a3b8';
        cCtx.font = '17px "JetBrains Mono", monospace';
        cCtx.fillText(subtitle, 22, 104);

        // Status indicator
        cCtx.fillStyle = '#64748b';
        cCtx.font = '14px "JetBrains Mono", monospace';
        cCtx.fillText('● SYSTEM PIPELINE', 22, 138);

        const cardTexture = new THREE.CanvasTexture(cardCanvas);
        cardTexture.minFilter = THREE.LinearFilter;

        const cardGeo = new THREE.PlaneGeometry(w, h);
        const cardMat = new THREE.MeshBasicMaterial({
            map: cardTexture,
            transparent: true,
            opacity: 0.96,
            side: THREE.DoubleSide
        });
        const cardMesh = new THREE.Mesh(cardGeo, cardMat);
        cardMesh.position.set(x, y, z);
        mindMapGroup.add(cardMesh);

        const nodeData = {
            mesh: cardMesh,
            baseX: x,
            baseY: y,
            baseZ: z,
            offset: Math.random() * Math.PI * 2,
            floatSpeed: 1.2 + Math.random() * 0.6
        };
        mindMapNodes.push(nodeData);
        return nodeData;
    }

    // Satellite Nodes Clustered in Front of Laptop Screen (Monochrome)
    const nFrontend = createMindMapCard({
        icon: '🎨',
        title: 'Frontend',
        subtitle: 'Next.js · Tailwind',
        tag: 'UI / CLIENT',
        x: -1.65, y: 1.62, z: 0.1,
        w: 1.48, h: 0.56
    });

    const nBackend = createMindMapCard({
        icon: '⚙️',
        title: 'Backend',
        subtitle: 'PHP 8.3 · Laravel',
        tag: 'API / LOGIC',
        x: 1.65, y: 1.62, z: 0.1,
        w: 1.48, h: 0.56
    });

    const nDatabase = createMindMapCard({
        icon: '🗄️',
        title: 'Database',
        subtitle: 'PostgreSQL · SQL',
        tag: 'DATA / ACID',
        x: -1.55, y: 0.32, z: 0.15,
        w: 1.48, h: 0.56
    });

    const nAiAgent = createMindMapCard({
        icon: '🤖',
        title: 'AI Agent',
        subtitle: 'LLM · Automation',
        tag: 'AI / AGENT',
        x: 1.55, y: 0.32, z: 0.15,
        w: 1.48, h: 0.56
    });

    // ==========================================================================
    // Curved Rope Cables Radiating from PRD Atom (Monochrome Slate Theme)
    // ==========================================================================
    const cablesGroup = new THREE.Group();
    mindMapGroup.add(cablesGroup);

    const cableList = [];
    const pulses = [];

    function addCurvedCable(pStart, pEnd, sag = 0.25, color = 0x64748b, opacity = 0.45) {
        const midX = (pStart.x + pEnd.x) / 2;
        const midY = Math.min(pStart.y, pEnd.y) - sag;
        const midZ = (pStart.z + pEnd.z) / 2 - 0.15;
        const controlPoint = new THREE.Vector3(midX, midY, midZ);

        const curve = new THREE.QuadraticBezierCurve3(
            new THREE.Vector3(pStart.x, pStart.y, pStart.z),
            controlPoint,
            new THREE.Vector3(pEnd.x, pEnd.y, pEnd.z)
        );

        const points = curve.getPoints(36);
        const lineGeo = new THREE.BufferGeometry().setFromPoints(points);
        const lineMat = new THREE.LineBasicMaterial({
            color: color,
            transparent: true,
            opacity: opacity
        });
        const cableMesh = new THREE.Line(lineGeo, lineMat);
        cablesGroup.add(cableMesh);

        // Animated Data Pulse along this curved cable (Silver / White Glow)
        const pulseGeo = new THREE.SphereGeometry(0.042, 8, 8);
        const pulseMat = new THREE.MeshBasicMaterial({ color: 0xf1f5f9 });
        const pulseMesh = new THREE.Mesh(pulseGeo, pulseMat);
        mindMapGroup.add(pulseMesh);

        pulses.push({
            mesh: pulseMesh,
            curve: curve,
            progress: Math.random(),
            speed: 0.008 + Math.random() * 0.006
        });

        cableList.push({ mesh: cableMesh, curve: curve });
    }

    const prdPos = { x: 0, y: 0.95, z: 0 };

    // Connect Central PRD Atom to each satellite node (Monochrome Slate / Gray)
    addCurvedCable(prdPos, { x: nFrontend.baseX, y: nFrontend.baseY - 0.28, z: nFrontend.baseZ }, 0.18, 0x64748b, 0.45);
    addCurvedCable(prdPos, { x: nBackend.baseX, y: nBackend.baseY - 0.28, z: nBackend.baseZ }, 0.18, 0x64748b, 0.45);
    addCurvedCable(prdPos, { x: nDatabase.baseX, y: nDatabase.baseY + 0.28, z: nDatabase.baseZ }, 0.18, 0x64748b, 0.45);
    addCurvedCable(prdPos, { x: nAiAgent.baseX, y: nAiAgent.baseY + 0.28, z: nAiAgent.baseZ }, 0.18, 0x64748b, 0.45);

    // Cross-connecting satellite cables (Monochrome)
    addCurvedCable({ x: nFrontend.baseX + 0.7, y: nFrontend.baseY, z: nFrontend.baseZ }, { x: nBackend.baseX - 0.7, y: nBackend.baseY, z: nBackend.baseZ }, 0.3, 0x475569, 0.35);
    addCurvedCable({ x: nFrontend.baseX, y: nFrontend.baseY - 0.28, z: nFrontend.baseZ }, { x: nDatabase.baseX, y: nDatabase.baseY + 0.28, z: nDatabase.baseZ }, 0.22, 0x475569, 0.35);
    addCurvedCable({ x: nBackend.baseX, y: nBackend.baseY - 0.28, z: nBackend.baseZ }, { x: nAiAgent.baseX, y: nAiAgent.baseY + 0.28, z: nAiAgent.baseZ }, 0.22, 0x475569, 0.35);
    addCurvedCable({ x: nDatabase.baseX + 0.7, y: nDatabase.baseY, z: nDatabase.baseZ }, { x: nAiAgent.baseX - 0.7, y: nAiAgent.baseY, z: nAiAgent.baseZ }, 0.28, 0x475569, 0.35);

    // ==========================================================================
    // C. Animated Code Typing Screen
    // ==========================================================================
    const codeLines = [
        "<?php",
        "namespace App\\Core\\Architecture;",
        "",
        "class PRDSystemArchitecture implements CoreContract {",
        "    public string $prd       = 'Product Requirements Specification';",
        "    public array  $modules   = ['Frontend', 'Backend', 'Database', 'AI Agent'];",
        "    public string $stack     = 'Next.js · PHP 8.3 · PostgreSQL · LLM';",
        "",
        "    public function buildProduct(): ProductResult {",
        "        return new ProductResult(",
        "            status: 'PRD_ALIGNED',",
        "            performance: 100,",
        "            aiAssisted: true",
        "        );",
        "    }",
        "}"
    ];

    let lineIndex = 0;
    let charIndex = 0;
    let lastCodeUpdate = 0;

    function updateCodeScreen(time) {
        if (time - lastCodeUpdate > 38) {
            lastCodeUpdate = time;

            ctx.fillStyle = '#0d1117';
            ctx.fillRect(0, 0, screenCanvas.width, screenCanvas.height);

            // Title Bar
            ctx.fillStyle = '#161b22';
            ctx.fillRect(0, 0, screenCanvas.width, 42);

            // macOS Window Controls
            ctx.fillStyle = '#ff5f56';
            ctx.beginPath(); ctx.arc(24, 21, 6.5, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#ffbd2e';
            ctx.beginPath(); ctx.arc(44, 21, 6.5, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#27c93f';
            ctx.beginPath(); ctx.arc(64, 21, 6.5, 0, Math.PI * 2); ctx.fill();

            // Tabs
            ctx.fillStyle = '#0d1117';
            ctx.fillRect(90, 6, 210, 36);
            ctx.fillStyle = '#e6edf3';
            ctx.font = 'bold 13px -apple-system, sans-serif';
            ctx.fillText('⚡ PRD-Architecture.php', 105, 28);

            ctx.fillStyle = '#8b949e';
            ctx.font = '13px -apple-system, sans-serif';
            ctx.fillText('Frontend.tsx', 330, 28);
            ctx.fillText('AiAgent.py', 450, 28);

            // Gutter
            ctx.fillStyle = '#0d1117';
            ctx.fillRect(0, 42, 54, screenCanvas.height - 76);

            // Code lines
            ctx.font = '15px "JetBrains Mono", "Fira Code", monospace';
            let currentY = 74;

            for (let i = 0; i <= lineIndex && i < codeLines.length; i++) {
                ctx.fillStyle = '#484f58';
                ctx.fillText((i + 1 < 10 ? '0' : '') + (i + 1), 16, currentY);

                let text = codeLines[i];
                if (i === lineIndex) {
                    text = text.substring(0, charIndex);
                }

                if (text.startsWith('<?php') || text.includes('namespace') || text.includes('class') || text.includes('implements') || text.includes('public') || text.includes('function') || text.includes('return') || text.includes('new')) {
                    ctx.fillStyle = '#d2a8ff';
                } else if (text.includes('//')) {
                    ctx.fillStyle = '#8b949e';
                } else if (text.includes("'")) {
                    ctx.fillStyle = '#7ee787';
                } else if (text.includes('$')) {
                    ctx.fillStyle = '#79c0ff';
                } else if (text.includes('PRD') || text.includes('ProductResult') || text.includes('CoreContract')) {
                    ctx.fillStyle = '#ffa657';
                } else {
                    ctx.fillStyle = '#e6edf3';
                }

                ctx.fillText(text, 68, currentY);
                currentY += 28;
            }

            if (Math.floor(time / 450) % 2 === 0) {
                ctx.fillStyle = '#58a6ff';
                const currentLineStr = codeLines[lineIndex] ? codeLines[lineIndex].substring(0, charIndex) : '';
                const textWidth = ctx.measureText(currentLineStr).width;
                ctx.fillRect(69 + textWidth, currentY - 48, 9, 18);
            }

            ctx.fillStyle = '#161b22';
            ctx.fillRect(0, screenCanvas.height - 34, screenCanvas.width, 34);
            ctx.fillStyle = '#8b949e';
            ctx.font = '12px -apple-system, sans-serif';
            ctx.fillText('UTF-8   |   PHP 8.3 & Next.js   |   PRD Centered ✓   |   AI-Powered Full-Stack', 20, screenCanvas.height - 13);

            charIndex++;
            if (lineIndex < codeLines.length && charIndex > codeLines[lineIndex].length + 4) {
                charIndex = 0;
                lineIndex++;
                if (lineIndex >= codeLines.length) {
                    lineIndex = 0;
                }
            }

            screenTexture.needsUpdate = true;
        }
    }

    // ==========================================================================
    // D. Interactive Mouse & Touch Drag Rotation System
    // ==========================================================================
    let isDragging = false;
    let prevPointer = { x: 0, y: 0 };
    let currentRotY = -0.35;
    let currentRotX = 0.16;
    let targetRotY = -0.35;
    let targetRotX = 0.16;
    let velY = 0;
    let velX = 0;

    function getPointerPos(e) {
        if (e.touches && e.touches.length > 0) {
            return { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }
        return { x: e.clientX, y: e.clientY };
    }

    function onPointerDown(e) {
        isDragging = true;
        const pos = getPointerPos(e);
        prevPointer.x = pos.x;
        prevPointer.y = pos.y;
        velY = 0;
        velX = 0;
        canvas.style.cursor = 'grabbing';
    }

    function onPointerMove(e) {
        if (!isDragging) return; // Do not follow mouse movement passively
        const pos = getPointerPos(e);
        const deltaX = pos.x - prevPointer.x;
        const deltaY = pos.y - prevPointer.y;

        velY = deltaX * 0.007;
        velX = deltaY * 0.007;

        targetRotY += velY;
        targetRotX += velX;

        targetRotX = Math.max(-0.35, Math.min(0.65, targetRotX));

        prevPointer.x = pos.x;
        prevPointer.y = pos.y;
    }

    function onPointerUp() {
        if (isDragging) {
            isDragging = false;
            canvas.style.cursor = 'grab';
        }
    }

    canvas.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('mouseup', onPointerUp);

    canvas.addEventListener('touchstart', onPointerDown, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: true });
    window.addEventListener('touchend', onPointerUp);
    window.addEventListener('touchcancel', onPointerUp);

    // Animation Loop
    const clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);

        const elapsedTime = clock.getElapsedTime();
        const timeMs = performance.now();

        updateCodeScreen(timeMs);

        // Friction decay
        if (!isDragging) {
            targetRotY += velY;
            targetRotX += velX;
            velY *= 0.92;
            velX *= 0.92;
            targetRotX = Math.max(-0.35, Math.min(0.65, targetRotX));
        }

        currentRotY += (targetRotY - currentRotY) * 0.09;
        currentRotX += (targetRotX - currentRotX) * 0.09;

        masterGroup.rotation.y = currentRotY;
        masterGroup.rotation.x = currentRotX;

        // Floating Laptop Animation (Foreground)
        const floatY = Math.sin(elapsedTime * 1.5) * 0.06;
        laptopGroup.position.y = -1.05 + floatY;
        shadowMesh.scale.set(1 + floatY * 0.25, 1 + floatY * 0.25, 1);

        // Animate PRD Atom Orbital Rings & Electrons
        ring1.rotation.z += 0.015;
        ring2.rotation.z -= 0.012;
        ring3.rotation.y += 0.014;

        const eAngle1 = elapsedTime * 2.2;
        electron1.position.set(
            Math.cos(eAngle1) * ringRadius,
            Math.sin(eAngle1) * ringRadius * Math.cos(Math.PI / 3),
            Math.sin(eAngle1) * ringRadius * Math.sin(Math.PI / 3)
        );

        const eAngle2 = -elapsedTime * 2.5;
        electron2.position.set(
            Math.cos(eAngle2) * ringRadius * Math.cos(Math.PI / 3),
            Math.sin(eAngle2) * ringRadius,
            Math.cos(eAngle2) * ringRadius * Math.sin(Math.PI / 3)
        );

        const eAngle3 = elapsedTime * 1.8;
        electron3.position.set(
            Math.sin(eAngle3) * ringRadius * Math.sin(Math.PI / 4),
            Math.cos(eAngle3) * ringRadius * Math.cos(Math.PI / 3),
            Math.sin(eAngle3) * ringRadius
        );

        // Animate Mind Map Nodes Micro-float (Background)
        mindMapNodes.forEach(item => {
            item.mesh.position.y = item.baseY + Math.sin(elapsedTime * item.floatSpeed + item.offset) * 0.035;
        });

        // Animate Data Pulses along curved cables / tali
        pulses.forEach(p => {
            p.progress = (p.progress + p.speed) % 1.0;
            const pt = p.curve.getPointAt(p.progress);
            p.mesh.position.copy(pt);
        });

        renderer.render(scene, camera);
    }

    animate();

    // Responsive Canvas Resize
    window.addEventListener('resize', () => {
        width = container.clientWidth || 360;
        height = container.clientHeight || 420;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
        updateLayoutResponsive();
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
