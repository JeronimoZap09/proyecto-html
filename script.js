let formulario = document.getElementById("formulario");

let modal = document.getElementById("modal");

let cerrarModal = document.getElementById("cerrarModal");

formulario.addEventListener("submit", function(event){

    event.preventDefault();

    let nombre = document.getElementById("nombre").value;
    let correo = document.getElementById("correo").value;
    let ciudad = document.getElementById("ciudad").value;
    let genero = document.getElementById("genero").value;
    let comentarios = document.getElementById("comentarios").value;

    if(nombre == "" || correo == "" || ciudad == "" || genero == "" || comentarios == ""){

        alert("Por favor complete todos los campos.");

        return;

    }

    if(correo.indexOf("@") == -1 || correo.indexOf(".") == -1){

        alert("Ingrese un correo electrónico válido.");

        return;

    }

    modal.style.display = "flex";

    formulario.reset();

});

cerrarModal.addEventListener("click", function(){

    modal.style.display = "none";

});