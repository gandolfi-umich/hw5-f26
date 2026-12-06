var video;

window.addEventListener("load", function() {
	console.log("Good job opening the window")

});

document.querySelector("#play").addEventListener("click", function() {
	console.log("Play Video");
});

document.addEventListener("DOMContentLoaded", () => {
  const video = document.querySelector("#player1");
  const playButton = document.querySelector("#play");
  const pauseButton = document.querySelector("#pause");
  const slowerButton = document.querySelector("#slower");
  const fasterButton = document.querySelector("#faster");
  const skipButton = document.querySelector("#skip");
  const muteButton = document.querySelector("#mute");
  const volumeSlider = document.querySelector("#slider");
  const volumeDisplay = document.querySelector("#volume");
  const vintageButton = document.querySelector("#vintage");
  const originalButton = document.querySelector("#orig");

  // The autoplay attribute is boolean: even autoplay="false" enables it.
  video.autoplay = false;
  video.loop = false;
  video.removeAttribute("autoplay");
  video.removeAttribute("loop");
  video.volume = Number(volumeSlider.value) / 100;

  function updateVolumeDisplay() {
    volumeDisplay.textContent = `${Math.round(video.volume * 100)}%`;
  }

  updateVolumeDisplay();

  playButton.addEventListener("click", () => {
    video.play().catch((error) => {
      console.error("Video playback failed:", error);
    });
    updateVolumeDisplay();
  });

  pauseButton.addEventListener("click", () => {
    video.pause();
  });

  slowerButton.addEventListener("click", () => {
    video.playbackRate *= 0.9;
    console.log("Playback speed:", video.playbackRate);
  });

  fasterButton.addEventListener("click", () => {
    video.playbackRate /= 0.9;
    console.log("Playback speed:", video.playbackRate);
  });

  skipButton.addEventListener("click", () => {
    const nextTime = video.currentTime + 10;

    if (Number.isFinite(video.duration) && nextTime >= video.duration) {
      video.currentTime = 0;
    } else {
      video.currentTime = nextTime;
    }

    console.log("Current video time:", video.currentTime);
  });

  muteButton.addEventListener("click", () => {
    video.muted = !video.muted;
    muteButton.textContent = video.muted ? "Unmute" : "Mute";
  });

  volumeSlider.addEventListener("input", () => {
    video.volume = Number(volumeSlider.value) / 100;
    updateVolumeDisplay();
  });

  vintageButton.addEventListener("click", () => {
    video.classList.add("oldSchool");
  });

  originalButton.addEventListener("click", () => {
    video.classList.remove("oldSchool");
  });
});