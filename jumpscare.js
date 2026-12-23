// Rare jumpscare. Load this script only on the horror page.
(() => {
  const ODDS = 5;                 // 1 in 1,000,000 per visit (set to 1 to test)
  const IMAGE = "images/bear5.jpg";         // your own files; an animated GIF/WebP works great here
  const SOUND = "SFX/bear5.mp3";

  if (Math.floor(Math.random() * ODDS) !== 0) return;

  // Won the roll: preload now so there's no lag when it fires
  const image = new Image();
  image.src = IMAGE;
  const scream = new Audio(SOUND);
  scream.preload = "auto";

  // Browsers only allow sound after the visitor interacts, so it fires on their first click
  addEventListener("pointerdown", () => {
    document.querySelectorAll("audio").forEach(a => a.pause());
    Object.assign(image.style, {
      position: "fixed", inset: "0", width: "100%", height: "100%",
      objectFit: "cover", zIndex: 99999,
    });
    document.body.append(image);
    scream.play();
    setTimeout(() => image.remove(), 1500);
  }, { once: true });
})();
