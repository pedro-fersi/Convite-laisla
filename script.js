
const startScreen = document.getElementById("startScreen");
const videoScreen = document.getElementById("videoScreen");
const finalScreen = document.getElementById("finalScreen");

const openButton = document.getElementById("openButton");
const openingVideo = document.getElementById("openingVideo");

const pageLinks = document.querySelectorAll(
    'a[href="./presentes.html"], a[href="./trajes.html"]'
);

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

let opening = false;

// Mostra a cena final
function showFinalScreen() {
    finalScreen.classList.add("active");
    videoScreen.classList.remove("active");
    startScreen.classList.remove("active");

    openButton.disabled = true;
    openingVideo.pause();

    // Mantém o convite aberto quando voltar da lista
    if (window.location.hash !== "#convite-aberto") {
        history.replaceState(
            history.state,
            "",
            "#convite-aberto"
        );
    }
}

// Se o visitante voltar da página de presentes,
// mostra o convite já aberto.
if (window.location.hash === "#convite-aberto") {
    showFinalScreen();
}

// Clique no selo
openButton.addEventListener("click", async () => {
    if (opening) return;

    opening = true;
    openButton.disabled = true;

    try {
        openingVideo.currentTime = 0;

        // Inicia a reprodução a partir do clique do visitante
        await openingVideo.play();

    } catch (error) {
        console.error("Erro ao iniciar vídeo:", error);
        showFinalScreen();
    }
});

// Só troca a imagem quando o vídeo começa a reproduzir
openingVideo.addEventListener("playing", () => {
    if (!opening) return;

    videoScreen.classList.add("active");
    startScreen.classList.remove("active");
});

// Quando o vídeo termina, revela a imagem final
openingVideo.addEventListener("ended", () => {
    showFinalScreen();
});

// Se houver erro na reprodução
openingVideo.addEventListener("error", () => {
    if (opening) showFinalScreen();
});

// Transição suave para a lista de presentes

// Transição suave para páginas internas
pageLinks.forEach((link) => {

    link.addEventListener("click", (event) => {

        if (
            reducedMotion.matches ||
            event.ctrlKey ||
            event.metaKey ||
            event.shiftKey ||
            event.altKey ||
            event.button !== 0
        ) {
            return;
        }

        event.preventDefault();

        document.body.classList.add("is-leaving");

        setTimeout(() => {
            window.location.assign(link.href);
        }, 250);

    });

});


// Corrige a aparência ao retornar pelo navegador
window.addEventListener("pageshow", () => {
    document.body.classList.remove("is-leaving");

    if (window.location.hash === "#convite-aberto") {
        showFinalScreen();
    }
});
