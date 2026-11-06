const formulario = document.getElementById("formulario");
const entrada = document.getElementById("nota");
const contador = document.getElementById("contador");
const botonAgregar = document.getElementById("agregar");
const mensajeFormulario = document.getElementById("mensaje-formulario");
const mensajeLista = document.getElementById("mensaje-lista");
const listaNotas = document.getElementById("lista-notas");
const vacio = document.getElementById("vacio");
const resumen = document.getElementById("resumen");
const deshacer = document.getElementById("deshacer");
const verTodas = document.getElementById("ver-todas");
const borrarTodo = document.getElementById("borrar-todo");

const CLAVE_ALMACENAMIENTO = "notas-lab11";
const MAX_VISIBLES = 7;
const DURACION_DESHACER = 8000;

let notas = cargarNotas();
let mostrarTodas = false;
let ultimaAccion = null;
let temporizadorDeshacer = null;

function crearId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }
  return String(Date.now()) + "-" + String(Math.random()).slice(2);
}

function cargarNotas() {
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE_ALMACENAMIENTO) || "[]");
    if (!Array.isArray(datos)) return [];
    return datos.filter(function (nota) {
      return nota && typeof nota.id === "string" &&
        typeof nota.texto === "string" && typeof nota.fecha === "number";
    });
  } catch (error) {
    return [];
  }
}

function guardarNotas() {
  try {
    localStorage.setItem(CLAVE_ALMACENAMIENTO, JSON.stringify(notas));
  } catch (error) {
    mostrarMensaje(mensajeLista, "No se pudieron guardar los cambios en este navegador.", "error");
  }
}

function mostrarMensaje(elemento, texto, tipo) {
  elemento.textContent = texto;
  elemento.className = "mensaje " + (tipo || "info");
}

function mismoDia(a, b) {
  return a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();
}

function etiquetaFecha(marcaTiempo) {
  const fecha = new Date(marcaTiempo);
  const hoy = new Date();
  const ayer = new Date();
  ayer.setDate(hoy.getDate() - 1);

  if (mismoDia(fecha, hoy)) return "Hoy";
  if (mismoDia(fecha, ayer)) return "Ayer";
  return fecha.toLocaleDateString("es-PE", { day: "2-digit", month: "long", year: "numeric" });
}

function horaFecha(marcaTiempo) {
  return new Date(marcaTiempo).toLocaleTimeString("es-PE", {
    hour: "2-digit",
    minute: "2-digit"
  });
}

function crearElementoNota(nota) {
  const articulo = document.createElement("article");
  articulo.className = "nota";

  const texto = document.createElement("p");
  texto.className = "nota-texto";
  texto.textContent = nota.texto;

  const meta = document.createElement("div");
  meta.className = "nota-meta";

  const hora = document.createElement("time");
  hora.dateTime = new Date(nota.fecha).toISOString();
  hora.textContent = horaFecha(nota.fecha);

  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "boton-eliminar";
  boton.dataset.eliminar = nota.id;
  boton.textContent = "Eliminar";
  boton.setAttribute("aria-label", "Eliminar nota: " + nota.texto.slice(0, 60));

  meta.append(hora, boton);
  articulo.append(texto, meta);
  return articulo;
}

function renderizar() {
  if (notas.length <= MAX_VISIBLES) mostrarTodas = false;

  const ordenadas = notas.slice().sort(function (a, b) { return b.fecha - a.fecha; });
  const visibles = mostrarTodas ? ordenadas : ordenadas.slice(0, MAX_VISIBLES);

  listaNotas.replaceChildren();
  vacio.hidden = notas.length > 0;

  let grupoActual = "";
  visibles.forEach(function (nota) {
    const grupo = etiquetaFecha(nota.fecha);
    if (grupo !== grupoActual) {
      const tituloGrupo = document.createElement("h3");
      tituloGrupo.className = "grupo-fecha";
      tituloGrupo.textContent = grupo;
      listaNotas.append(tituloGrupo);
      grupoActual = grupo;
    }
    listaNotas.append(crearElementoNota(nota));
  });

  resumen.textContent = notas.length === 0
    ? "0 notas guardadas"
    : notas.length + (notas.length === 1 ? " nota guardada" : " notas guardadas");

  verTodas.hidden = notas.length <= MAX_VISIBLES;
  verTodas.textContent = mostrarTodas
    ? "Mostrar solo las " + MAX_VISIBLES + " más recientes"
    : "Ver todas las notas (" + notas.length + ")";
}

