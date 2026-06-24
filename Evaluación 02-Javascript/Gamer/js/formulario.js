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
    let nickname = document.getElementById("nickname").value.trim();
    let edad = Number(document.getElementById("edad").value);
    let juego = document.getElementById("juego").value.trim();
    let region = document.getElementById("region").value.trim();
    let equipo = document.getElementById("equipo").value.trim();

    // Validaciones
    if(nombre === ""){
        errores.push("Nombre del participante es obligatorio");
    } else if(nombre.length < 3){
        errores.push("Nombre debe tener mínimo 3 caracteres");
    } else if(nombre.length > 100){
        errores.push("Nombre no puede exceder 100 caracteres");
    }

    if(nickname === ""){
        errores.push("Nickname es obligatorio");
    } else if(nickname.length < 2){
        errores.push("Nickname debe tener mínimo 2 caracteres");
    }

    if(edad < 13 || edad > 120 || !edad){
        errores.push("Edad debe estar entre 13 y 120 años");
    }

    if(juego === ""){
        errores.push("Seleccione un juego");
    }

    if(region === ""){
        errores.push("Región es obligatoria");
    }

    if(equipo === ""){
        errores.push("Nombre del equipo es obligatorio");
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
        nickname,
        edad,
        juego,
        region,
        equipo,
        fecha: new Date().toLocaleString()
    };

    localStorage.setItem("inscripcionGamer", JSON.stringify(datos));

    // Redireccionar a exito.html
    window.location.href = "exito.html";
});