let listaUsuario = [];


function agregarUsuario() {

    let usuario = {
        nombre: document.getElementById("nombre").value,
        email: document.getElementById("email").value,
        edad: document.getElementById("edad").value
    }

    listaUsuario.push(usuario);

    let contenido = JSON.stringify(listaUsuario, null, 2);

    document.getElementById("resultados").textContent = contenido;


}

function descargarJSON() {

    alert("Descargando archivo JSON...");

    let contenido = JSON.stringify(listaUsuario, null, 2);

    let enlace = document.createElement("a");
    enlace.href = 'data:application/json;charset=utf-8,' + encodeURIComponent(contenido);
    enlace.download = "usuarios.json";
    enlace.click();
    
}