function actualizarBoton() {
  const texto = entrada.value.trim();
  botonAgregar.disabled = texto.length === 0;
  contador.textContent = entrada.value.length + "/280";
}

function mostrarDeshacer() {
  window.clearTimeout(temporizadorDeshacer);
  deshacer.hidden = false;
  temporizadorDeshacer = window.setTimeout(function () {
    deshacer.hidden = true;
    ultimaAccion = null;
  }, DURACION_DESHACER);
}

function ocultarDeshacer() {
  window.clearTimeout(temporizadorDeshacer);
  deshacer.hidden = true;
  ultimaAccion = null;
}

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  const texto = entrada.value.trim();

  if (texto.length === 0) {
    entrada.focus();
    return;
  }

  notas.push({ id: crearId(), texto: texto, fecha: Date.now() });
  guardarNotas();
  mostrarTodas = false;
  formulario.reset();
  actualizarBoton();
  renderizar();
  mostrarMensaje(mensajeFormulario, "Nota agregada correctamente.", "exito");
  entrada.focus();
});

entrada.addEventListener("input", actualizarBoton);

listaNotas.addEventListener("click", function (evento) {
  const boton = evento.target.closest("button[data-eliminar]");
  if (!boton) return;

  const indice = notas.findIndex(function (nota) {
    return nota.id === boton.dataset.eliminar;
  });
  if (indice === -1) return;

  const notaEliminada = notas.splice(indice, 1)[0];
  ultimaAccion = { tipo: "eliminar", nota: notaEliminada, indice: indice };
  guardarNotas();
  renderizar();
  mostrarMensaje(mensajeLista, "Nota eliminada. Puedes deshacerlo.", "info");
  mostrarDeshacer();
});

deshacer.addEventListener("click", function () {
  if (!ultimaAccion) return;

  if (ultimaAccion.tipo === "eliminar") {
    const posicion = Math.min(ultimaAccion.indice, notas.length);
    notas.splice(posicion, 0, ultimaAccion.nota);
    mostrarMensaje(mensajeLista, "Nota restaurada.", "exito");
  } else if (ultimaAccion.tipo === "borrarTodo") {
    notas = ultimaAccion.notas;
    mostrarMensaje(mensajeLista, "Todas las notas fueron restauradas.", "exito");
  }

  guardarNotas();
  renderizar();
  ocultarDeshacer();
});

borrarTodo.addEventListener("click", function () {
  if (notas.length === 0) {
    mostrarMensaje(mensajeLista, "No hay notas para borrar.", "info");
    return;
  }

  const confirmado = window.confirm(
    "¿Seguro que quieres borrar las " + notas.length + " notas? Esta acción se puede deshacer."
  );
  if (!confirmado) {
    mostrarMensaje(mensajeLista, "Acción cancelada. Tus notas siguen ahí.", "info");
    return;
  }

  ultimaAccion = { tipo: "borrarTodo", notas: notas.slice() };
  notas = [];
  mostrarTodas = false;
  guardarNotas();
  renderizar();
  mostrarMensaje(mensajeLista, "Todas las notas fueron eliminadas. Puedes deshacerlo.", "info");
  mostrarDeshacer();
});

verTodas.addEventListener("click", function () {
  mostrarTodas = !mostrarTodas;
  renderizar();
});

actualizarBoton();
renderizar();
