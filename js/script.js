
/* ==========================================
   URBAN AFTER DARK
   JavaScript — João Pedro
========================================== */


/* ==========================================
   CABEÇALHO AO ROLAR A PÁGINA
========================================== */

const header = document.getElementById("header");

if (header) {
    window.addEventListener("scroll", function () {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });
}


/* ==========================================
   FECHAR MENU MOBILE APÓS CLIQUE
========================================== */

const menuLinks = document.querySelectorAll(".navbar-nav .nav-link");
const menuElement = document.getElementById("menu");

menuLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        if (window.innerWidth < 992 && menuElement && typeof bootstrap !== "undefined") {
            const menu = bootstrap.Collapse.getInstance(menuElement);

            if (menu) {
                menu.hide();
            }
        }
    });
});


/* ==========================================
   PLAYER DAS MÚSICAS FAVORITAS
========================================== */

const interestMusicAudio = new Audio();

let activeMusicButton = null;


// Atualizar botão quando a música começar
interestMusicAudio.addEventListener("play", function () {
    if (activeMusicButton) {
        activeMusicButton.innerHTML = '<i class="bi bi-pause-fill"></i>';
        activeMusicButton.classList.add("playing");
        activeMusicButton.setAttribute("aria-label", "Pausar música");
    }
});


// Atualizar botão quando a música for pausada
interestMusicAudio.addEventListener("pause", function () {
    if (activeMusicButton) {
        activeMusicButton.innerHTML = '<i class="bi bi-play-fill"></i>';
        activeMusicButton.classList.remove("playing");
        activeMusicButton.setAttribute("aria-label", "Reproduzir música");
    }
});


// Quando a música terminar
interestMusicAudio.addEventListener("ended", function () {
    if (activeMusicButton) {
        activeMusicButton.innerHTML = '<i class="bi bi-play-fill"></i>';
        activeMusicButton.classList.remove("playing");
        activeMusicButton.setAttribute("aria-label", "Reproduzir música");
    }

    activeMusicButton = null;
});


// Parar música atual
function stopInterestMusic() {
    interestMusicAudio.pause();
    interestMusicAudio.currentTime = 0;

    if (activeMusicButton) {
        activeMusicButton.innerHTML = '<i class="bi bi-play-fill"></i>';
        activeMusicButton.classList.remove("playing");
        activeMusicButton.setAttribute("aria-label", "Reproduzir música");
    }

    activeMusicButton = null;
}


/* ==========================================
   VISUALIZAÇÃO DOS PROJETOS EM TELA CHEIA
========================================== */

let activeProjectCarousel = null;
let activeProjectImageIndex = 0;
let previousBodyOverflow = "";

const projectLightbox = document.createElement("div");

projectLightbox.className = "project-lightbox";
projectLightbox.hidden = true;
projectLightbox.setAttribute("role", "dialog");
projectLightbox.setAttribute("aria-modal", "true");
projectLightbox.setAttribute("aria-label", "Visualização ampliada do projeto");

projectLightbox.innerHTML = `
    <button class="project-lightbox-close" type="button" aria-label="Fechar visualização">
        <i class="bi bi-x-lg"></i>
    </button>

    <button class="project-lightbox-arrow project-lightbox-prev" type="button" aria-label="Imagem anterior">
        <i class="bi bi-chevron-left"></i>
    </button>

    <img src="" alt="">

    <button class="project-lightbox-arrow project-lightbox-next" type="button" aria-label="Próxima imagem">
        <i class="bi bi-chevron-right"></i>
    </button>
`;

document.body.appendChild(projectLightbox);

const projectLightboxImage = projectLightbox.querySelector("img");
const projectLightboxClose = projectLightbox.querySelector(".project-lightbox-close");
const projectLightboxPrevious = projectLightbox.querySelector(".project-lightbox-prev");
const projectLightboxNext = projectLightbox.querySelector(".project-lightbox-next");


/* ==========================================
   ATUALIZAR IMAGEM AMPLIADA
========================================== */

function updateProjectLightbox() {
    if (!activeProjectCarousel) {
        return;
    }

    const slides = activeProjectCarousel.querySelectorAll(".project-slide");
    const slide = slides[activeProjectImageIndex];
    const image = slide ? slide.querySelector("img") : null;

    if (!image) {
        return;
    }

    projectLightboxImage.src = image.currentSrc || image.src;
    projectLightboxImage.alt = image.alt || "Imagem ampliada do projeto";
}


/* ==========================================
   ABRIR IMAGEM EM TELA CHEIA
========================================== */

