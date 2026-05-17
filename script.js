/* ── Nav scroll ───────────────────────── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
});

/* ── Mobile menu ──────────────────────── */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.remove('open')));

/* ── Scroll fade-in ───────────────────── */
const fadeEls = document.querySelectorAll('.fade-up');
const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            io.unobserve(e.target);
        }
    });
}, { threshold: 0.12 });
fadeEls.forEach(el => io.observe(el));

/* ── Counter animations ───────────────── */
function animateCounter(el, target, suffix = '', duration = 1800) {
    let start = null;
    const step = (ts) => {
        if (!start) start = ts;
        const p = Math.min((ts - start) / duration, 1);
        const ease = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(ease * target) + suffix;
        if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
}

/* Hero counter */
const heroCounter = document.getElementById('hero-counter');
const barFill = document.getElementById('heroBar');
const barCounter = document.getElementById('bar-counter');
let heroCounterDone = false;
const heroIO = new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !heroCounterDone) {
        heroCounterDone = true;
        animateCounter(heroCounter, 94, '%');
        animateCounter(barCounter, 94, '%');
        setTimeout(() => { barFill.style.width = '94%'; }, 200);
    }
}, { threshold: 0.3 });
heroIO.observe(heroCounter);

/* ── Skills data & rendering ──────────── */
const skills = [
    { name: 'Excel', icon: '📗', level: 85, cat: 'Spreadsheets' },
    { name: 'SQL', icon: '🗄️', level: 78, cat: 'Database' },
    { name: 'Python', icon: '🐍', level: 70, cat: 'Programming' },
    { name: 'Power BI', icon: '📊', level: 75, cat: 'Visualization' },
    { name: 'Tableau', icon: '📈', level: 65, cat: 'Visualization' },
    { name: 'Data Cleaning', icon: '🧹', level: 88, cat: 'Core Skill' },
    { name: 'Data Viz', icon: '🎨', level: 80, cat: 'Core Skill' },
    { name: 'Statistics', icon: '📐', level: 72, cat: 'Analytics' },
    { name: 'Pandas', icon: '🐼', level: 74, cat: 'Python Lib' },
    { name: 'Google Sheets', icon: '📋', level: 90, cat: 'Spreadsheets' },
];

const skillsGrid = document.querySelector('.skills-grid');
skills.forEach((s, i) => {
    const delay = (i * 0.05).toFixed(2);
    skillsGrid.innerHTML += `
    <div class="skill-card fade-up" style="transition-delay:${delay}s">
      <div class="skill-icon">${s.icon}</div>
      <div class="skill-name">${s.name}</div>
      <div class="skill-cat">${s.cat}</div>
      <div class="skill-bar-bg">
        <div class="skill-bar-fill" data-level="${s.level}" style="width:0%"></div>
      </div>
      <div class="skill-pct">${s.level}%</div>
    </div>`;
});

/* Animate skill bars on scroll */
const skillIO = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
                setTimeout(() => { bar.style.width = bar.dataset.level + '%'; }, 200);
            });
        }
    });
}, { threshold: 0.1 });
skillIO.observe(skillsGrid);

/* Re-observe dynamically added skill cards for fade-up */
const newFadeEls = skillsGrid.querySelectorAll('.fade-up');
newFadeEls.forEach(el => io.observe(el));

/* ── Hero chart ───────────────────────── */
(function () {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const data = [42, 58, 51, 74, 68, 89, 95, 88, 102, 118, 109, 134];
    const ctx = document.getElementById('heroChart').getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 110);
    grad.addColorStop(0, 'rgba(29,158,117,0.18)');
    grad.addColorStop(1, 'rgba(29,158,117,0)');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: months,
            datasets: [{
                data,
                borderColor: '#1D9E75',
                borderWidth: 2.5,
                backgroundColor: grad,
                fill: true,
                tension: 0.45,
                pointRadius: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false }, tooltip: { enabled: false } },
            scales: { x: { display: false }, y: { display: false } },
            animation: { duration: 1800, easing: 'easeInOutQuart' }
        }
    });
})();

/* ── Project Chart 1 — Area ───────────── */
(function () {
    const ctx = document.getElementById('projChart1').getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 130);
    grad.addColorStop(0, 'rgba(29,158,117,0.15)');
    grad.addColorStop(1, 'rgba(29,158,117,0)');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                data: [42, 58, 51, 74, 68, 89, 95, 88, 102, 118, 109, 134],
                borderColor: '#1D9E75',
                borderWidth: 2,
                backgroundColor: grad,
                fill: true,
                tension: 0.45,
                pointRadius: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: { x: { display: false }, y: { display: false } }
        }
    });
})();

/* ── Project Chart 2 — Bar ────────────── */
(function () {
    const ctx = document.getElementById('projChart2').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['New', 'Returning', 'Churned', 'At-Risk', 'VIP'],
            datasets: [{
                data: [340, 520, 89, 204, 137],
                backgroundColor: ['#1D9E75', '#0F6E56', '#f87171', '#fbbf24', '#818cf8'],
                borderRadius: 6,
                borderSkipped: false
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                x: { grid: { display: false }, ticks: { font: { size: 10 }, color: '#a0aba9' } },
                y: { display: false }
            }
        }
    });
})();

/* ── Project Chart 3 — Line ───────────── */
(function () {
    const ctx = document.getElementById('projChart3').getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 130);
    grad.addColorStop(0, 'rgba(239,68,68,0.15)');
    grad.addColorStop(1, 'rgba(239,68,68,0)');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'],
            datasets: [{
                data: [120, 340, 580, 820, 1100, 950, 780, 620],
                borderColor: '#ef4444',
                borderWidth: 2,
                backgroundColor: grad,
                fill: true,
                tension: 0.35,
                pointRadius: 3,
                pointBackgroundColor: '#ef4444'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: { x: { display: false }, y: { display: false } }
        }
    });
})();

/* ── Contact form ─────────────────────── */
const submitBtn = document.getElementById('submitBtn');
submitBtn.addEventListener('click', () => {
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    setTimeout(() => {
        submitBtn.style.display = 'none';
        document.getElementById('form-success').style.display = 'block';
    }, 1200);
});

/* ── Active nav highlight ─────────────── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
        if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    navLinks.forEach(a => {
        a.style.color = a.getAttribute('href') === '#' + current ? 'var(--teal)' : '';
    });
}, { passive: true });