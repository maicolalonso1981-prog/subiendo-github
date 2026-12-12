const botonTurno = document.getElementById("btn-turno");
const cajaConfirmacion = document.getElementById("confirmacion");

botonTurno.addEventListener("click", () => {
  cajaConfirmacion.classList.remove("oculto");
  botonTurno.textContent = "Turno reservado ✓";
  botonTurno.disabled = true;
  botonTurno.style.backgroundColor = "#16a34a";
});