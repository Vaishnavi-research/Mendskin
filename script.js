const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");
document.documentElement.classList.add("has-js");

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const open = document.body.classList.toggle("nav-open");
    navToggle.setAttribute("aria-expanded", String(open));
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      document.body.classList.remove("nav-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

const procedureVideos = Array.from(document.querySelectorAll(".procedure-card video"));
const procedurePlaybackStatus = document.querySelector("[data-procedure-status]");

if (procedureVideos.length) {
  let activeVideoIndex = 0;
  let playbackMuted = true;

  const playProcedureVideo = (index) => {
    const video = procedureVideos[index];
    if (!video) return;

    activeVideoIndex = index;
    video.muted = playbackMuted;

    const playback = video.play();
    if (playback) {
      playback.catch(() => {
        if (procedurePlaybackStatus) {
          procedurePlaybackStatus.textContent = "Autoplay was blocked by your browser. Press play to start the process.";
          procedurePlaybackStatus.hidden = false;
        }
      });
    }
  };

  procedureVideos.forEach((video, index) => {
    video.muted = true;

    video.addEventListener("play", () => {
      activeVideoIndex = index;
      procedureVideos.forEach((otherVideo) => {
        if (otherVideo !== video) otherVideo.pause();
      });
      if (procedurePlaybackStatus) procedurePlaybackStatus.hidden = true;
    });

    video.addEventListener("volumechange", () => {
      playbackMuted = video.muted;
    });

    video.addEventListener("ended", () => {
      if (index === activeVideoIndex && index + 1 < procedureVideos.length) {
        playProcedureVideo(index + 1);
      }
    });
  });

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    if (procedurePlaybackStatus) {
      procedurePlaybackStatus.textContent = "Autoplay is off because reduced motion is enabled. Press play to start the process.";
      procedurePlaybackStatus.hidden = false;
    }
  } else {
    playProcedureVideo(0);
  }
}
