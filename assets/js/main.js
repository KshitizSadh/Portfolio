// ---------------------------------------------------------------------------
// Mobile nav toggle
// ---------------------------------------------------------------------------
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
}

// Highlight active nav link on scroll
const sections = document.querySelectorAll('main section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

function setActiveLink() {
    let current = '';
    sections.forEach(sec => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 120 && rect.bottom >= 120) current = sec.id;
    });
    navAnchors.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
    });
}
window.addEventListener('scroll', setActiveLink, { passive: true });
setActiveLink();

// ---------------------------------------------------------------------------
// Reveal-on-scroll
// ---------------------------------------------------------------------------
const revealEls = document.querySelectorAll('.reveal');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (reduceMotion) {
    revealEls.forEach(el => el.classList.add('in-view'));
} else {
    const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    revealEls.forEach(el => io.observe(el));
}

// ---------------------------------------------------------------------------
// Terminal typing effect
// ---------------------------------------------------------------------------
const terminalBody = document.getElementById('terminal-body');

const terminalScript = [
    { type: 'cmd', text: 'whoami' },
    { type: 'out', text: 'kshitiz — final-year B.Sc (Hons) CS, Ramanujan College, DU' },
    { type: 'cmd', text: 'cat focus.txt' },
    { type: 'out', text: 'VAPT / Penetration Testing  ·  SOC / Blue Team Operations' },
    { type: 'cmd', text: './ctf.sh --team GenZCTF --event boroCTF2026' },
    { type: 'ok', text: '[+] challenges cleared — web, forensics, crypto, kernel re' },
    { type: 'cmd', text: 'tail -f achievements.log' },
    { type: 'ok', text: '[\u2713] CRTA certified' },
    { type: 'ok', text: '[\u2713] TryHackMe global rank — top 3%' },
    { type: 'pending', text: '[\u2026] Security+ SY0-701 — in progress' },
];

function buildLine({ type, text }) {
    const line = document.createElement('div');
    line.className = 'terminal-line';
    if (type === 'cmd') {
        line.innerHTML = `<span class="terminal-prompt">$</span>${escapeHtml(text)}`;
    } else if (type === 'ok') {
        line.innerHTML = `<span class="terminal-ok">${escapeHtml(text)}</span>`;
    } else if (type === 'pending') {
        line.innerHTML = `<span class="terminal-pending">${escapeHtml(text)}</span>`;
    } else {
        line.innerHTML = `<span class="terminal-out">${escapeHtml(text)}</span>`;
    }
    return line;
}

function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

async function typeLine(el, text) {
    for (let i = 0; i <= text.length; i++) {
        el.textContent = text.slice(0, i);
        await sleep(14);
    }
}

function sleep(ms) { return new Promise(res => setTimeout(res, ms)); }

async function runTerminal() {
    if (!terminalBody) return;

    if (reduceMotion) {
        terminalScript.forEach(item => terminalBody.appendChild(buildLine(item)));
        const cur = document.createElement('span');
        cur.className = 'terminal-cursor';
        terminalBody.appendChild(cur);
        return;
    }

    for (const item of terminalScript) {
        const line = document.createElement('div');
        line.className = 'terminal-line';
        terminalBody.appendChild(line);

        if (item.type === 'cmd') {
            const prompt = document.createElement('span');
            prompt.className = 'terminal-prompt';
            prompt.textContent = '$';
            const typed = document.createElement('span');
            line.appendChild(prompt);
            line.appendChild(typed);
            await typeLine(typed, item.text);
            await sleep(220);
        } else {
            const span = document.createElement('span');
            span.className = item.type === 'ok' ? 'terminal-ok' : (item.type === 'pending' ? 'terminal-pending' : 'terminal-out');
            line.appendChild(span);
            await typeLine(span, item.text);
            await sleep(320);
        }
    }
    const cur = document.createElement('span');
    cur.className = 'terminal-cursor';
    terminalBody.appendChild(cur);
}

runTerminal();

// ---------------------------------------------------------------------------
// Animated stat counters
// ---------------------------------------------------------------------------
const counters = document.querySelectorAll('[data-count]');

function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    if (reduceMotion || isNaN(target)) {
        el.textContent = target + suffix;
        return;
    }
    let start = 0;
    const duration = 900;
    const startTime = performance.now();
    function step(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const value = Math.floor(progress * target);
        el.textContent = value + suffix;
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target + suffix;
    }
    requestAnimationFrame(step);
}

const counterIo = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterIo.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });
counters.forEach(el => counterIo.observe(el));

// ---------------------------------------------------------------------------
// Contact form — mailto handoff (static site, no backend)
// ---------------------------------------------------------------------------
const contactForm = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');
const CONTACT_EMAIL = 'your.email@example.com'; // TODO: replace with your real inbox

if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
        event.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !message) {
            formNote.textContent = 'Please fill in every field first.';
            formNote.classList.add('show');
            return;
        }

        const subject = encodeURIComponent(`Portfolio contact from ${name}`);
        const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

        formNote.textContent = 'Opening your email client…';
        formNote.classList.add('show');
    });
}

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
