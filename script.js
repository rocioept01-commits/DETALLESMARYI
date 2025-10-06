
function mostrarMensaje(mensaje) {
  alert(mensaje);
}

function lanzarCorazones() {
  const corazon = document.createElement("div");
  corazon.classList.add("corazon");
  corazon.innerText = "💖";

  corazon.style.left = Math.random() * 100 + "vw";

  corazon.style.fontSize = (Math.random() * 8 + 10) + "px";

  document.body.appendChild(corazon);

  setTimeout(() => {
    corazon.remove();
  }, 5000);
}

setInterval(lanzarCorazones, 300);

window.addEventListener("click", function () {
  const musica = document.getElementById("musicaFondo");
  musica.play().catch(() => {
    console.log("El navegador bloqueó el autoplay.");
  });
}, { once: true });