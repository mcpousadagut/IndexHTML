// Validar fecha concierto correcta
const fechaInput = document.getElementById("fecha");
if (fechaInput) {
    const fechasPermitidas = ["2025-07-25", "2025-04-17", "2025-11-08"];
    fechaInput.addEventListener("change", function () {
        if (!fechasPermitidas.includes(this.value)) {
            alert("Esta fecha no está permitida. Selecciona una de la tabla anterior.");
            setTimeout(() => this.value = "", 100);
        }
    });
}

// Validar formulario y guardar en sessionStorage
const boton = document.getElementById("confirmarBoton");
if (boton) {
    boton.addEventListener("click", function (event) {
        event.preventDefault();

        let nombre = document.getElementById("nombre")?.value.trim();
        let fecha = document.getElementById("fecha")?.value.trim();
        let lugar = document.getElementById("lugar")?.value.trim();
        let cantidadEntradas = document.getElementById("cantidadEntradas")?.value.trim();
        let categoria = document.getElementById("categoria")?.value;
        let metodoPago = document.querySelector('input[name="metodoPago"]:checked');
        let terminos = document.getElementById("terminos").checked;

        if (!nombre || !fecha || !lugar || !cantidadEntradas || !categoria || !metodoPago || !terminos) {
            alert("Por favor, completa todos los campos.");
            return;
        }

        sessionStorage.setItem("nombre", nombre);
        sessionStorage.setItem("fecha", fecha);
        sessionStorage.setItem("lugar", lugar);
        sessionStorage.setItem("cantidadEntradas", cantidadEntradas);
        sessionStorage.setItem("categoria", categoria);
        sessionStorage.setItem("metodoPago", metodoPago.value);
        window.location.href = "confirmacion.html";
    });
}

// Mostrar datos en página confirmación
if (document.getElementById("resNombre")) {
    window.addEventListener('DOMContentLoaded', function () {
        document.getElementById("resNombre").textContent = sessionStorage.getItem("nombre") || "No disponible";
        document.getElementById("resFecha").textContent = sessionStorage.getItem("fecha") || "No disponible";
        document.getElementById("resLugar").textContent = sessionStorage.getItem("lugar") || "No disponible";
        document.getElementById("resCantidadEntradas").textContent = sessionStorage.getItem("cantidadEntradas") || "No disponible";
        document.getElementById("resCategoria").textContent = sessionStorage.getItem("categoria") || "No disponible";
        document.getElementById("resMetodoPago").textContent = sessionStorage.getItem("metodoPago") || "No disponible";
    });
}
