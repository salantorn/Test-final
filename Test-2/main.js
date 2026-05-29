/* ====================================================
   FORTUNE TELLING LANDING PAGE — MAIN.JS
   Particles, Interactions, Depth Tracking, Animations
   ==================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initTopicTags();
  initButtonEffects();
  initParallaxDepth();
  initGlassCardTilt();
  initCursorGlow();
});

/* ==================================================
   PARTICLE SYSTEM — Stars & Magical Dust
   ================================================== */
function initParticles() {
  const canvas = document.getElementById('particlesCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width, height;
  const particles = [];
  const PARTICLE_COUNT = 80;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  resize();
  window.addEventListener('resize', resize);

  // Particle class
  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 2.5 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.speedY = (Math.random() - 0.5) * 0.3 - 0.15; // slight upward drift
      this.opacity = Math.random() * 0.6 + 0.1;
      this.opacitySpeed = (Math.random() - 0.5) * 0.008;
      this.life = Math.random() * 300 + 200;
      this.maxLife = this.life;

      // Color: mix between gold and purple
      const colorChoice = Math.random();
      if (colorChoice < 0.4) {
        this.color = { r: 201, g: 164, b: 74 }; // gold
      } else if (colorChoice < 0.7) {
        this.color = { r: 178, g: 102, b: 232 }; // purple
      } else {
        this.color = { r: 232, g: 221, b: 208 }; // warm white
      }
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.life--;

      // Twinkle
      this.opacity += this.opacitySpeed;
      if (this.opacity > 0.8 || this.opacity < 0.05) {
        this.opacitySpeed *= -1;
      }

      // Fade out near end of life
      const lifeFraction = this.life / this.maxLife;
      if (lifeFraction < 0.2) {
        this.opacity *= lifeFraction / 0.2;
      }

      if (this.life <= 0 || this.x < -20 || this.x > width + 20 || this.y < -20 || this.y > height + 20) {
        this.reset();
      }
    }

    draw() {
      ctx.beginPath();
      const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 2);
      gradient.addColorStop(0, `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${this.opacity})`);
      gradient.addColorStop(1, `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, 0)`);
      ctx.fillStyle = gradient;
      ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Initialize particles
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animate);
  }

  animate();
}

/* ==================================================
   TOPIC TAG SELECTION
   ================================================== */
function initTopicTags() {
  const tags = document.querySelectorAll('.topic-tag');
  const questionInput = document.getElementById('questionInput');

  tags.forEach(tag => {
    tag.addEventListener('click', () => {
      // Toggle active state
      const wasActive = tag.classList.contains('active');
      
      // Remove active from all
      tags.forEach(t => t.classList.remove('active'));

      if (!wasActive) {
        tag.classList.add('active');
        
        // Magnetic pulse effect
        tag.style.transform = 'scale(0.95)';
        setTimeout(() => {
          tag.style.transform = 'translateY(-2px)';
        }, 100);

        // Add topic to textarea
        const topic = tag.dataset.topic;
        if (questionInput && !questionInput.value.includes(topic)) {
          if (questionInput.value.length > 0) {
            questionInput.value += '\n';
          }
          questionInput.value += `อยากรู้เรื่อง${topic}`;
        }
      }
    });

    // Hover sound-like visual pulse
    tag.addEventListener('mouseenter', () => {
      tag.style.transition = 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)';
    });

    tag.addEventListener('mouseleave', () => {
      if (!tag.classList.contains('active')) {
        tag.style.transform = '';
      }
    });
  });
}

/* ==================================================
   BUTTON EFFECTS
   ================================================== */
function initButtonEffects() {
  const btnStart = document.getElementById('btnStart');
  const btnSkip = document.getElementById('btnSkip');

  // Click ripple effect
  [btnStart, btnSkip].forEach(btn => {
    if (!btn) return;
    
    btn.addEventListener('click', (e) => {
      // Create ripple
      const ripple = document.createElement('span');
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(201, 164, 74, 0.3), transparent);
        transform: scale(0);
        animation: rippleExpand 0.6s ease-out forwards;
        pointer-events: none;
      `;

      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });

  // Add ripple animation style
  const style = document.createElement('style');
  style.textContent = `
    @keyframes rippleExpand {
      to {
        transform: scale(2.5);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);
}

/* ==================================================
   PARALLAX DEPTH — Mouse tracking
   ================================================== */
function initParallaxDepth() {
  const scene = document.getElementById('scene');
  const crystalGlow = document.getElementById('crystalGlow');
  const sceneBg = document.getElementById('sceneBg');
  const titleSection = document.getElementById('titleSection');
  const incenseRight = document.getElementById('incenseContainer');
  const incenseLeft = document.getElementById('incenseContainerLeft');
  const floatingOrbs = document.querySelector('.floating-orbs');

  if (!scene) return;

  let mouseX = 0;
  let mouseY = 0;
  let targetX = 0;
  let targetY = 0;

  scene.addEventListener('mousemove', (e) => {
    const rect = scene.getBoundingClientRect();
    mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;  // -1 to 1
    mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  });

  // Reset to center when mouse leaves
  scene.addEventListener('mouseleave', () => {
    mouseX = 0;
    mouseY = 0;
  });

  function animateParallax() {
    // Smooth lerp — lower value = smoother, more cinematic
    targetX += (mouseX - targetX) * 0.04;
    targetY += (mouseY - targetY) * 0.04;

    // Background subtle movement (deepest layer)
    if (sceneBg) {
      sceneBg.style.transform = `scale(1.05) translate(${targetX * -10}px, ${targetY * -6}px)`;
    }

    // Crystal glow follows slightly
    if (crystalGlow) {
      crystalGlow.style.marginLeft = `${targetX * 15}px`;
      crystalGlow.style.marginTop = `${targetY * 10}px`;
    }

    // Title slight float (mid layer)
    if (titleSection) {
      titleSection.style.transform = `translate(${targetX * 6}px, ${targetY * 4}px)`;
    }

    // Right incense sway
    if (incenseRight) {
      incenseRight.style.transform = `translate(${targetX * 8}px, ${targetY * 4}px)`;
    }

    // Left incense sway (mirrored — already scaleX(-1) via CSS)
    if (incenseLeft) {
      incenseLeft.style.transform = `scaleX(-1) translate(${targetX * -8}px, ${targetY * 4}px)`;
    }

    // Floating orbs layer
    if (floatingOrbs) {
      floatingOrbs.style.transform = `translate(${targetX * 12}px, ${targetY * 8}px)`;
    }

    requestAnimationFrame(animateParallax);
  }

  animateParallax();
}

/* ==================================================
   GLASS CARD 3D TILT - ปิดการใช้งาน
   ================================================== */
function initGlassCardTilt() {
  // ปิดการใช้งาน 3D tilt effect
  return;
}

/* ==================================================
   CURSOR GLOW EFFECT
   ================================================== */
function initCursorGlow() {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed;
    width: 250px;
    height: 250px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(155, 77, 202, 0.06), transparent 70%);
    pointer-events: none;
    z-index: 4;
    transform: translate(-50%, -50%);
    transition: opacity 0.3s ease;
    opacity: 0;
  `;
  document.body.appendChild(glow);

  let glowVisible = false;

  document.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';

    if (!glowVisible) {
      glowVisible = true;
      glow.style.opacity = '1';
    }
  });

  document.addEventListener('mouseleave', () => {
    glowVisible = false;
    glow.style.opacity = '0';
  });
}
