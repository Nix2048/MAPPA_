
  // Memaksa video agar langsung berputar secara inline
  const video = document.getElementById('heroVideo');
  video.muted = true; // Pastikan lagi via JS kalau ini di-mute
  video.play();

let nav = document.querySelector(".navScreen");
let Bar = document.querySelector(".menu-bar");

function showMenu() {
	nav.classList.toggle("active");
	Bar.classList.toggle("active");
}
