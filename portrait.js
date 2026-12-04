// Settings for your portrait. All positions are fractions of the photo:
// x: 0 = left edge, 1 = right edge   y: 0 = top, 1 = bottom.
//
// Easiest way to fill these in: open index.html, choose your photo, press C and click
// your eyes and chin. The page prints the numbers for you to paste here.
// Press D any time to see these shapes drawn over your photo.
//
// Your photo itself is NOT stored here. `node tools/embed-photo.js my-photo.jpg`
// writes it to my-portrait.js, which .gitignore keeps out of the repo.
window.PORTRAIT_SETTINGS = {
  eyes: [
    { x: 0.419, y: 0.307, w: 0.095, h: 0.024 },
    { x: 0.636, y: 0.319, w: 0.095, h: 0.024 }
  ],
  face: { x: 0.515, y: 0.33, w: 0.22, h: 0.19 },
  wind: { x: 1, y: -0.2 },
  body: [[[0.0,0.60],[0.2,0.56],[0.8,0.58],[1.0,0.62],[1.0,1.0],[0.0,1.0]]],
  hand: [],
  fingers: []
};

window.PORTRAIT_SRC = "";   // filled in by my-portrait.js (your photo stays on your computer)
