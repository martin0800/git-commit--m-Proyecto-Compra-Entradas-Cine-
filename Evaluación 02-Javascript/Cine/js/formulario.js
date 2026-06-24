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
    let pelicula = document.getElementById("pelicula").value.trim();
    let cantidad = Number(document.getElementById("cantidad").value);
    let sala = document.getElementById("sala").value.trim();
    let pago = Sdocument.getElementById("pago").value.trim();

    // Validaciones
    if(nombre === ""){
        errores.push("Nombre del cliente es obligatorio");
    } else if(nombre.length < 3){
        errores.push("Nombre debe tener mínimo 3 caracteres");
    } else if(nombre.length > 100){
        errores.push("Nombre no puede exceder 100 caracteres");
    }

    if(pelicula === ""){
        errores.push("Seleccione una película");
    }

    if(cantidad < 1 || cantidad > 10 || !cantidad){
        errores.push("Cantidad de entradas debe estar entre 1 y 10");
    }

    if(sala === ""){
        errores.push("Seleccione un tipo de sala");
    }

    if(pago === ""){
        errores.push("Seleccione un método de pago");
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
        pelicula,
        cantidad,
        sala,
        pago,
        fecha: new Date().toLocaleString()
    };

    localStorage.setItem("compraCine", JSON.stringify(datos));

    // Redireccionar a exito.html
    window.location.href = "exito.html";
});