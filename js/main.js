
/* =========================================================
   A LITTLE BIRTHDAY MAGIC — COMPLETE INTERACTIONS
   ========================================================= */

(() => {
  "use strict";

  /* =======================================================
     1. PERSONALIZATION
  ======================================================= */

  const FRIEND_NAME = "Theresa";
  const FRIEND_NICKNAME = "";
  const SONG_TITLE = "Your favorite song";

  const $ = (selector, root = document) =>
    root.querySelector(selector);

  const $$ = (selector, root = document) =>
    [...root.querySelectorAll(selector)];

  const setText = (selector, value) => {
    const element = $(selector);
    if (element) element.textContent = value;
  };

  const addListener = (element, event, callback, options) => {
    if (element) {
      element.addEventListener(event, callback, options);
    }
  };

  setText("#heroName", FRIEND_NAME);
  setText("#finalName", FRIEND_NAME);
  setText("#letterName", FRIEND_NICKNAME || "bestie");
  setText("#musicTrackName", SONG_TITLE);

  document.title = `Happy Birthday, ${FRIEND_NAME}! ♡`;


  /* =======================================================
     2. REDUCED MOTION PREFERENCE
  ======================================================= */

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;


  /* =======================================================
     3. SCROLL REVEAL ANIMATIONS
  ======================================================= */

  const revealItems = $$(".reveal");

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.classList.add("is-visible");

            observer.unobserve(entry.target);
          }

        });

      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    revealItems.forEach(item => {
      revealObserver.observe(item);
    });

  } else {

    revealItems.forEach(item => {
      item.classList.add("is-visible");
    });

  }


  /* =======================================================
     4. FALLING PETALS
  ======================================================= */

  const petalLayer = $("#petal-layer");

  if (!reducedMotion && petalLayer) {

    const petalSymbols = ["✿", "❀", "♡", "·"];

    for (let i = 0; i < 12; i++) {

      const petal = document.createElement("span");

      petal.className = "petal";

      petal.textContent =
        petalSymbols[i % petalSymbols.length];

      petal.style.left = `${Math.random() * 100}%`;

      petal.style.fontSize =
        `${10 + Math.random() * 12}px`;

      petal.style.setProperty(
        "--drift",
        `${Math.round(Math.random() * 150 - 75)}px`
      );

      petal.style.animationDuration =
        `${12 + Math.random() * 14}s`;

      petal.style.animationDelay =
        `${Math.random() * 15}s`;

      petalLayer.appendChild(petal);

    }

  }


  /* =======================================================
     5. CONFETTI EFFECT
  ======================================================= */

  function playConfetti(container, count = 35) {

    if (!container || reducedMotion) return;

    container.replaceChildren();

    const colors = [
      "#d77d9b",
      "#f0c5d6",
      "#e9e2f7",
      "#e6c782",
      "#fff8f9",
      "#b8567a"
    ];

    for (let i = 0; i < count; i++) {

      const piece = document.createElement("span");

      piece.className = "confetti-piece";

      piece.style.setProperty(
        "--confetti-color",
        colors[i % colors.length]
      );

      piece.style.setProperty(
        "--x",
        `${Math.round(Math.random() * 360 - 180)}px`
      );

      piece.style.setProperty(
        "--y",
        `${Math.round(Math.random() * -260 - 30)}px`
      );

      piece.style.setProperty(
        "--r",
        `${Math.round(Math.random() * 800 - 400)}deg`
      );

      piece.style.animationDelay =
        `${Math.random() * 0.18}s`;

      container.appendChild(piece);

    }

    window.setTimeout(() => {
      container.replaceChildren();
    }, 1800);

  }


  /* =======================================================
     6. GIFT / SURPRISE REVEAL
  ======================================================= */

  const giftButton = $("#giftReveal");
  const surpriseMessage = $("#surpriseMessage");
  const giftInstruction = $("#giftInstruction");

  addListener(giftButton, "click", () => {

    if (!surpriseMessage) return;

    const opened = giftButton.classList.toggle("opened");

    giftButton.setAttribute(
      "aria-expanded",
      String(opened)
    );

    surpriseMessage.hidden = !opened;

    if (giftInstruction) {

      giftInstruction.textContent = opened
        ? "Surprise! I hope this made you smile. ♡"
        : "Tap the gift. Go on, you know you want to.";

    }

    if (opened) {

      surpriseMessage.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "center"
      });

      playConfetti($("#cakeConfetti"), 24);

    }

  });


  /* =======================================================
     7. BIRTHDAY CAKE AND CANDLES
  ======================================================= */

  const cakeScene = $(".cake-scene");
  const blowButton = $("#blowCandles");
  const cakeFeedback = $("#cakeFeedback");

  let candlesBlown = false;

  addListener(blowButton, "click", () => {

    if (!cakeScene) return;

    candlesBlown = !candlesBlown;

    cakeScene.classList.toggle(
      "cake-blown",
      candlesBlown
    );

    blowButton.innerHTML = candlesBlown
      ? '<i class="bi bi-arrow-counterclockwise"></i> Light the candles again'
      : '<i class="bi bi-wind"></i> Blow out the candles';

    if (cakeFeedback) {

      cakeFeedback.textContent = candlesBlown
        ? "Wish made! ✨ I hope it comes true in the loveliest way."
        : "The candles are back. You get another wish. 🤫";

    }

    if (candlesBlown) {

      playConfetti($("#cakeConfetti"), 58);

    }

  });


  /* =======================================================
     8. PHOTO LIGHTBOX
  ======================================================= */

  const cards = $$(".memory-card");

  const lightbox = $("#lightbox");
  const lightboxImage = $("#lightboxImage");
  const lightboxCaption = $("#lightboxCaption");

  let activePhoto = 0;
  let previousFocus = null;

  function showPhoto(index) {

    if (!cards.length || !lightboxImage) return;

    activePhoto =
      (index + cards.length) % cards.length;

    const card = cards[activePhoto];

    const image = $("img", card);

    if (!image) return;

    lightboxImage.src =
      card.dataset.full || image.src;

    lightboxImage.alt =
      image.alt || "Birthday memory";

    if (lightboxCaption) {

      lightboxCaption.textContent =
        card.dataset.caption ||
        $(".polaroid-caption", card)?.textContent ||
        "";

    }

  }


  function openLightbox(index) {

    if (!lightbox) return;

    previousFocus = document.activeElement;

    showPhoto(index);

    lightbox.classList.add("open");

    lightbox.setAttribute("aria-hidden", "false");

    document.body.classList.add("lightbox-open");

    $("#lightboxClose")?.focus();

  }


  function closeLightbox() {

    if (!lightbox) return;

    lightbox.classList.remove("open");

    lightbox.setAttribute("aria-hidden", "true");

    document.body.classList.remove("lightbox-open");

    if (
      previousFocus &&
      typeof previousFocus.focus === "function"
    ) {

      previousFocus.focus();

    }

  }


  cards.forEach((card, index) => {

    addListener(card, "click", () => {
      openLightbox(index);
    });

  });


  addListener($("#lightboxClose"), "click", closeLightbox);

  addListener($("#lightboxPrev"), "click", () => {
    showPhoto(activePhoto - 1);
  });

  addListener($("#lightboxNext"), "click", () => {
    showPhoto(activePhoto + 1);
  });


  addListener(lightbox, "click", event => {

    if (event.target === lightbox) {
      closeLightbox();
    }

  });


  document.addEventListener("keydown", event => {

    if (!lightbox?.classList.contains("open")) return;

    if (event.key === "Escape") {
      closeLightbox();
    }

    if (event.key === "ArrowLeft") {
      showPhoto(activePhoto - 1);
    }

    if (event.key === "ArrowRight") {
      showPhoto(activePhoto + 1);
    }

  });


  /* =======================================================
     9. MUSIC PLAYER — AUTOMATIC AUTOPLAY
  ======================================================= */

  const audio = $("#birthdayAudio");
  const musicPlayer = $("#musicPlayer");
  const musicToggle = $("#musicToggle");
  const musicToggleNav = $("#musicToggleNav");
  const toast = $("#toastMessage");

  let toastTimer = null;
  let autoplayStarted = false;
  let autoplayAttempted = false;
  let manuallyPaused = false;


  /* Toast message */

  function showToast(message) {

    if (!toast) return;

    toast.textContent = message;

    toast.classList.add("show");

    window.clearTimeout(toastTimer);

    toastTimer = window.setTimeout(() => {

      toast.classList.remove("show");

    }, 3200);

  }


  /* Update both music controls */

  function updateMusicUI(playing) {

    if (musicPlayer) {

      musicPlayer.classList.toggle(
        "playing",
        playing
      );

    }

    if (musicToggle) {

      musicToggle.innerHTML = playing
        ? '<i class="bi bi-pause-fill"></i>'
        : '<i class="bi bi-play-fill"></i>';

      musicToggle.setAttribute(
        "aria-label",
        playing
          ? "Pause birthday music"
          : "Play birthday music"
      );

      musicToggle.setAttribute(
        "aria-pressed",
        String(playing)
      );

    }

    if (musicToggleNav) {

      musicToggleNav.innerHTML = playing
        ? '<i class="bi bi-pause-fill"></i> Music'
        : '<i class="bi bi-music-note-beamed"></i> Music';

      musicToggleNav.setAttribute(
        "aria-label",
        playing
          ? "Pause birthday music"
          : "Play birthday music"
      );

    }

  }


  /* Start the audio */

  async function startBirthdayMusic() {

    if (!audio || autoplayStarted || manuallyPaused) {
      return false;
    }

    try {

      await audio.play();

      autoplayStarted = true;

      updateMusicUI(true);

      return true;

    } catch (error) {

      updateMusicUI(false);

      return false;

    }

  }


  /* Attempt autoplay when the page loads */

  async function attemptAutoplay() {

    if (!audio || autoplayAttempted) return;

    autoplayAttempted = true;

    await startBirthdayMusic();

  }


  /* If autoplay is blocked, retry on first visitor interaction */

  function handleFirstInteraction(event) {

    // Do not treat a click on the music button as an
    // automatic-play gesture. Its own click handler controls it.
    if (
      event.target?.closest("#musicToggle, #musicToggleNav")
    ) {
      return;
    }

    if (autoplayStarted || manuallyPaused) {
      removeAutoplayListeners();
      return;
    }

    startBirthdayMusic();

    removeAutoplayListeners();

  }


  function removeAutoplayListeners() {

    document.removeEventListener(
      "pointerdown",
      handleFirstInteraction,
      true
    );

    document.removeEventListener(
      "touchstart",
      handleFirstInteraction,
      true
    );

    document.removeEventListener(
      "keydown",
      handleFirstInteraction,
      true
    );

    document.removeEventListener(
      "click",
      handleFirstInteraction,
      true
    );

  }


  function installAutoplayListeners() {

    document.addEventListener(
      "pointerdown",
      handleFirstInteraction,
      true
    );

    document.addEventListener(
      "touchstart",
      handleFirstInteraction,
      true
    );

    document.addEventListener(
      "keydown",
      handleFirstInteraction,
      true
    );

    document.addEventListener(
      "click",
      handleFirstInteraction,
      true
    );

  }


  /* Manual play / pause button */

  async function toggleMusic() {

    if (!audio) return;

    if (audio.paused) {

      manuallyPaused = false;

      try {

        await audio.play();

        autoplayStarted = true;

        removeAutoplayListeners();

        updateMusicUI(true);

      } catch (error) {

        updateMusicUI(false);

        showToast(
          "Please check that your song exists at assets/audio/Aeroplane.mp3."
        );

      }

    } else {

      audio.pause();

      manuallyPaused = true;

      updateMusicUI(false);

      // The visitor has deliberately paused the music.
      // Do not automatically restart it.

      removeAutoplayListeners();

    }

  }


  addListener(musicToggle, "click", toggleMusic);

  addListener(musicToggleNav, "click", toggleMusic);


  /* Keep player UI synchronized with the audio */

  addListener(audio, "play", () => {

    autoplayStarted = true;

    updateMusicUI(true);

  });


  addListener(audio, "pause", () => {

    updateMusicUI(false);

  });


  addListener(audio, "ended", () => {

    updateMusicUI(false);

  });


  addListener(audio, "error", () => {

    updateMusicUI(false);

    showToast(
      "Unable to load the birthday song. Please check the audio file path."
    );

  });


  /* Run autoplay after the page is ready */

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      attemptAutoplay,
      { once: true }
    );

  } else {

    attemptAutoplay();

  }

  installAutoplayListeners();


  /* =======================================================
     10. REPLAY BIRTHDAY MAGIC
  ======================================================= */

  const replayButton = $("#replayMagic");

  addListener(replayButton, "click", () => {

    if (giftButton) {

      giftButton.classList.remove("opened");

      giftButton.setAttribute(
        "aria-expanded",
        "false"
      );

    }

    if (surpriseMessage) {
      surpriseMessage.hidden = true;
    }

    if (giftInstruction) {

      giftInstruction.textContent =
        "Tap the gift. Go on, you know you want to.";

    }

    if (cakeScene) {
      cakeScene.classList.remove("cake-blown");
    }

    candlesBlown = false;

    if (blowButton) {

      blowButton.innerHTML =
        '<i class="bi bi-wind"></i> Blow out the candles';

    }

    if (cakeFeedback) {

      cakeFeedback.textContent =
        "Your wish is safe with me. 🤫";

    }

    window.scrollTo({

      top: 0,

      behavior: reducedMotion ? "auto" : "smooth"

    });

    if (!reducedMotion) {

      playConfetti($("#cakeConfetti"), 20);

    }

  });


  /* =======================================================
     11. SHARE BIRTHDAY WEBSITE
  ======================================================= */

  const shareButton = $("#shareWebsite");

  addListener(shareButton, "click", async () => {

    const shareData = {

      title: document.title,

      text: `A birthday surprise for ${FRIEND_NAME} ♡`,

      url: window.location.href

    };

    try {

      if (navigator.share) {

        await navigator.share(shareData);

      } else if (
        navigator.clipboard &&
        window.isSecureContext
      ) {

        await navigator.clipboard.writeText(
          window.location.href
        );

        showToast(
          "Birthday page link copied. Send it to someone special! ♡"
        );

      } else {

        showToast(
          "Copy this page's URL from your browser to share it."
        );

      }

    } catch (error) {

      if (error.name !== "AbortError") {

        showToast(
          "You can share this page using its URL."
        );

      }

    }

  });


  /* =======================================================
     12. MOBILE NAVIGATION
  ======================================================= */

  const birthdayNav = $("#birthdayNav");

  if (birthdayNav) {

    $$(".nav-link", birthdayNav).forEach(link => {

      link.addEventListener("click", () => {

        if (
          birthdayNav.classList.contains("show") &&
          window.bootstrap
        ) {

          window.bootstrap.Collapse
            .getOrCreateInstance(birthdayNav)
            .hide();

        }

      });

    });

  }


  /* =======================================================
     13. INITIAL MUSIC UI STATE
  ======================================================= */

  updateMusicUI(
    Boolean(audio && !audio.paused)
  );

})();
