/* =========================================================
   Music player for the "On repeat" panel.

   ✏️  1. Make a folder called "music" in your repo.
       2. Put your song in it (mp3 works everywhere).
       3. Write its path below.

   Only upload music you're allowed to share (your own songs or
   royalty-free music): anyone can download files from a public repo.

   Leave SONG_FILE as "" to skip the player. The button then opens
   CONFIG.nowPlaying.url instead (for example a Spotify or YouTube link).
   ========================================================= */
const SONG_FILE = "music/song.mp3";

(function () {
  const song = (typeof CONFIG !== "undefined" && CONFIG.nowPlaying) || {};
  const panel = document.querySelector(".panel--music");
  const btn = document.getElementById("play-btn");
  const seek = document.getElementById("music-seek");
  const tNow = document.getElementById("t-now");
  const tLen = document.getElementById("t-len");
  if (!panel || !btn || !seek) return;

  const title = song.title || "this song";
  const fmt = (s) => (isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "0:00");
  const paint = () => seek.style.setProperty("--p", `${(Number(seek.value) / Number(seek.max)) * 100 || 0}%`);

  let mode = "none";      // "audio" | "link" | "none"
  let dragging = false;
  let audio = null;

  btn.addEventListener("click", () => {
    if (mode === "audio") {
      if (audio.paused) audio.play().catch(() => {});
      else audio.pause();
    } else if (mode === "link") {
      window.open(song.url, "_blank", "noopener");
    }
  });

  // No playable file: the button opens the song link instead, if there is one
  function useLink() {
    if (song.url && song.url !== "#") {
      mode = "link";
      btn.hidden = false;
      btn.setAttribute("aria-label", `Listen to ${title} (opens a new tab)`);
    } else {
      mode = "none";
      btn.hidden = true;
    }
  }

  if (!SONG_FILE) return useLink();

  audio = new Audio();
  audio.preload = "metadata";
  audio.loop = true;      // it's "on repeat", after all
  audio.src = SONG_FILE;

  audio.addEventListener("loadedmetadata", () => {
    mode = "audio";
    btn.hidden = false;
    btn.setAttribute("aria-label", `Play ${title}`);
    seek.disabled = false;
    seek.max = audio.duration;
    seek.value = 0;
    paint();
    tNow.textContent = "0:00";
    tLen.textContent = fmt(audio.duration);
  });

  audio.addEventListener("error", () => {
    console.warn(`[music] Couldn't load "${SONG_FILE}". Add the file to your repo, or change SONG_FILE in music.js.`);
    useLink();
  });

  audio.addEventListener("timeupdate", () => {
    if (!dragging) seek.value = audio.currentTime;
    tNow.textContent = fmt(audio.currentTime);
    seek.setAttribute("aria-valuetext", `${fmt(audio.currentTime)} of ${fmt(audio.duration)}`);
    paint();
  });

  audio.addEventListener("play", () => {
    panel.classList.add("is-playing");
    btn.setAttribute("aria-label", `Pause ${title}`);
  });
  audio.addEventListener("pause", () => {
    panel.classList.remove("is-playing");
    btn.setAttribute("aria-label", `Play ${title}`);
  });

  // drag the bar to jump to another part of the song
  seek.addEventListener("input", () => {
    dragging = true;
    audio.currentTime = Number(seek.value);
    tNow.textContent = fmt(seek.value);
    paint();
  });
  seek.addEventListener("change", () => { dragging = false; });
})();
