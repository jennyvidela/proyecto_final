const formulario = document.querySelector("form");
const mensaje = document.querySelector(".mensajeEnviado");

formulario.addEventListener("submit", e => {
    e.preventDefault();
    mensaje.classList.add("mostrarMensaje");
    formulario.reset();
});