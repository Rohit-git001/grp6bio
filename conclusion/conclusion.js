/* ---------------------------
   Three.js Particle Background
---------------------------- */
let scene, camera, renderer, particles;

function initParticles() {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 5;

  const canvas = document.getElementById('bg');
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const geometry = new THREE.BufferGeometry();
  const particleCount = 500;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 18;
  }
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const material = new THREE.PointsMaterial({
    color: 0x00f5ff,
    size: 0.08,
    transparent: true,
    opacity: 0.9
  });

  particles = new THREE.Points(geometry, material);
  scene.add(particles);

  animateParticles();
}

function animateParticles() {
  requestAnimationFrame(animateParticles);
  particles.rotation.y += 0.0009;
  particles.rotation.x += 0.0004;
  renderer.render(scene, camera);
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

initParticles();

/* ---------------------------
   GSAP Animation for Title & Subtext
---------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  const titleEls = document.querySelectorAll('.title');
  titleEls.forEach((titleEl) => {
    gsap.fromTo(titleEl, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" });
  });

  const subtextEl = document.getElementById('subtext');
  gsap.fromTo(subtextEl, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.8, delay: 0.3, ease: "power2.out" });
});

/* ---------------------------
   Scroll Animation Observer
---------------------------- */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
    else entry.target.classList.remove("visible");
  });
}, { threshold: 0.2 });

document.querySelectorAll(".scroll-anim").forEach(el => observer.observe(el));

/* ---------------------------
   Collapsible Info Boxes
---------------------------- */
const collapsibles = document.querySelectorAll(".collapsible");
collapsibles.forEach((btn) => {
  btn.addEventListener("click", () => {
    const content = btn.nextElementSibling;
    content.classList.toggle("open");
  });
});

/* ---------------------------
   Back to Home Button
---------------------------- */
document.getElementById('homeBtn').addEventListener('click', () => {
  window.location.href = '../index.html';
});
