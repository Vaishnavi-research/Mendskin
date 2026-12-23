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

  const playProcedureVideo = (index) => {
    const video = procedureVideos[index];
    if (!video) return;

    activeVideoIndex = index;
    video.muted = false;
    video.volume = 1;

    const playback = video.play();
    if (playback) {
      playback.catch(() => {
        if (procedurePlaybackStatus) {
          procedurePlaybackStatus.textContent = "Press play on the next clip to continue the process.";
          procedurePlaybackStatus.hidden = false;
        }
      });
    }
  };

  procedureVideos.forEach((video, index) => {
    video.muted = false;
    video.volume = 1;

    video.addEventListener("play", () => {
      activeVideoIndex = index;
      procedureVideos.forEach((otherVideo) => {
        if (otherVideo !== video) otherVideo.pause();
      });
      if (procedurePlaybackStatus) procedurePlaybackStatus.hidden = true;
    });

    video.addEventListener("ended", () => {
      if (index === activeVideoIndex && index + 1 < procedureVideos.length) {
        playProcedureVideo(index + 1);
      }
    });
  });

}

const businessSequenceVideos = [
  document.querySelector("[data-business-sequence-first]"),
  document.querySelector("[data-robotics-first]"),
  document.querySelector("[data-robotics-second]"),
].filter(Boolean);
const businessSequenceStatus = document.querySelector("[data-business-sequence-status]");

if (businessSequenceVideos.length === 3) {
  let activeBusinessVideoIndex = 0;

  const playBusinessVideo = (index) => {
    const video = businessSequenceVideos[index];
    if (!video) return;

    activeBusinessVideoIndex = index;
    video.muted = false;
    video.volume = 1;
    const playback = video.play();

    if (playback) {
      playback.catch(() => {
        if (businessSequenceStatus) {
          businessSequenceStatus.textContent = "Press play on the next clip to continue the video sequence.";
          businessSequenceStatus.hidden = false;
        }
      });
    }
  };

  businessSequenceVideos.forEach((video, index) => {
    video.muted = false;
    video.volume = 1;

    video.addEventListener("play", () => {
      activeBusinessVideoIndex = index;
      businessSequenceVideos.forEach((otherVideo) => {
        if (otherVideo !== video) otherVideo.pause();
      });
      if (businessSequenceStatus) businessSequenceStatus.hidden = true;
    });

    video.addEventListener("ended", () => {
      const nextIndex = index + 1;
      if (index !== activeBusinessVideoIndex || nextIndex >= businessSequenceVideos.length) return;

      const nextVideo = businessSequenceVideos[nextIndex];
      nextVideo.closest(".video-card").scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "center",
      });

      if (nextIndex === 1) {
        if (businessSequenceStatus) {
          businessSequenceStatus.textContent = "Press play on the E-skin robotics clip to continue; the final clip will play after it.";
          businessSequenceStatus.hidden = false;
        }
        return;
      }

      playBusinessVideo(nextIndex);
    });
  });
}
