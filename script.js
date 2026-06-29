const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

if (menuIcon && navbar) {
    menuIcon.onclick = (event) => {
        event.stopPropagation();
        navbar.classList.toggle('active');
    };

    document.onclick = (event) => {
        if (!navbar.contains(event.target) && !menuIcon.contains(event.target)) {
            navbar.classList.remove('active');
        }
    };
}

const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.navbar a');

function setActiveLink(id) {
    navLinks.forEach(link => {
        link.classList.remove('active');
    });

    const activeLink = document.querySelector('.navbar a[href="#' + id + '"]');

    if (activeLink) {
        activeLink.classList.add('active');
    }
}

function updateActiveNavbar() {
    let currentSection = 'home';
    let scrollPosition = window.scrollY + 120;
    let bottomPosition = window.innerHeight + window.scrollY;
    let pageHeight = document.documentElement.scrollHeight;

    sections.forEach(sec => {
        if (scrollPosition >= sec.offsetTop) {
            currentSection = sec.getAttribute('id');
        }
    });

    if (bottomPosition >= pageHeight - 5) {
        currentSection = sections[sections.length - 1].getAttribute('id');
    }

    setActiveLink(currentSection);

    if (navbar) {
        navbar.classList.remove('active');
    }
}

window.addEventListener('scroll', updateActiveNavbar);
window.addEventListener('load', updateActiveNavbar);
