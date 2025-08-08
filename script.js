let atual = "steve"; 

function trocarSkin() {
  const img = document.getElementById("skin");
  if (atual === "steve") {
    img.src = "alex.png";
    atual = "alex";
  } else {
    img.src = "steve.png";
    atual = "steve";
  }
}

function mostrarStats() {
  const stats = document.getElementById("stats");
  stats.classList.toggle("hidden");
}
