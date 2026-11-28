document.addEventListener("DOMContentLoaded", () => {
  const stages = [
    document.getElementById("stage-1"),
    document.getElementById("stage-2"),
    document.getElementById("stage-3"),
    document.getElementById("stage-4"),
    document.getElementById("stage-5"),
  ];

  const btnTap = document.getElementById("btn-tap");
  const btnYes = document.getElementById("btn-yes");
  const btnNo = document.getElementById("btn-no");
  const btnForgive = document.getElementById("btn-forgive");
  const btnContinue = document.getElementById("btn-continue");
  const btnReplay = document.getElementById("btn-replay");
  const musicToggle = document.getElementById("music-toggle");
  const musicIcon = document.getElementById("music-icon");
  const seaContainer = document.getElementById("sea-creatures");

  let currentStage = 0;

  // --- Stage Navigation ---
  function goToStage(index) {
    stages.forEach((stage, i) => {
      stage.classList.toggle("active", i === index);
    });
    currentStage = index;

    // Reset the "No" button position whenever entering or leaving stage 2
    if (index !== 1) {
      resetNoButton();
    }
  }

  function resetNoButton() {
    btnNo.classList.remove("dodging");
    btnNo.style.left = "";
    btnNo.style.top = "";
  }

  // --- Playful Dodging "No" Button ---
  function moveNoButton() {
    const padding = 24;
    const rect = btnNo.getBoundingClientRect();
    const maxX = window.innerWidth - rect.width - padding;
    const maxY = window.innerHeight - rect.height - padding;

    let nextX = Math.max(padding, Math.random() * maxX);
    let nextY = Math.max(padding, Math.random() * maxY);

    // Avoid overlapping too closely with its current spot
    if (Math.abs(nextX - rect.left) < 60 && Math.abs(nextY - rect.top) < 60) {
      nextX = rect.left < window.innerWidth / 2 ? maxX - 20 : padding + 20;
      nextY = rect.top < window.innerHeight / 2 ? maxY - 40 : padding + 60;
    }

    btnNo.classList.add("dodging");
    btnNo.style.left = `${nextX}px`;
    btnNo.style.top = `${nextY}px`;
  }

  btnNo.addEventListener("mouseenter", moveNoButton);
  btnNo.addEventListener("touchstart", (e) => {
    e.preventDefault();
    moveNoButton();
  }, { passive: false });
  btnNo.addEventListener("click", (e) => {
    e.preventDefault();
    moveNoButton();
  });

  // --- Button Events ---
  btnTap.addEventListener("click", () => {
    startMusicIfNeeded();
    goToStage(1);
  });

  btnYes.addEventListener("click", () => {
    goToStage(2);
  });

  btnForgive.addEventListener("click", () => {
    goToStage(3);
  });

  btnContinue.addEventListener("click", () => {
    goToStage(4);
  });

  btnReplay.addEventListener("click", () => {
    goToStage(0);
  });

  // --- Floating Sea Creatures Background ---
  const seaSprites = [
    // Little blue fish
    `<svg width="28" height="20" viewBox="0 0 28 20"><ellipse cx="13" cy="10" rx="9" ry="6" fill="#74c0fc" stroke="#3b7bb8" stroke-width="1.5"/><path d="M21 10 L27 5 L27 15 Z" fill="#74c0fc" stroke="#3b7bb8" stroke-width="1.5"/><circle cx="8" cy="9" r="1.3" fill="#2c3e50"/></svg>`,
    // Yellow fish
    `<svg width="26" height="20" viewBox="0 0 26 20"><ellipse cx="12" cy="10" rx="8" ry="6" fill="#ffe066" stroke="#c99a1d" stroke-width="1.5"/><path d="M19 10 L25 5 L25 15 Z" fill="#ffe066" stroke="#c99a1d" stroke-width="1.5"/><circle cx="8" cy="9" r="1.3" fill="#2c3e50"/></svg>`,
    // Starfish
    `<svg width="24" height="24" viewBox="0 0 24 24"><path d="M12 2 L14.8 8.5 L21.8 9.2 L16.5 13.8 L18.1 20.8 L12 17.1 L5.9 20.8 L7.5 13.8 L2.2 9.2 L9.2 8.5 Z" fill="#fff3bf" stroke="#d9a441" stroke-width="1.4" stroke-linejoin="round"/></svg>`,
    // Seashell
    `<svg width="22" height="22" viewBox="0 0 24 24"><path d="M4 16 C4 8 20 8 20 16 L15 20 L9 20 Z" fill="#e9ecef" stroke="#868e96" stroke-width="1.4"/><line x1="12" y1="10" x2="12" y2="20" stroke="#868e96" stroke-width="1.2"/></svg>`,
    // Cute purple octopus
    `<svg width="26" height="26" viewBox="0 0 26 26"><circle cx="13" cy="10" r="7" fill="#b197fc" stroke="#6741d9" stroke-width="1.4"/><path d="M7 16 Q6 22 9 22 M11 17 Q11 23 13 23 M15 17 Q15 23 17 23 M19 16 Q20 22 17 22" fill="none" stroke="#6741d9" stroke-width="1.6" stroke-linecap="round"/><circle cx="10.5" cy="10" r="1.2" fill="#2c3e50"/><circle cx="15.5" cy="10" r="1.2" fill="#2c3e50"/></svg>`,
    // Bubble
    `<svg width="16" height="16" viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" fill="rgba(255,255,255,0.28)" stroke="rgba(255,255,255,0.8)" stroke-width="1.4"/><circle cx="6" cy="6" r="1.5" fill="rgba(255,255,255,0.9)"/></svg>`,
  ];

  function populateSeaCreatures(count = 26) {
    seaContainer.innerHTML = "";
    for (let i = 0; i < count; i++) {
      const el = document.createElement("div");
      el.className = "sea-item";
      el.innerHTML = seaSprites[i % seaSprites.length];

      const left = Math.random() * 96;
      const duration = 10 + Math.random() * 12;
      const delay = -Math.random() * duration;
      const sway = (Math.random() - 0.5) * 40;
      const rot = (Math.random() - 0.5) * 35;
      const scale = 0.75 + Math.random() * 0.55;

      el.style.left = `${left}%`;
      el.style.setProperty("--duration", `${duration}s`);
      el.style.setProperty("--sway", `${sway}px`);
      el.style.setProperty("--rot", `${rot}deg`);
      el.style.animationDelay = `${delay}s`;
      el.style.transform = `scale(${scale})`;

      seaContainer.appendChild(el);
    }
  }

  populateSeaCreatures();

  // --- YouTube Background Song (O3BZZNdB0Sk) with Web Audio Fallback ---
  const YOUTUBE_VIDEO_ID = "O3BZZNdB0Sk";
  let ytPlayer = null;
  let ytReady = false;
  let ytFailed = false;
  let shouldPlayMusic = false;
  let isMuted = false;

  // Fallback Web Audio API state
  let audioCtx = null;
  let musicTimer = null;
  let fallbackStarted = false;
  const melodyNotes = [
    261.63, 329.63, 392.0, 523.25,
    196.0, 246.94, 293.66, 392.0,
    220.0, 261.63, 329.63, 440.0,
    174.61, 220.0, 261.63, 349.23,
  ];
  let noteStep = 0;

  function initYouTubePlayer() {
    if (ytPlayer || typeof YT === "undefined" || !YT.Player) return;
    ytPlayer = new YT.Player("yt-player", {
      height: "1",
      width: "1",
      videoId: YOUTUBE_VIDEO_ID,
      playerVars: {
        autoplay: 0,
        controls: 0,
        loop: 1,
        playlist: YOUTUBE_VIDEO_ID,
        playsinline: 1,
      },
      events: {
        onReady: () => {
          ytReady = true;
          if (shouldPlayMusic && !isMuted) {
            ytPlayer.setVolume(80);
            ytPlayer.playVideo();
          }
        },
        onError: () => {
          ytFailed = true;
          if (shouldPlayMusic && !isMuted) {
            startFallbackMusic();
          }
        },
      },
    });
  }

  window.onYouTubeIframeAPIReady = initYouTubePlayer;
  if (typeof YT !== "undefined" && YT.Player) {
    initYouTubePlayer();
  }

  function playSoftNote(freq) {
    if (!audioCtx || isMuted) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + 1.45);
  }

  function startFallbackMusic() {
    if (fallbackStarted) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContextClass();
      fallbackStarted = true;
      musicTimer = setInterval(() => {
        if (audioCtx.state === "suspended") {
          audioCtx.resume();
        }
        playSoftNote(melodyNotes[noteStep % melodyNotes.length]);
        noteStep++;
      }, 650);
    } catch {
      // Audio unsupported; ignore gracefully
    }
  }

  function startMusicIfNeeded() {
    shouldPlayMusic = true;
    if (isMuted) return;

    if (ytReady && ytPlayer && !ytFailed) {
      ytPlayer.unMute();
      ytPlayer.setVolume(80);
      ytPlayer.playVideo();
    } else if (ytFailed || typeof YT === "undefined") {
      startFallbackMusic();
    }
  }

  musicToggle.addEventListener("click", () => {
    isMuted = !isMuted;
    if (ytReady && ytPlayer && !ytFailed) {
      if (isMuted) {
        ytPlayer.mute();
      } else {
        shouldPlayMusic = true;
        ytPlayer.unMute();
        ytPlayer.setVolume(80);
        ytPlayer.playVideo();
      }
    } else if (!isMuted && !fallbackStarted) {
      startMusicIfNeeded();
    }
    musicToggle.classList.toggle("muted", isMuted);
    musicIcon.textContent = isMuted ? "✕" : "♪";
  });
});
