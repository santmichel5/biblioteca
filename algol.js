let usuarios = [
  { usuario: "admin", pass: "1234", rol: "admin" },
  { usuario: "alan", pass: "0000", rol: "usuario" }
];

let libros = [
  { titulo: "Cien Años de Soledad", autor: "Gabriel García Márquez", editorial: "Sudamericana", anio: 1967, tematica: "Historia", cantidad: 3, estado: "Disponible" },
  { titulo: "It", autor: "Stephen King", editorial: "Viking", anio: 1986, tematica: "Terror", cantidad: 2, estado: "Disponible" }
];

let prestamos = [];
let usuarioActivo = null;

function mostrarSeccion(seccion) {
  document.querySelectorAll(".seccion").forEach(div => div.style.display = "none");
  document.getElementById(seccion).style.display = "block";
  if(seccion === "catalogo") mostrarLibros();
  if(seccion === "buscar") buscarLibro();
  if(seccion === "prestamos") mostrarPrestamos();
}

function login() {
  let user = document.getElementById("loginUser").value;
  let pass = document.getElementById("loginPass").value;
  let encontrado = usuarios.find(u => u.usuario === user && u.pass === pass);

  if(encontrado) {
    usuarioActivo = encontrado;
    document.getElementById("login").style.display = "none";
    document.getElementById("registro").style.display = "none";
    document.getElementById("app").style.display = "block";
    mostrarSeccion("catalogo");

    if(usuarioActivo.rol === "admin") {
      document.getElementById("admin-agregar").style.display = "inline";
      document.getElementById("admin-prestamos").style.display = "inline";
    }
  } else {
    alert("Usuario o contraseña incorrectos");
  }
}

function registrar() {
  let user = document.getElementById("newUser").value;
  let pass = document.getElementById("newPass").value;

  if(user && pass) {
    usuarios.push({ usuario: user, pass: pass, rol: "usuario" });
    alert("Usuario registrado con éxito");
    mostrarSeccion("login");
  } else {
    alert("Completa todos los campos");
  }
}

function cerrarSesion() {
  usuarioActivo = null;
  location.reload();
}

function mostrarLibros() {
  let tbody = document.querySelector("#tablaLibros tbody");
  tbody.innerHTML = "";
  libros.forEach(libro => {
    let accion = "";
    if(usuarioActivo.rol === "usuario" && libro.cantidad > 0) {
      accion = `<button onclick="solicitarPrestamo('${libro.titulo}')">Pedir préstamo</button>`;
    }
    tbody.innerHTML += `
      <tr>
        <td>${libro.titulo}</td>
        <td>${libro.autor}</td>
        <td>${libro.editorial}</td>
        <td>${libro.anio}</td>
        <td>${libro.tematica}</td>
        <td>${libro.cantidad}</td>
        <td>${libro.estado}</td>
        <td>${accion}</td>
      </tr>`;
  });
}

function agregarLibro() {
  let titulo = document.getElementById("titulo").value;
  let autor = document.getElementById("autor").value;
  let editorial = document.getElementById("editorial").value;
  let anio = document.getElementById("anio").value;
  let tematica = document.getElementById("tematica").value;
  let cantidad = parseInt(document.getElementById("cantidad").value);

  if(titulo && autor && editorial && anio && tematica && cantidad > 0) {
    libros.push({ titulo, autor, editorial, anio, tematica, cantidad, estado: "Disponible" });
    alert("Libro agregado con éxito");
    mostrarSeccion("catalogo");
  } else {
    alert("Completa todos los campos");
  }
}

function buscarLibro() {
  let filtro = document.getElementById("busqueda").value.toLowerCase();
  let tbody = document.querySelector("#tablaBusqueda tbody");
  tbody.innerHTML = "";
  libros.filter(libro =>
    libro.titulo.toLowerCase().includes(filtro) ||
    libro.autor.toLowerCase().includes(filtro)
  ).forEach(libro => {
    tbody.innerHTML += `
      <tr>
        <td>${libro.titulo}</td>
        <td>${libro.autor}</td>
        <td>${libro.editorial}</td>
        <td>${libro.anio}</td>
        <td>${libro.tematica}</td>
        <td>${libro.cantidad}</td>
        <td>${libro.estado}</td>
      </tr>`;
  });
}

function solicitarPrestamo(titulo) {
  prestamos.push({ titulo, usuario: usuarioActivo.usuario, aprobado: false });
  alert("Solicitud enviada, espera aprobación del administrador.");
}

function mostrarPrestamos() {
  let tbody = document.querySelector("#tablaPrestamos tbody");
  tbody.innerHTML = "";
  prestamos.forEach((p, i) => {
    let acciones = `
      <button onclick="aprobarPrestamo(${i})">Aprobar</button>
      <button onclick="rechazarPrestamo(${i})">Rechazar</button>`;
    tbody.innerHTML += `
      <tr>
        <td>${p.titulo}</td>
        <td>${p.usuario}</td>
        <td>${acciones}</td>
      </tr>`;
  });
}

function aprobarPrestamo(i) {
  let prestamo = prestamos[i];
  let libro = libros.find(l => l.titulo === prestamo.titulo);
  if(libro && libro.cantidad > 0) {
    libro.cantidad--;
    if(libro.cantidad === 0) libro.estado = "Agotado";
    prestamos[i].aprobado = true;
    alert("Préstamo aprobado");
    mostrarLibros();
    mostrarPrestamos();
  }
}

function rechazarPrestamo(i) {
  prestamos.splice(i, 1);
  alert("Préstamo rechazado");
  mostrarPrestamos();
}


