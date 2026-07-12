const dot = document.getElementById('cdot');
const ring = document.getElementById('cring');
let mx = 0, my = 0, rx = 0, ry = 0;
window.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px'; dot.style.top = my + 'px';
});
function loop() { rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18; ring.style.left = rx + 'px'; ring.style.top = ry + 'px'; requestAnimationFrame(loop); }
loop();
document.querySelectorAll('a, button, input, textarea').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('grow'));
    el.addEventListener('mouseleave', () => ring.classList.remove('grow'));
});

const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
    nav.style.background = window.scrollY > 40 ? 'rgba(250,250,248,0.92)' : 'rgba(250,250,248,0.7)';
});

const sections = document.querySelectorAll('section[data-section]');
const navLinks = document.querySelectorAll('.nav-links a');
const railNum = document.getElementById('railNum');
const railLabel = document.getElementById('railLabel');
const railFill = document.getElementById('railFill');
const secIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.id;
            const name = entry.target.dataset.section;
            const idx = Array.from(sections).indexOf(entry.target) + 1;
            navLinks.forEach(l => l.classList.toggle('active', l.dataset.sec === id));
            railNum.textContent = String(idx).padStart(2, '0');
            railLabel.textContent = name.toUpperCase();
        }
    });
}, { rootMargin: '-45% 0px -45% 0px' });
sections.forEach(s => secIO.observe(s));

window.addEventListener('scroll', () => {
    const h = document.documentElement;
    const pct = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    railFill.style.height = Math.min(100, Math.max(0, pct)) + '%';
});

const revealEls = document.querySelectorAll('.reveal');
const revIO = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); revIO.unobserve(e.target); } });
}, { threshold: 0.15 });
revealEls.forEach(el => revIO.observe(el));

const counters = document.querySelectorAll('[data-count]');
const countIO = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            const el = e.target;
            const target = parseInt(el.dataset.count, 10);
            const dur = 1400;
            const start = performance.now();
            function tick(now) {
                const p = Math.min(1, (now - start) / dur);
                const eased = 1 - Math.pow(1 - p, 3);
                el.textContent = Math.round(eased * target);
                if (p < 1) requestAnimationFrame(tick);
            }
            requestAnimationFrame(tick);
            countIO.unobserve(el);
        }
    });
}, { threshold: 0.5 });
counters.forEach(c => countIO.observe(c));

const slides = document.querySelectorAll('.test-slide');
const dots = document.querySelectorAll('.test-dots button');
let ti = 0;
function showSlide(i) {
    slides.forEach((s, idx) => s.classList.toggle('active', idx === i));
    dots.forEach((d, idx) => d.classList.toggle('active', idx === i));
    ti = i;
}
dots.forEach(d => d.addEventListener('click', () => showSlide(parseInt(d.dataset.i, 10))));
setInterval(() => showSlide((ti + 1) % slides.length), 6000);