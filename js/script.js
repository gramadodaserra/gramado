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

// ACESSO AOS MATERIAIS DIRETAMENTE NAS CAPAS

document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(
        "#classes .material-card, #livros .material-card, #manuais .material-card"
    );

    const pdfs = {
        "materiais/livros/alemdamagia.jpg/capa.jpg":
            "materiais/livros/alemdamagia.pdf/alemdamagia.pdf",

        "materiais/livros/cienciadobomviver.jpg/capa.jpg":
            "materiais/livros/cienciadobomviver.pdf/cienciadobomviver.pdf",

        "materiais/livros/expedicao.jpg/capa.jpg":
            "materiais/livros/expedicao.pdf/expedicao.pdf",

        "materiais/livros/fimdocomeco.jpg/capa.jpg":
            "materiais/livros/fimdocomeco.pdf/fimdocomeco.pdf",

        "materiais/livros/libertador.jpg/capa.jpg":
            "materiais/livros/libertador.pdf/libertador.pdf",

        "materiais/livros/livroamargo.jpg/capa.jpg":
            "materiais/livros/livroamargo.pdf/livroamargo.pdf",

        "materiais/livros/nistocremos.jpg/capa.jpg":
            "materiais/livros/nistocremos.pdf/nistocremos.pdf",

        "materiais/livros/servodedeus.jpg/capa.jpg":
            "materiais/livros/servodedeus.pdf/servodedeus.pdf",

        "materiais/livros/simpleslanche.jpg/capa.jpg":
            "materiais/livros/simpleslanche.pdf/simpleslanche.pdf",

        "materiais/livros/vasodebarro.jpg/capa.jpg":
            "materiais/livros/vasodebarro.pdf/vasodebarro.pdf",

        "materiais/manuais/manualadministrativo.jpg/capa.jpg":
            "materiais/manuais/manualadministrativo.pdf/manualadministrativo.pdf"
    };

    cards.forEach(card => {
        const imagem = card.querySelector(".material-cover");
        if (!imagem) return;

        const caminhoImagem = imagem.getAttribute("src");
        let pdf = card.dataset.pdf || pdfs[caminhoImagem];

        if (card.dataset.title === "Guia") {
            pdf = "materiais/classes/guia.pdf/guia,pdf.pdf";
        }

        if (!pdf) return;

        // Cria uma área exclusiva para a capa
        const moldura = document.createElement("div");
        moldura.className = "material-cover-wrap";

        imagem.parentNode.insertBefore(moldura, imagem);
        moldura.appendChild(imagem);

        // Cria os botões
        const painel = document.createElement("div");
        painel.className = "material-actions-overlay";

        const ler = document.createElement("a");
        ler.href = pdf;
        ler.target = "_blank";
        ler.rel = "noopener noreferrer";
        ler.textContent = "↗ Ler online";

        const baixar = document.createElement("a");
        baixar.href = pdf;
        baixar.download = "";
        baixar.textContent = "↓ Baixar em PDF";

        [ler, baixar].forEach(botao => {
            botao.addEventListener("click", event => {
                event.stopPropagation();
            });
        });

        painel.append(ler, baixar);
        moldura.appendChild(painel);

        card.classList.add("has-pdf");

        // No celular, abre ao tocar
        card.addEventListener("click", event => {
            if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
                return;
            }

            if (event.target.closest(".material-actions-overlay")) return;

            const estavaAberto = card.classList.contains("is-open");

            document.querySelectorAll(".material-card.is-open")
                .forEach(item => item.classList.remove("is-open"));

            if (!estavaAberto) {
                card.classList.add("is-open");
            }
        });
    });

    // Fecha ao tocar fora das capas no celular
    document.addEventListener("click", event => {
        if (event.target.closest(".material-card")) return;

        document.querySelectorAll(".material-card.is-open")
            .forEach(card => card.classList.remove("is-open"));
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
                    // O botão dos ideais abre diretamente, sem transição
if (link.closest("#inicio .actions")) {
    window.location.href = destino;
    return;
}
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