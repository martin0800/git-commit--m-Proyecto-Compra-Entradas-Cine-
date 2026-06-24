const storageKey = "reservaMedica";

function crearLinea(label, valor) {
    const p = document.createElement("p");
    p.innerHTML = `<strong>${label}:</strong> ${valor}`;
    return p;
}

function mostrarResumen(datos) {
    const resumen = document.getElementById("resumen");
    resumen.innerHTML = "";
    resumen.appendChild(crearLinea("Paciente", datos.nombre || "-") );
    resumen.appendChild(crearLinea("Edad", datos.edad || "-") );
    resumen.appendChild(crearLinea("Especialidad", datos.especialidad || "-") );
    resumen.appendChild(crearLinea("Fecha", datos.fecha || "-") );
    resumen.appendChild(crearLinea("Hora", datos.hora || "-") );
    resumen.appendChild(crearLinea("Motivo", datos.motivo || "-") );
}

window.addEventListener("DOMContentLoaded", function() {
    if (localStorage.getItem("sesion") !== "activa") {
        window.location.href = "login.html";
        return;
    }

    const datos = JSON.parse(localStorage.getItem(storageKey) || "null");
    if (!datos) {
        document.getElementById("mensaje").textContent = "No se encontró información de la reserva médica.";
        return;
    }

    mostrarResumen(datos);
});

document.getElementById("btnCerrar").addEventListener("click", function() {
    localStorage.removeItem("sesion");
    localStorage.removeItem("usuario");
    window.location.href = "login.html";
});