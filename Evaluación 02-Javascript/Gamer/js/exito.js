const storageKey = "inscripcionGamer";

function crearLinea(label, valor) {
    const p = document.createElement("p");
    p.innerHTML = `<strong>${label}:</strong> ${valor}`;
    return p;
}

function mostrarResumen(datos) {
    const resumen = document.getElementById("resumen");
    resumen.innerHTML = "";
    resumen.appendChild(crearLinea("Participante", datos.nombre || "-") );
    resumen.appendChild(crearLinea("Nickname", datos.nickname || "-") );
    resumen.appendChild(crearLinea("Edad", datos.edad || "-") );
    resumen.appendChild(crearLinea("Juego", datos.juego || "-") );
    resumen.appendChild(crearLinea("Región", datos.region || "-") );
    resumen.appendChild(crearLinea("Equipo", datos.equipo || "-") );
}

window.addEventListener("DOMContentLoaded", function() {
    if (localStorage.getItem("sesion") !== "activa") {
        window.location.href = "login.html";
        return;
    }

    const datos = JSON.parse(localStorage.getItem(storageKey) || "null");
    if (!datos) {
        document.getElementById("mensaje").textContent = "No se encontró información de la inscripción.";
        return;
    }

    mostrarResumen(datos);
});

document.getElementById("btnCerrar").addEventListener("click", function() {
    localStorage.removeItem("sesion");
    localStorage.removeItem("usuario");
    window.location.href = "login.html";
});