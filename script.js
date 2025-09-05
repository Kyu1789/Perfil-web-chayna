// Función para cambiar el color de fondo
function cambiarFondo() {
  const colores = ["lightblue", "lightgreen", "lightyellow", "lavender", "white"];
  const colorActual = document.body.style.backgroundColor;
  let nuevoColor = colores[Math.floor(Math.random() * colores.length)];

  // Evitar que repita el mismo color
  while (nuevoColor === colorActual) {
    nuevoColor = colores[Math.floor(Math.random() * colores.length)];
  }

  document.body.style.backgroundColor = nuevoColor;
}

// Función para mostrar la hora en vivo
function mostrarHora() {
  let ahora = new Date();
  document.getElementById("hora").innerText =
    "Hora actual: " + ahora.toLocaleTimeString();
}

// Actualiza la hora cada segundo
setInterval(mostrarHora, 1000);