function openProjectLightbox(carousel, imageIndex) {
    activeProjectCarousel = carousel;
    activeProjectImageIndex = imageIndex;

    previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    updateProjectLightbox();

    projectLightbox.hidden = false;
    projectLightboxClose.focus();
}


/* ==========================================
   FECHAR IMAGEM AMPLIADA
========================================== */

function closeProjectLightbox() {
    if (projectLightbox.hidden) {
        return;
    }

    projectLightbox.hidden = true;
    projectLightboxImage.src = "";

    document.body.style.overflow = previousBodyOverflow;

    activeProjectCarousel = null;
}


/* ==========================================
   NAVEGAR ENTRE IMAGENS AMPLIADAS
========================================== */

function changeProjectLightboxImage(direction) {
    if (!activeProjectCarousel) {
        return;
    }

    const slides = activeProjectCarousel.querySelectorAll(".project-slide");

    if (!slides.length) {
        return;
    }

    activeProjectImageIndex += direction;

    if (activeProjectImageIndex < 0) {
        activeProjectImageIndex = slides.length - 1;
    }

    if (activeProjectImageIndex >= slides.length) {
        activeProjectImageIndex = 0;
    }

    updateProjectLightbox();
}


/* ==========================================
   EVENTOS DA TELA CHEIA
========================================== */

projectLightboxClose.addEventListener("click", closeProjectLightbox);

projectLightboxPrevious.addEventListener("click", function () {
    changeProjectLightboxImage(-1);
});

projectLightboxNext.addEventListener("click", function () {
    changeProjectLightboxImage(1);
});

projectLightbox.addEventListener("click", function (event) {
    if (event.target === projectLightbox) {
        closeProjectLightbox();
    }
});

document.addEventListener("keydown", function (event) {
    if (projectLightbox.hidden) {
        return;
    }

    if (event.key === "Escape") {
        closeProjectLightbox();
    } else if (event.key === "ArrowLeft") {
        changeProjectLightboxImage(-1);
    } else if (event.key === "ArrowRight") {
        changeProjectLightboxImage(1);
    }
});


/* ==========================================
   CARROSSEL DOS PROJETOS
========================================== */

const projectCarousels = document.querySelectorAll("[data-project-carousel]");

projectCarousels.forEach(function (carousel) {
    const slides = carousel.querySelectorAll(".project-slide");
    const previousButton = carousel.querySelector(".project-prev");
    const nextButton = carousel.querySelector(".project-next");
    const counter = carousel.querySelector(".project-counter");

    if (!slides.length || !previousButton || !nextButton || !counter) {
        return;
    }

    let currentSlide = 0;

    function updateCarousel() {
        slides.forEach(function (slide, index) {
            slide.hidden = index !== currentSlide;
        });

        carousel.dataset.currentSlide = currentSlide;

        const currentNumber = String(currentSlide + 1).padStart(2, "0");
        const totalNumber = String(slides.length).padStart(2, "0");

        counter.textContent = currentNumber + " / " + totalNumber;
    }

    previousButton.addEventListener("click", function () {
        currentSlide--;

        if (currentSlide < 0) {
            currentSlide = slides.length - 1;
        }

        updateCarousel();
    });

    nextButton.addEventListener("click", function () {
        currentSlide++;

        if (currentSlide >= slides.length) {
            currentSlide = 0;
        }

        updateCarousel();
    });

    slides.forEach(function (slide, index) {
        const image = slide.querySelector("img");

        if (!image) {
            return;
        }

        image.style.cursor = "zoom-in";
        image.setAttribute("tabindex", "0");
        image.setAttribute("role", "button");

        image.setAttribute(
            "aria-label",
            "Ampliar imagem: " + (image.alt || "imagem do projeto")
        );

        image.addEventListener("click", function () {
            openProjectLightbox(carousel, index);
        });

        image.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openProjectLightbox(carousel, index);
            }
        });
    });

    updateCarousel();
});


/* ==========================================
   INTERATIVIDADE DOS CARDS DE INTERESSES
========================================== */

const interestCards = document.querySelectorAll(".interest-card");
const interestContent = document.querySelector("#interestContent");

