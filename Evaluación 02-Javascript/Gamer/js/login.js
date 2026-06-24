const usuarioCorrecto = "martin.castro";
const passwordCorrecta = "JS2026MC05";

document.getElementById("loginForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    let usuario = document.getElementById("usuario").value;
    let password = document.getElementById("password").value;
    let mensajeDiv = document.getElementById("mensaje");

    // Validar que ambos campos sean obligatorios
    if(usuario === "" || password === ""){
        mensajeDiv.textContent = "Todos los campos son obligatorios";
        mensajeDiv.style.display = "block";
        return;
    }

    // Validar credenciales
    if(usuario === usuarioCorrecto && password === passwordCorrecta){
        // Guardar sesión en localStorage
        localStorage.setItem("sesion", "activa");
        localStorage.setItem("usuario", usuario);

        // Redireccionar a formulario.html
        window.location.href = "formulario.html";

    }else{
        // Mostrar mensaje de error
        mensajeDiv.textContent = "Usuario o contraseña incorrectos";
        mensajeDiv.style.display = "block";
    }

});