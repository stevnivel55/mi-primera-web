const boton = document.getElementById("miBoton");
const mensaje = document.getElementById("mensaje");

const newLocal = "click";
boton.addEventListener(newLocal, () => {
    mensaje.textContent = "¡Has hecho clic en el botón!";
});