if (interestCards.length && interestContent) {

    interestContent.hidden = true;

    interestCards.forEach(function (card) {
        card.addEventListener("click", function () {

            interestCards.forEach(function (item) {
                item.classList.remove("active");
                item.setAttribute("aria-pressed", "false");
            });

            card.classList.add("active");
            card.setAttribute("aria-pressed", "true");

            const interest = card.dataset.interest;

            if (interest !== "music") {
                stopInterestMusic();
            }


            /* ==========================================
               MÚSICA
            ========================================== */

            if (interest === "music") {

                interestContent.innerHTML = `

                    <div class="interest-content-heading">
                        <span>01.5.1 / PLAYLIST PESSOAL</span>
                        <h4>Artistas favoritos.</h4>
                    </div>

                    <div class="music-artists-grid">

                        <article class="music-artist-card">

                            <div class="music-artist-image">
                                <img src="imagens/djavan.jpg" alt="Djavan">

                                <button
                                    class="music-card-play"
                                    type="button"
                                    data-track="musica/oceano.mpeg"
                                    aria-label="Reproduzir Oceano"
                                >
                                    <i class="bi bi-play-fill"></i>
                                </button>
                            </div>

                            <div class="music-artist-info">
                                <h5>Djavan</h5>
                                <span class="music-track">
                                    <i class="bi bi-music-note"></i>
                                    Oceano
                                </span>
                            </div>

                        </article>


                        <article class="music-artist-card">

                            <div class="music-artist-image">
                                <img src="imagens/jorge-vercillo.jpg" alt="Jorge Vercillo">

                                <button
                                    class="music-card-play"
                                    type="button"
                                    data-track="musica/que-nem-mare.mpeg"
                                    aria-label="Reproduzir Que Nem Maré"
                                >
                                    <i class="bi bi-play-fill"></i>
                                </button>
                            </div>

                            <div class="music-artist-info">
                                <h5>Jorge Vercillo</h5>
                                <span class="music-track">
                                    <i class="bi bi-music-note"></i>
                                    Que Nem Maré
                                </span>
                            </div>

                        </article>


                        <article class="music-artist-card">

                            <div class="music-artist-image">
                                <img src="imagens/frank-ocean.jpg" alt="Frank Ocean">

                                <button
                                    class="music-card-play"
                                    type="button"
                                    data-track="musica/pink-matter.mpeg"
                                    aria-label="Reproduzir Pink Matter"
                                >
                                    <i class="bi bi-play-fill"></i>
                                </button>
                            </div>

                            <div class="music-artist-info">
                                <h5>Frank Ocean</h5>
                                <span class="music-track">
                                    <i class="bi bi-music-note"></i>
                                    Pink Matter
                                </span>
                            </div>

                        </article>


                        <article class="music-artist-card">

                            <div class="music-artist-image">
                                <img src="imagens/tupac.jpg" alt="Tupac Shakur">

                                <button
                                    class="music-card-play"
                                    type="button"
                                    data-track="musica/better-dayz.mpeg"
                                    aria-label="Reproduzir Better Dayz"
                                >
                                    <i class="bi bi-play-fill"></i>
                                </button>
                            </div>

                            <div class="music-artist-info">
                                <h5>Tupac Shakur</h5>
                                <span class="music-track">
                                    <i class="bi bi-music-note"></i>
                                    Better Dayz
                                </span>
                            </div>

                        </article>

                    </div>
                `;


                // Ativar botões dos players
                const musicButtons = interestContent.querySelectorAll(".music-card-play");

                musicButtons.forEach(function (button) {
                    button.addEventListener("click", function () {

                        const track = button.dataset.track;

                        if (activeMusicButton === button) {

                            if (interestMusicAudio.paused) {
                                interestMusicAudio.play().catch(function (error) {
                                    console.error("Erro ao reproduzir música:", error);
                                });
                            } else {
                                interestMusicAudio.pause();
                            }

                            return;
                        }

                        stopInterestMusic();

                        interestMusicAudio.src = track;
                        activeMusicButton = button;

                        interestMusicAudio.play().catch(function (error) {
                            console.error("Não foi possível reproduzir a música:", error);

                            button.innerHTML = '<i class="bi bi-play-fill"></i>';
                            button.classList.remove("playing");

                            activeMusicButton = null;
                        });
                    });
                });
            }


            /* ==========================================
               VIDEO GAME
            ========================================== */

            else if (interest === "games") {

                interestContent.innerHTML = `
                    <div class="interest-content-heading">
                        <span>01.5.2 / UNIVERSO GAMER</span>
                        <h4>Jogos favoritos.</h4>
                    </div>

                    <div class="music-artists-grid">

                        <article class="music-artist-card">
                            <img src="imagens/gta-6.jpg" alt="Grand Theft Auto VI">
                            <div class="music-artist-info">
                                <h5>Grand Theft Auto</h5>
                            </div>
                        </article>

                        <article class="music-artist-card">
                            <img src="imagens/free-fire.jpg" alt="Free Fire">
                            <div class="music-artist-info">
                                <h5>Free Fire</h5>
                            </div>
                        </article>

                        <article class="music-artist-card">
                            <img src="imagens/efootball.jpg" alt="eFootball">
                            <div class="music-artist-info">
                                <h5>eFootball</h5>
                            </div>
                        </article>

                        <article class="music-artist-card">
                            <img src="imagens/need-for-speed.jpg" alt="Need for Speed">
                            <div class="music-artist-info">
                                <h5>Need for Speed</h5>
                            </div>
                        </article>

                    </div>
                `;
            }


            /* ==========================================
               ESPORTES
            ========================================== */

            else if (interest === "sports") {

                interestContent.innerHTML = `
                    <div class="interest-content-heading">
                        <span>01.5.3 / ESPORTES</span>
                        <h4>Times do coração.</h4>
                    </div>

                    <div class="sports-teams-grid">

                        <article class="sports-team-card">
                            <div class="sports-team-image">
                                <img src="imagens/chicago-bulls.png" alt="Chicago Bulls">
                            </div>

                            <div class="sports-team-info">
                                <span>BASQUETE</span>
                                <h5>Chicago Bulls</h5>
                            </div>
                        </article>

                        <article class="sports-team-card">
                            <div class="sports-team-image">
                                <img src="imagens/corinthians.png" alt="Corinthians">
                            </div>

                            <div class="sports-team-info">
                                <span>FUTEBOL</span>
                                <h5>Corinthians</h5>
                            </div>
                        </article>

                    </div>
                `;
            }


            /* ==========================================
               PROGRAMAÇÃO
            ========================================== */

            else if (interest === "programming") {

                interestContent.innerHTML = `
                    <div class="interest-content-heading">
                        <span>01.5.4 / PROGRAMAÇÃO</span>
                        <h4>Tecnologias que conhece.</h4>
                    </div>

                    <div class="music-artists-grid">

                        <article class="music-artist-card">
                            <img src="imagens/python.jpg" alt="Python">
                            <div class="music-artist-info">
                                <h5>Python</h5>
                            </div>
                        </article>

                        <article class="music-artist-card">
                            <img src="imagens/sql.jpg" alt="SQL">
                            <div class="music-artist-info">
                                <h5>SQL</h5>
                            </div>
                        </article>

                        <article class="music-artist-card">
                            <img src="imagens/html.jpg" alt="HTML">
                            <div class="music-artist-info">
                                <h5>HTML</h5>
                            </div>
                        </article>

                        <article class="music-artist-card">
                            <img src="imagens/linguagem-c.jpg" alt="Linguagem C">
                            <div class="music-artist-info">
                                <h5>Linguagem C</h5>
                            </div>
                        </article>

                    </div>
                `;
            }


            /* ==========================================
               ANIMES
            ========================================== */

            else if (interest === "anime") {

                interestContent.innerHTML = `
                    <div class="interest-content-heading">
                        <span>01.5.5 / UNIVERSO OTAKU</span>
                        <h4>Animes favoritos.</h4>
                    </div>

                    <div class="music-artists-grid">

                        <article class="music-artist-card">
                            <img src="imagens/naruto.jpg" alt="Naruto">
                            <div class="music-artist-info">
                                <h5>Naruto</h5>
                            </div>
                        </article>

                        <article class="music-artist-card">
                            <img src="imagens/one-piece.jpg" alt="One Piece">
                            <div class="music-artist-info">
                                <h5>One Piece</h5>
                            </div>
                        </article>

                        <article class="music-artist-card">
                            <img src="imagens/hunter-x-hunter.jpg" alt="Hunter x Hunter">
                            <div class="music-artist-info">
                                <h5>Hunter x Hunter</h5>
                            </div>
                        </article>

                        <article class="music-artist-card">
                            <img src="imagens/attack-on-titan.jpg" alt="Attack on Titan">
                            <div class="music-artist-info">
                                <h5>Attack on Titan</h5>
                            </div>
                        </article>

                    </div>
                `;
            }


            /* ==========================================
               FÉ E ESPIRITUALIDADE
            ========================================== */

            else if (interest === "faith") {

                interestContent.innerHTML = `
                    <div class="interest-content-heading">
                        <span>01.5.6 / ESPIRITUALIDADE</span>
                        <h4>Minha caminhada com Cristo.</h4>
                    </div>

                    <div class="faith-content">

                        <div class="faith-image">
                            <img src="imagens/biblia.jpeg" alt="Bíblia aberta">
                        </div>

                        <div class="faith-text">

                            <p>
                                No início de 2026, tomei uma das decisões
                                mais importantes da minha vida: voltar para
                                Cristo e aceitá-lo novamente como meu Senhor
                                e Salvador.
                            </p>

                            <p>
                                Desde então, tenho vivido um processo de
                                transformação, aprendizado e amadurecimento.
                                Ainda tenho muito a aprender, mas hoje sei
                                que não quero apenas conhecer a Deus, quero
                                caminhar com Ele e permanecer em Sua presença.
                            </p>

                            <p>
                                Foi um recomeço, mas, acima de tudo,
                                uma reconciliação.
                            </p>

                        </div>
                    </div>
                `;
            }

            interestContent.hidden = false;
        });
    });
}


