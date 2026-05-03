/* ============================================================
    COUNTDOWN
============================================================ */
const targetDate = new Date("2026-10-22T10:00:00").getTime();
const countdown = setInterval(() => {
    const now = new Date().getTime();
    const distance = targetDate - now;
    const days    = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours   = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);
    document.getElementById("days").innerText    = days.toString().padStart(2,'0');
    document.getElementById("hours").innerText   = hours.toString().padStart(2,'0');
    document.getElementById("minutes").innerText = minutes.toString().padStart(2,'0');
    document.getElementById("seconds").innerText = seconds.toString().padStart(2,'0');
    if (distance < 0) {
        clearInterval(countdown);
        document.querySelector(".countdown").innerHTML = "<p style='color:var(--gold);font-family:Bebas Neue;font-size:2rem;letter-spacing:.1em;'>EVENT IS LIVE!</p>";
    }
}, 1000);

/* ============================================================
    HEADER SCROLL
============================================================ */
const header = document.getElementById('mainHeader');
window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
});

/* ============================================================
    HERO SLIDER — 1.5s per slide
============================================================ */
const slides = document.querySelectorAll('.hero-slide');
const dots   = document.querySelectorAll('.hero-dot');
let current  = 0;
let heroTimer;

function goToSlide(index) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
}

function startSlider() {
    heroTimer = setInterval(() => {
        goToSlide(current + 1);
    }, 3000);
}

dots.forEach(dot => {
    dot.addEventListener('click', () => {
        clearInterval(heroTimer);
        goToSlide(parseInt(dot.dataset.index));
        startSlider();
    });
});

startSlider();

/* ============================================================
    SCROLL REVEAL (IntersectionObserver)
============================================================ */
const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .stagger-children');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.12 });

revealEls.forEach(el => observer.observe(el));

/* ============================================================
    GALLERY LIGHTBOX
============================================================ */
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox     = document.getElementById('lightbox');
const lightboxImg  = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const src = item.querySelector('img').src;
        lightboxImg.src = src;
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
    });
});

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLightbox();
});

function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
}
