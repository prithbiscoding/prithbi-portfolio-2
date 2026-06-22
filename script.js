// DOM Element Selectors
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

// Toggle Mobile Menu Overlay Panel
menuIcon.onclick = () => {
    // Toggles the burger lines into an 'X' close state icon
    menuIcon.classList.toggle('bx-x');
    // Opens or collapses the navbar sliding drawer
    navbar.classList.toggle('active');
};

// Automatic menu shutdown when clicking an individual internal section link
document.querySelectorAll('.navbar a').forEach(link => {
    link.addEventListener('click', () => {
        menuIcon.classList.remove('bx-x');
        navbar.classList.remove('active');
    });
});