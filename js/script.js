// Interações do site Clube Gramado da Serra
const yearElement = document.getElementById('year');

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)} }), {threshold:.12});
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
// MENU RESPONSIVO
const menuToggle = document.querySelector('.menu-toggle');
const menuNav = document.querySelector('header nav');

if (menuToggle && menuNav) {
    menuToggle.addEventListener('click', () => {
        const aberto = menuNav.classList.toggle('open');

        menuToggle.setAttribute('aria-expanded', aberto);
        menuToggle.textContent = aberto ? '✕' : '☰';
    });

    menuNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            menuNav.classList.remove('open');
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.textContent = '☰';
        });
    });
}