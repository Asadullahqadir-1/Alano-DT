document.body.classList.add('is-loading');

const loader = document.createElement('div');
loader.className = 'site-loader';
loader.innerHTML = "<div class='loader-card'><p class='loader-title'>Loading Casino Hub</p><div class='loader-spinner' aria-hidden='true'></div></div>";
document.body.appendChild(loader);

const canvas = document.createElement('canvas');
canvas.className = 'particle-canvas';
document.body.appendChild(canvas);

const ticker = document.createElement('div');
ticker.className = 'jackpot-ticker';
ticker.innerHTML = "<div class='jackpot-track'><span class='jackpot-item'>Live Winners: <strong>PKR 12,450</strong></span><span class='jackpot-item'>Fast Cashout: <strong>JazzCash / EasyPaisa</strong></span><span class='jackpot-item'>New Campaign: <strong>Welcome Boost Active</strong></span><span class='jackpot-item'>VIP Club: <strong>Weekly Reward Drops</strong></span><span class='jackpot-item'>Live Winners: <strong>PKR 12,450</strong></span><span class='jackpot-item'>Fast Cashout: <strong>JazzCash / EasyPaisa</strong></span><span class='jackpot-item'>New Campaign: <strong>Welcome Boost Active</strong></span><span class='jackpot-item'>VIP Club: <strong>Weekly Reward Drops</strong></span></div>";

const header = document.querySelector('header');
if (header && header.parentNode) {
  if (!document.querySelector('.jackpot-ticker')) {
    header.insertAdjacentElement('afterend', ticker);
  }
} else {
  document.body.insertBefore(ticker, document.body.firstChild);
}

document.querySelectorAll('.btn-play').forEach((link) => {
  link.addEventListener('click', () => {
    // Replace with your analytics provider event if needed.
    console.log('Affiliate CTA clicked');
  });
});

const hero = document.querySelector('.hero');
if (hero && !hero.querySelector('.hero-stats')) {
  const stats = document.createElement('div');
  stats.className = 'hero-stats';
  stats.innerHTML = [
    "<div class='stat-pill'><span class='stat-label'>Live Offers</span><span class='stat-value' data-counter='27'>0</span></div>",
    "<div class='stat-pill'><span class='stat-label'>Apps Reviewed</span><span class='stat-value' data-counter='46'>0</span></div>",
    "<div class='stat-pill'><span class='stat-label'>Guides Updated</span><span class='stat-value' data-counter='30'>0</span></div>"
  ].join('');
  hero.appendChild(stats);
}

document.querySelectorAll('h2').forEach((heading, index) => {
  if (heading.querySelector('.section-chip')) {
    return;
  }
  const tags = ['hot', 'vip', 'play', 'guide'];
  const chip = document.createElement('span');
  chip.className = 'section-chip';
  chip.textContent = tags[index % tags.length];
  heading.prepend(chip);
});

function animateCounter(el) {
  const target = Number(el.getAttribute('data-counter') || '0');
  const duration = 900;
  const start = performance.now();

  function frame(now) {
    const progress = Math.min((now - start) / duration, 1);
    const value = Math.floor(target * progress);
    el.textContent = String(value);
    if (progress < 1) {
      requestAnimationFrame(frame);
    }
  }

  requestAnimationFrame(frame);
}

document.querySelectorAll('.stat-value[data-counter]').forEach((el) => animateCounter(el));

const revealTargets = document.querySelectorAll('.hero, .card, .cta-box, .faq details');
revealTargets.forEach((el) => el.classList.add('reveal'));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
    rootMargin: '0px 0px -8% 0px'
  }
);

revealTargets.forEach((el) => observer.observe(el));

const ctx = canvas.getContext('2d');
let particles = [];
let width = 0;
let height = 0;

function resizeCanvas() {
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width;
  canvas.height = height;
  const count = Math.min(55, Math.max(22, Math.floor(width / 24)));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2 + 0.8,
    vx: (Math.random() - 0.5) * 0.28,
    vy: (Math.random() - 0.5) * 0.28
  }));
}

function drawParticles() {
  if (!ctx) {
    return;
  }

  ctx.clearRect(0, 0, width, height);

  particles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;

    if (p.x < -10) p.x = width + 10;
    if (p.x > width + 10) p.x = -10;
    if (p.y < -10) p.y = height + 10;
    if (p.y > height + 10) p.y = -10;

    ctx.beginPath();
    ctx.fillStyle = 'rgba(14, 78, 124, 0.2)';
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  });

  for (let i = 0; i < particles.length; i += 1) {
    for (let j = i + 1; j < particles.length; j += 1) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(242, 163, 17, ${0.16 - dist / 760})`;
        ctx.lineWidth = 1;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }

  window.requestAnimationFrame(drawParticles);
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);
window.requestAnimationFrame(drawParticles);

window.addEventListener('load', () => {
  loader.classList.add('hidden');
  document.body.classList.remove('is-loading');
  window.setTimeout(() => {
    loader.remove();
  }, 340);
});
