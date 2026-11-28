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
// CONTAGEM REGRESSIVA PARA O CAMPORI 2027
function atualizarContagem() {
    const destino = new Date("2027-01-05T00:00:00-03:00").getTime();
    const agora = Date.now();
    const diferenca = destino - agora;

    const dias = document.getElementById("dias");
    const horas = document.getElementById("horas");
    const minutos = document.getElementById("minutos");
    const segundos = document.getElementById("segundos");

    // Só executa se os elementos existirem na página
    if (!dias || !horas || !minutos || !segundos) return;

    if (diferenca <= 0) {
        document.querySelector(".contador").innerHTML =
            "<h2>O Campori chegou!</h2>";
        return;
    }

    dias.textContent = Math.floor(diferenca / 86400000);
    horas.textContent = Math.floor((diferenca % 86400000) / 3600000);
    minutos.textContent = Math.floor((diferenca % 3600000) / 60000);
    segundos.textContent = Math.floor((diferenca % 60000) / 1000);
}

atualizarContagem();
setInterval(atualizarContagem, 1000);
// JANELA DE ACESSO AOS PDFs DAS CLASSES

document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("materialModal");

    if (!modal) return;

    const cards = document.querySelectorAll("#classes .material-card[data-pdf]");
    const title = document.getElementById("modalTitle");
    const readButton = document.getElementById("readMaterial");
    const downloadButton = document.getElementById("downloadMaterial");

    function abrirModal(card) {
        const pdf = card.dataset.pdf;

        title.textContent = card.dataset.title;
        readButton.href = pdf;
        downloadButton.href = pdf;

        modal.classList.add("is-open");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");
    }

    function fecharModal() {
        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("modal-open");
    }

    cards.forEach(card => {
        card.addEventListener("click", () => abrirModal(card));
    });

    modal.querySelectorAll("[data-close-modal]").forEach(element => {
        element.addEventListener("click", fecharModal);
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") fecharModal();
    });
});
// TRANSIÇÃO ENTRE PÁGINAS

document.addEventListener("DOMContentLoaded", () => {
    const links = document.querySelectorAll(
        'a[href$=".html"]:not([target="_blank"])'
    );

    links.forEach(link => {
        link.addEventListener("click", event => {
            const destino = link.href;

            if (
                event.ctrlKey ||
                event.metaKey ||
                event.shiftKey ||
                event.altKey ||
                link.target === "_blank"
            ) return;

            event.preventDefault();

            document.body.classList.add("saindo");

            setTimeout(() => {
                window.location.href = destino;
            }, 250);
        });
    });
});