(() => {
  "use strict";
  const items = Array.from(document.querySelectorAll("#videos .video-item"));
  for (const item of items) {
    const video = item.querySelector("video");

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
