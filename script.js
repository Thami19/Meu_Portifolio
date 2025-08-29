// Mobile nav toggle & active link highlight
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
const links = document.querySelectorAll('.nav a');

toggle?.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(opened));
});

links.forEach(l => l.addEventListener('click', () => nav.classList.remove('open')));

document.getElementById('year').textContent = new Date().getFullYear();

const sections = document.querySelectorAll('section[id]');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    const id = entry.target.getAttribute('id');
    const menuLink = document.querySelector(`.nav a[href="#${id}"]`);
    if (entry.isIntersecting) {
      document.querySelectorAll('.nav a').forEach(a => a.classList.remove('active'));
      menuLink?.classList.add('active');
    }
  });
}, { threshold: 0.6 });

sections.forEach(section => observer.observe(section));


function setupCircularProgress() {
  const items = document.querySelectorAll('.progress');
  items.forEach(item => {
    const value = parseInt(item.dataset.percentage, 10) || 0;
    const circle = item.querySelector('circle.fg');
    const text = item.querySelector('.value');
    const r = 52;
    const circumference = 2 * Math.PI * r; // ~326.72
    circle.style.strokeDasharray = `${circumference}`;
    circle.style.strokeDashoffset = `${circumference}`;

    let defs = document.querySelector('svg defs');
    if (!defs) {
      defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
      const grad = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
      grad.setAttribute('id', 'grad');
      grad.setAttribute('x1', '0%'); grad.setAttribute('y1', '0%');
      grad.setAttribute('x2', '100%'); grad.setAttribute('y2', '0%');
      const stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
      stop1.setAttribute('offset', '0%'); stop1.setAttribute('stop-color', '#7c4dff');
      const stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
      stop2.setAttribute('offset', '100%'); stop2.setAttribute('stop-color', '#00e5ff');
      grad.appendChild(stop1); grad.appendChild(stop2);
      defs.appendChild(grad);
      document.querySelectorAll('.progress svg').forEach(svg => svg.prepend(defs.cloneNode(true)));
    }

    let start = null;
    const duration = 1200;
    function animate(ts) {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const target = circumference * (1 - value / 100);
      const current = circumference - (circumference - target) * progress;
      circle.style.strokeDashoffset = `${current}`;
      text.textContent = `${Math.round(value * progress)}%`;
      if (progress < 1) requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
  });
}
setupCircularProgress();