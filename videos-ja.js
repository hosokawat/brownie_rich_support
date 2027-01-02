(() => {
  "use strict";
  const items = Array.from(document.querySelectorAll("#videos .video-item"));
  for (const item of items) {
    const video = item.querySelector("video");
    const captions = video.querySelector("track");

    // Keep captions beside the on-screen credit during the opening.
    function placeCaptions() {
      for (const cue of Array.from(captions.track.cues || [])) {
        cue.position = 35;
        if ("positionAlign" in cue) cue.positionAlign = "center";
        cue.size = 63;
      }
    }
    captions.addEventListener("load", placeCaptions);
    if (captions.readyState === 2) placeCaptions();

    item.addEventListener("toggle", () => {
      if (!item.open) {
        video.pause();
        return;
      }
      for (const other of items) {
        if (other !== item && other.open) {
          other.open = false;
          other.querySelector("video").pause();
        }
      }
    });
  }
})();
