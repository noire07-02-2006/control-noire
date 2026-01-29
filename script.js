// Cambiar de pestaña
function abrirTab(nombreTab) {
    const vRegistro = document.getElementById('vista-registro');
    const vLista = document.getElementById('vista-lista');
    
    if(nombreTab === 'registro') {
        vRegistro.style.display = 'block';
        vLista.style.display = 'none';
    } else {
        vRegistro.style.display = 'none';
        vLista.style.display = 'block';
        mostrarLista();
    }
}

// Guardar en LocalStorage
function guardarInvitado() {
    const nombre = document.getElementById('nombre').value.trim();
    const dni = document.getElementById('dni').value.trim();
    const tipo = document.getElementById('tipo').value;

    if(nombre === "" || dni === "") {
        alert("Por favor, completá nombre y DNI.");
        return;
    }

    let lista = JSON.parse(localStorage.getItem('datosNoire')) || [];
    lista.push({ nombre, dni, tipo });
    localStorage.setItem('datosNoire', JSON.stringify(lista));

    alert("¡Registrado correctamente! Redirigiendo a la lista...");
    
    // Limpiar campos
    document.getElementById('nombre').value = "";
    document.getElementById('dni').value = "";
    
    abrirTab('lista');
}

// Dibujar la tabla
function mostrarLista() {
    const tabla = document.getElementById('cuerpoTabla');
    let lista = JSON.parse(localStorage.getItem('datosNoire')) || [];
    tabla.innerHTML = ""; 
    
    lista.forEach((persona, index) => {
        tabla.innerHTML += `
            <tr>
                <td>
                    <strong>${persona.nombre}</strong><br>
                    <small style="color:#8a2be2; font-size:0.7rem; font-weight:bold;">${persona.tipo}</small>
                </td>
                <td>${persona.dni}</td>
                <td style="text-align: right;">
                    <button onclick="editarPersona(${index})" style="background:none; border:none; color:#ffcc00; font-size:1.2rem; cursor:pointer; margin-right:12px;">✎</button>
                    <button onclick="borrarPersona(${index})" style="background:none; border:none; color:#ff4444; font-size:1.2rem; cursor:pointer;">✕</button>
                </td>
            </tr>
        `;
    });
}

// Editar una persona
function editarPersona(index) {
    let lista = JSON.parse(localStorage.getItem('datosNoire')) || [];
    const p = lista[index];

    const nuevoNombre = prompt("Editar Nombre:", p.nombre);
    const nuevoDni = prompt("Editar DNI:", p.dni);
    
    if (nuevoNombre !== null && nuevoDni !== null) {
        lista[index].nombre = nuevoNombre.trim();
        lista[index].dni = nuevoDni.trim();
        localStorage.setItem('datosNoire', JSON.stringify(lista));
        mostrarLista();
    }
}

// Borrar una persona
function borrarPersona(index) {
    let lista = JSON.parse(localStorage.getItem('datosNoire')) || [];
    if(confirm("¿Seguro que querés eliminar a " + lista[index].nombre + "?")) {
        lista.splice(index, 1);
        localStorage.setItem('datosNoire', JSON.stringify(lista));
        mostrarLista();
    }
}

// Buscador
function buscarInvitado() {
    let filtro = document.getElementById('buscador').value.toUpperCase();
    let filas = document.getElementById('cuerpoTabla').getElementsByTagName('tr');

    for (let i = 0; i < filas.length; i++) {
        let texto = filas[i].textContent || filas[i].innerText;
        filas[i].style.display = texto.toUpperCase().indexOf(filtro) > -1 ? "" : "none";
    }
}

// Borrar todo
function resetearLista() {
    if(confirm("¡CUIDADO! Se borrarán TODOS los nombres de la lista. ¿Continuar?")) {
        localStorage.removeItem('datosNoire');
        mostrarLista();
    }
}