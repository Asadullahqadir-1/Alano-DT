document.body.classList.add('is-loading');

const loader = document.createElement('div');
loader.className = 'site-loader';
loader.innerHTML = "<div class='loader-card'><p class='loader-title'>Loading Casino Hub</p><div class='loader-spinner' aria-hidden='true'></div></div>";
document.body.appendChild(loader);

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

window.addEventListener('load', () => {
  loader.classList.add('hidden');
  document.body.classList.remove('is-loading');
  window.setTimeout(() => {
    loader.remove();
  }, 340);
});
