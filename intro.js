/* ---------------------------
   Three.js particle background (transparent canvas)
---------------------------- */
let scene, camera, renderer, particles;

function init() {
  scene = new THREE.Scene();

  camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );
  camera.position.z = 5;

  const canvas = document.getElementById('bg');
  renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true // <— allow transparency
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x000000, 0); // <— fully transparent, no blue wall

  // Particles
  const geometry = new THREE.BufferGeometry();
  const particleCount = 500; // tuned for mobile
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

  animate();
}

function animate() {
  requestAnimationFrame(animate);
  particles.rotation.y += 0.0009;
  particles.rotation.x += 0.0004;
  renderer.render(scene, camera);
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

init();

/* ---------------------------
   GSAP title + subtext animation
---------------------------- */
function splitToChars(el) {
  const text = el.textContent;
  el.textContent = '';
  const chars = [];
  for (const ch of text) {
    const span = document.createElement('span');
    span.textContent = ch;
    span.style.display = 'inline-block';
    el.appendChild(span);
    chars.push(span);
  }
  return chars;
}

document.addEventListener('DOMContentLoaded', () => {
  // animate both title lines
  const titleEls = document.querySelectorAll('.title');
  let delay = 0;
  titleEls.forEach((titleEl) => {
    const chars = splitToChars(titleEl);
    gsap.fromTo(
      chars,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.05,
        delay,
        onComplete: () => titleEl.classList.add('glow')
      }
    );
    delay += 0.15; // small stagger between the two lines
  });

  const subtextEl = document.getElementById('subtext');
  gsap.fromTo(
    subtextEl,
    { opacity: 0, y: 18 },
    { opacity: 1, y: 0, duration: 0.8, delay: 0.25, ease: 'power2.out' }
  );
});

/* ---------------------------
   Intersection Observer (toggle in/out)
---------------------------- */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    } else {
      entry.target.classList.remove("visible");
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll(".scroll-anim").forEach(el => observer.observe(el));

/* ---------------------------
   Redirects
---------------------------- */
document.getElementById('mitosisBtn').addEventListener('click', () => {
    window.location.href = '../mitosis/mitosis.html';
});
document.getElementById('meiosisBtn').addEventListener('click', () => {
    window.location.href = '../meiosis/meiosis.html';
});

