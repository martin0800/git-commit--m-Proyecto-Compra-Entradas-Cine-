const storageKey = "reservaViaje";

function crearLinea(label, valor) {
    const p = document.createElement("p");
    p.innerHTML = `<strong>${label}:</strong> ${valor}`;
    return p;
}

function mostrarResumen(datos) {
    const resumen = document.getElementById("resumen");
    resumen.innerHTML = "";
    resumen.appendChild(crearLinea("Pasajero", datos.nombre || "-") );
    resumen.appendChild(crearLinea("Destino", datos.destino || "-") );
    resumen.appendChild(crearLinea("Fecha de viaje", datos.fecha || "-") );
    resumen.appendChild(crearLinea("Pasajeros", datos.pasajeros || "-") );
    resumen.appendChild(crearLinea("Hospedaje", datos.hospedaje || "-") );
}

window.addEventListener("DOMContentLoaded", function() {
    if (localStorage.getItem("sesion") !== "activa") {
        window.location.href = "login.html";
        return;
    }

    const datos = JSON.parse(localStorage.getItem(storageKey) || "null");
    if (!datos) {
        document.getElementById("mensaje").textContent = "No se encontró información de la reserva de viaje.";
        return;
    }

    mostrarResumen(datos);
});

document.getElementById("btnCerrar").addEventListener("click", function() {
    localStorage.removeItem("sesion");
    localStorage.removeItem("usuario");
    window.location.href = "login.html";
});