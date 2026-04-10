document.addEventListener("DOMContentLoaded", () => {

  AOS.init({
    duration: 700,
    once: true,
    offset: 80
  });

  const btn = document.getElementById("hamburguesa");
  const nav = document.getElementById("nav");

  btn.addEventListener("click", () => {
    btn.classList.toggle("abierto");
    nav.classList.toggle("abierto");
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      btn.classList.remove("abierto");
      nav.classList.remove("abierto");
    });
  });

  const form = document.getElementById("form");
  const respuesta = document.getElementById("respuesta");

  form.addEventListener("submit", e => {
    e.preventDefault();
    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    if (!nombre || !correo || !mensaje) {
      respuesta.style.color = "#f44336";
      respuesta.textContent = "Por favor completa todos los campos.";
      return;
    }

    respuesta.style.color = "#4caf50";
    respuesta.textContent = "Mensaje enviado correctamente. Gracias, " + nombre + "!";
    form.reset();
  });

});