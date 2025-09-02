// =============================
// PARTICLE BACKGROUND (Three.js)
// =============================
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({
    canvas: document.getElementById("bg"),
    alpha: true,        // allows transparency
    antialias: true
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0x000000, 0); // fully transparent background

// Particle Geometry
const particleCount = 500;
const geometry = new THREE.BufferGeometry();
const positions = new Float32Array(particleCount * 3);
for (let i = 0; i < particleCount * 3; i++) {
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
// FLIP CARD LOGIC (CLICK TO FLIP)
// =============================
document.querySelectorAll(".flip-card").forEach(card => {
    card.addEventListener("click", () => {
        card.classList.toggle("flipped");
    });
});

// =============================
// BUTTON NAVIGATION
// =============================
document.getElementById('mitosis-btn').addEventListener('click', () => {
    window.location.href = '../mitosis/mitosis.html';
});
document.getElementById('home-btn').addEventListener('click', () => {
    window.location.href = '../index.html';
});
document.getElementById('quiz-btn').addEventListener('click', () => {
    window.location.href = '../quiz/quiz.html';
});
