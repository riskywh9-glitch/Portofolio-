// ======================================
// RISKI HARDI - PORTFOLIO JAVASCRIPT
// ======================================

const $ = selector => document.querySelector(selector);
const C = CONFIG;

// ======================================
// KONTAK
// ======================================

function setContact(id, href, text) {
    const element = $(id);
    if (!element) return;

    element.href = href;
    element.querySelector('span').textContent = text;
}

setContact('#c-email', 'mailto:' + C.email, C.email);

setContact(
    '#c-ig',
    'https://instagram.com/' + C.instagram,
    '@' + C.instagram
);

setContact(
    '#c-wa',
    'https://wa.me/' + C.whatsapp,
    '+' + C.whatsapp
);

setContact(
    '#c-gh',
    'https://github.com/' + C.github,
    'github.com/' + C.github
);

if (C.linkedin) {
    setContact(
        '#c-li',
        'https://linkedin.com/in/' + C.linkedin,
        'linkedin.com/in/' + C.linkedin
    );
} else {
    $('#c-li').style.display = 'none';
}

// ======================================
// FOTO PROFIL
// ======================================

const foto = $('#foto');

foto.addEventListener('error', () => {
    $('.photo').classList.add('noimg');
});

// ======================================
// MENU NAVIGASI
// ======================================

const burger = $('#burger');
const menu = $('#menu');

burger.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');

    burger.setAttribute(
        'aria-expanded',
        String(isOpen)
    );
});

menu.addEventListener('click', event => {
    if (event.target.tagName === 'A') {
        menu.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
    }
});

// ======================================
// ANIMASI TEKS PROFESI
// ======================================

const words = [
    'Web Developer',
    'Kreator Animasi AI',
    'Desainer Digital'
];

const typed = $('#typed');

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    const currentWord = words[wordIndex];

    typed.textContent = currentWord.substring(0, charIndex);

    if (!deleting && charIndex === currentWord.length) {
        deleting = true;
        setTimeout(typeEffect, 1500);
        return;
    }

    if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
    }

    charIndex += deleting ? -1 : 1;

    setTimeout(
        typeEffect,
        deleting ? 45 : 100
    );
}

if (
    window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches
) {
    typed.textContent = words[0];
} else {
    typeEffect();
}

// ======================================
// MENU AKTIF SAAT SCROLL
// ======================================

const navLinks = [
    ...document.querySelectorAll('#menu a')
];

const sections = navLinks.map(link =>
    $(link.getAttribute('href'))
);

function updateScroll() {
    const position = window.scrollY + 120;
    let current = 0;

    sections.forEach((section, index) => {
        if (section && section.offsetTop <= position) {
            current = index;
        }
    });

    navLinks.forEach((link, index) => {
        link.classList.toggle(
            'active',
            index === current
        );
    });

    $('#up').classList.toggle(
        'show',
        window.scrollY > 400
    );
}

window.addEventListener(
    'scroll',
    updateScroll,
    { passive: true }
);

updateScroll();

// ======================================
// TOMBOL KEMBALI KE ATAS
// ======================================

$('#up').addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ======================================
// ANIMASI SECTION
// ======================================

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('on');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    document.querySelectorAll('.reveal').forEach(element => {
        observer.observe(element);
    });
} else {
    document.querySelectorAll('.reveal').forEach(element => {
        element.classList.add('on');
    });
}

// ======================================
// DETAIL PROYEK
// ======================================

const projects = [
    {
        title: 'Website Portfolio',
        description:
            'Website pribadi RISKI HARDI yang menampilkan profil, keahlian, kontak, dan karya digital.'
    },
    {
        title: 'WAZAWAKA STUDIO',
        description:
            'Proyek studio kreatif untuk mengembangkan video dan animasi berbasis AI.'
    },
    {
        title: 'BOCAH NUSANTARA',
        description:
            'Proyek studio animasi dengan cerita dan karakter original bertema Nusantara.'
    },
    {
        title: 'Other Projects',
        description:
            'Kumpulan eksperimen teknologi, desain, website, dan karya digital lainnya.'
    }
];

const modal = $('#modal');

document.querySelectorAll('[data-p]').forEach(button => {
    button.addEventListener('click', () => {
        const project = projects[Number(button.dataset.p)];

        if (!project) return;

        $('#m-title').textContent = project.title;
        $('#m-text').textContent = project.description;

        modal.hidden = false;
        $('#close').focus();
    });
});

// ======================================
// TUTUP MODAL
// ======================================

function closeModal() {
    modal.hidden = true;
}

$('#close').addEventListener('click', closeModal);
$('#m-cta').addEventListener('click', closeModal);

modal.addEventListener('click', event => {
    if (event.target === modal) {
        closeModal();
    }
});

window.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
        closeModal();
    }
});

// ======================================
// FORM PESAN WHATSAPP
// ======================================

$('#form').addEventListener('submit', event => {
    event.preventDefault();

    const nama = $('#f-nama').value.trim();
    const pesan = $('#f-pesan').value.trim();

    if (!nama || !pesan) {
        alert('Nama dan pesan harus diisi.');
        return;
    }

    const message =
        'Halo Riski, saya ' + nama + '. ' + pesan;

    const url =
        'https://wa.me/' +
        C.whatsapp +
        '?text=' +
        encodeURIComponent(message);

    window.open(url, '_blank', 'noopener');
});

console.log('RISKI HARDI Portfolio berhasil dimuat.');
