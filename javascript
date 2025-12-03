function getRandomGradient() {
  let colors = [
    "#ff4b1f", "#1fddff", "#ffad00",
    "#8e2de2", "#4a00e0", "#00b09b",
    "#96c93d", "#ff416c", "#00d2ff"
  ];
  
  let c1 = colors[Math.floor(Math.random() * colors.length)];
  let c2 = colors[Math.floor(Math.random() * colors.length)];

  return `linear-gradient(to right, ${c1}, ${c2})`;
}

function getRandomTextColor() {
  let textColors = ["white", "black", "#222", "#f0f0f0"];
  return textColors[Math.floor(Math.random() * textColors.length)];
}

function getRandomButtonColor() {
  let btnColors = ["red", "blue", "purple", "green", "orange", "yellow", "pink"];
  return btnColors[Math.floor(Math.random() * btnColors.length)];
}

function changeColors() {
  document.body.style.background = getRandomGradient();
  document.body.style.color = getRandomTextColor();
  document.getElementById("colorBtn").style.background = getRandomButtonColor();
}

// Change colors every 2 seconds
setInterval(changeColors, 2000);

// Button also forces a color change
document.getElementById("colorBtn").onclick = changeColors;

// MUSIC autoplay attempt (may require click)
const music = document.getElementById("bgMusic");
music.volume = 0.5;

music.play().catch(() => {
  console.log("Autoplay blocked — music will play after first click.");
});
