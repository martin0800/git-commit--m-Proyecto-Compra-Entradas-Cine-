const storageKey = "compraCine";

function crearLinea(label, valor) {
    const p = document.createElement("p");
    p.innerHTML = `<strong>${label}:</strong> ${valor}`;
    return p;
}

function mostrarResumen(datos) {
    const resumen = document.getElementById("resumen");
    resumen.innerHTML = "";
    resumen.appendChild(crearLinea("Cliente", datos.nombre || "-") );
    resumen.appendChild(crearLinea("Película", datos.pelicula || "-") );
    resumen.appendChild(crearLinea("Cantidad de entradas", datos.cantidad || "-") );
    resumen.appendChild(crearLinea("Tipo de sala", datos.sala || "-") );
    resumen.appendChild(crearLinea("Método de pago", datos.pago || "-") );
}

window.addEventListener("DOMContentLoaded", function() {
    if (localStorage.getItem("sesion") !== "activa") {
        window.location.href = "login.html";
        return;
    }

    const datos = JSON.parse(localStorage.getItem(storageKey) || "null");
    if (!datos) {
        document.getElementById("mensaje").textContent = "No se encontró información de la compra.";
        return;
    }

    mostrarResumen(datos);
});

document.getElementById("btnCerrar").addEventListener("click", function() {
    localStorage.removeItem("sesion");
    localStorage.removeItem("usuario");
    window.location.href = "login.html";
});