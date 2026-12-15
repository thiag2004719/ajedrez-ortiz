const btnComenzar = document.getElementById("btn-comenzar");
const seccionLecciones = document.getElementById("lecciones");

if (btnComenzar && seccionLecciones) {
  btnComenzar.addEventListener("click", () => {
    seccionLecciones.scrollIntoView({ behavior: "smooth" });
  });
}

const tarjetas = document.querySelectorAll(".card:not(.incompleta)");
const barra = document.getElementById("progreso-relleno");
const texto = document.getElementById("progreso-texto");

let completadas = JSON.parse(localStorage.getItem("progresoAjedrez")) || [];

function actualizarProgreso() {
  tarjetas.forEach((card) => {
    const id = card.dataset.id;
    card.classList.toggle("completada", completadas.includes(id));
  });

  const porcentaje = tarjetas.length
    ? Math.round((completadas.length / tarjetas.length) * 100)
    : 0;

  if (barra) barra.style.width = porcentaje + "%";
  if (texto) texto.textContent = `${porcentaje}% (${completadas.length}/${tarjetas.length})`;
}

tarjetas.forEach((card) => {
  card.addEventListener("click", () => {
    const id = card.dataset.id;
    if (completadas.includes(id)) {
      completadas = completadas.filter((item) => item !== id);
    } else {
      completadas.push(id);
    }
    localStorage.setItem("progresoAjedrez", JSON.stringify(completadas));
    actualizarProgreso();
  });
});

actualizarProgreso();