document.addEventListener("DOMContentLoaded", () => {

  // ===== HAMBURGUESA =====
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

  // ===== LIGHTBOX =====
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCerrar = document.getElementById("lightbox-cerrar");

  // Aplica lightbox a TODAS las imagenes con clase img-preview y galeria-img
  document.querySelectorAll(".img-preview, .galeria-img").forEach(img => {
    img.addEventListener("click", () => {
      lightboxImg.src = img.src;
      lightbox.classList.add("activo");
    });
  });

  lightboxCerrar.addEventListener("click", () => {
    lightbox.classList.remove("activo");
    lightboxImg.src = "";
  });

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove("activo");
      lightboxImg.src = "";
    }
  });

  // Cerrar con tecla Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      lightbox.classList.remove("activo");
      lightboxImg.src = "";
    }
  });

  // ===== FORMULARIO =====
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