// Mostrar nombre de usuario al cargar
window.addEventListener("DOMContentLoaded", function() {
    let usuario = localStorage.getItem("usuario") || "Usuario";
    document.getElementById("nombreUsuario").textContent = usuario;
});

// Evento del formulario
document.getElementById("formulario").addEventListener("submit", function(e){
    e.preventDefault();

    let errores = [];

    // Obtener valores
    let nombre = document.getElementById("nombre").value.trim();
    let destino = document.getElementById("destino").value.trim();
    let fecha = document.getElementById("fecha").value;
    let pasajeros = Number(document.getElementById("pasajeros").value);
    let hospedaje = document.getElementById("hospedaje").value.trim();

    // Validaciones
    if(nombre === ""){
        errores.push("Nombre del pasajero es obligatorio");
    } else if(nombre.length < 3){
        errores.push("Nombre debe tener mínimo 3 caracteres");
    } else if(nombre.length > 100){
        errores.push("Nombre no puede exceder 100 caracteres");
    }

    if(destino === ""){
        errores.push("Destino es obligatorio");
    } else if(destino.length < 3){
        errores.push("Destino debe tener mínimo 3 caracteres");
    }

    if(fecha === ""){
        errores.push("Fecha de viaje es obligatoria");
    }

    if(pasajeros < 1 || pasajeros > 10 || !pasajeros){
        errores.push("Cantidad de pasajeros debe estar entre 1 y 10");
    }

    if(hospedaje === ""){
        errores.push("Seleccione un tipo de hospedaje");
    }

    // Mostrar errores o guardar
    let listaErrores = document.getElementById("errores");
    listaErrores.innerHTML = "";

    if(errores.length > 0){
        let ulErrores = document.createElement("ul");
        ulErrores.style.color = "red";
        ulErrores.style.marginTop = "10px";
        
        errores.forEach(error => {
            let li = document.createElement("li");
            li.textContent = error;
            ulErrores.appendChild(li);
        });
        
        listaErrores.appendChild(ulErrores);
        return;
    }

    // Guardar datos en localStorage
    let datos = {
        nombre,
        destino,
        fecha,
        pasajeros,
        hospedaje,
        fechaRegistro: new Date().toLocaleString()
    };

    localStorage.setItem("reservaViaje", JSON.stringify(datos));

    // Redireccionar a exito.html
    window.location.href = "exito.html";
});