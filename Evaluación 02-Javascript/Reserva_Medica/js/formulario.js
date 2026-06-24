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
    let edad = Number(document.getElementById("edad").value);
    let especialidad = document.getElementById("especialidad").value.trim();
    let fecha = document.getElementById("fecha").value;
    let hora = document.getElementById("hora").value;
    let motivo = document.getElementById("motivo").value.trim();

    // Validaciones
    if(nombre === ""){
        errores.push("Nombre del paciente es obligatorio");
    } else if(nombre.length < 3){
        errores.push("Nombre debe tener mínimo 3 caracteres");
    } else if(nombre.length > 100){
        errores.push("Nombre no puede exceder 100 caracteres");
    }

    if(edad < 0 || edad > 120 || !edad){
        errores.push("Edad debe estar entre 0 y 120 años");
    }

    if(especialidad === ""){
        errores.push("Seleccione una especialidad");
    }

    if(fecha === ""){
        errores.push("Fecha de cita es obligatoria");
    }

    if(hora === ""){
        errores.push("Hora de cita es obligatoria");
    }

    if(motivo === ""){
        errores.push("Motivo de la consulta es obligatorio");
    } else if(motivo.length < 10){
        errores.push("Motivo debe tener mínimo 10 caracteres");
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
        edad,
        especialidad,
        fecha,
        hora,
        motivo,
        fechaRegistro: new Date().toLocaleString()
    };

    localStorage.setItem("reservaMedica", JSON.stringify(datos));

    // Redireccionar a exito.html
    window.location.href = "exito.html";
});