// =============================
// PARTICLE BACKGROUND (Three.js)
// =============================

// Initialize Three.js Scene
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById("bg"), alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
camera.position.z = 5;

// Create Particles
const particlesCount = 500;
const geometry = new THREE.BufferGeometry();
const positions = new Float32Array(particlesCount * 3);

for (let i = 0; i < particlesCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 10;
}
geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

const material = new THREE.PointsMaterial({
    color: 0x00f5ff,
    size: 0.02,
    transparent: true,
    opacity: 0.8
});

const particles = new THREE.Points(geometry, material);
scene.add(particles);

// Animate Particles
function animate() {
    requestAnimationFrame(animate);

    particles.rotation.y += 0.0008;
    particles.rotation.x += 0.0005;

    renderer.render(scene, camera);
}
animate();

// Resize Handling
window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// =============================
// FLASHCARD FLIP LOGIC
// =============================
const flipCards = document.querySelectorAll(".flip-card");

flipCards.forEach(card => {
    card.addEventListener("click", () => {
        card.classList.toggle("flipped");
    });
});

// =============================
// BUTTON NAVIGATION FIX
// =============================
function redirectTo(page) {
    window.location.href = page;
}

// Attach event listeners now that IDs exist
document.getElementById("home-btn").addEventListener("click", () => {
    redirectTo("../index.html");
});

document.getElementById("meiosis-btn").addEventListener("click", () => {
    redirectTo("../meiosis/meiosis.html");
});