/* ==========================================
   PLAYER DE MÚSICA — HOMENAGEM À BIA
========================================== */

const biaAudio = document.getElementById("bia-audio");
const biaPlay = document.getElementById("bia-play");
const biaProgress = document.getElementById("bia-progress");
const biaCurrentTime = document.getElementById("bia-current-time");
const biaDuration = document.getElementById("bia-duration");

const biaFavorite = document.getElementById("bia-favorite");
const biaShuffle = document.getElementById("bia-shuffle");
const biaRestart = document.getElementById("bia-restart");
const biaForward = document.getElementById("bia-forward");
const biaRepeat = document.getElementById("bia-repeat");


if (biaAudio && biaPlay && biaProgress && biaCurrentTime && biaDuration) {

    function formatBiaTime(seconds) {
        if (!Number.isFinite(seconds)) {
            return "0:00";
        }

        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.floor(seconds % 60);

        return minutes + ":" + String(remainingSeconds).padStart(2, "0");
    }


    function updateBiaPlayButton() {
        if (biaAudio.paused) {
            biaPlay.innerHTML = "▶";
            biaPlay.setAttribute("aria-label", "Reproduzir música");
        } else {
            biaPlay.innerHTML = "Ⅱ";
            biaPlay.setAttribute("aria-label", "Pausar música");
        }
    }


    biaPlay.addEventListener("click", function () {
        if (biaAudio.paused) {
            biaAudio.play().catch(function (error) {
                console.error("Não foi possível reproduzir a música da Bia:", error);
            });
        } else {
            biaAudio.pause();
        }
    });


    biaAudio.addEventListener("play", updateBiaPlayButton);
    biaAudio.addEventListener("pause", updateBiaPlayButton);
    biaAudio.addEventListener("ended", updateBiaPlayButton);


    biaAudio.addEventListener("loadedmetadata", function () {
        biaDuration.textContent = formatBiaTime(biaAudio.duration);
        biaProgress.max = 100;
        biaProgress.value = 0;
    });


    biaAudio.addEventListener("timeupdate", function () {
        if (!Number.isFinite(biaAudio.duration)) {
            return;
        }

        const percentage = (biaAudio.currentTime / biaAudio.duration) * 100;

        biaProgress.value = percentage;
        biaCurrentTime.textContent = formatBiaTime(biaAudio.currentTime);
    });


    biaProgress.addEventListener("input", function () {
        if (!Number.isFinite(biaAudio.duration)) {
            return;
        }

        biaAudio.currentTime = (Number(biaProgress.value) / 100) * biaAudio.duration;
    });


    if (biaRestart) {
        biaRestart.addEventListener("click", function () {
            biaAudio.currentTime = 0;
        });
    }


    if (biaForward) {
        biaForward.addEventListener("click", function () {
            biaAudio.currentTime = Math.min(
                biaAudio.currentTime + 10,
                biaAudio.duration || biaAudio.currentTime + 10
            );
        });
    }


    if (biaRepeat) {
        biaRepeat.addEventListener("click", function () {
            biaAudio.loop = !biaAudio.loop;

            biaRepeat.classList.toggle("active", biaAudio.loop);
            biaRepeat.setAttribute("aria-pressed", String(biaAudio.loop));
        });
    }


    if (biaFavorite) {
        biaFavorite.addEventListener("click", function () {
            const favorite = biaFavorite.classList.toggle("active");

            biaFavorite.innerHTML = favorite ? "♥" : "♡";

            biaFavorite.setAttribute("aria-pressed", String(favorite));

            biaFavorite.setAttribute(
                "aria-label",
                favorite ? "Remover dos favoritos" : "Favoritar música"
            );
        });
    }


    if (biaShuffle) {
        biaShuffle.addEventListener("click", function () {
            const active = biaShuffle.classList.toggle("active");

            biaShuffle.setAttribute("aria-pressed", String(active));
        });
    }


    biaAudio.addEventListener("error", function () {
        console.error(
            "Erro ao carregar a música. Confira o caminho do arquivo de áudio da Bia."
        );
    });
}
