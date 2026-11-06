const entrada = document.getElementById("nota");
const lista = document.getElementById("lista");
let notas = JSON.parse(localStorage.getItem("notas-viejas") || "[]");

function guardar() {
  localStorage.setItem("notas-viejas", JSON.stringify(notas));
}

function pintar() {
  lista.innerHTML = notas
    .map(function (nota, indice) {
      return "<li>" + nota + ' <a href="#" data-borrar="' + indice + '">X</a></li>';
    })
    .join("");
}

document.getElementById("agregar").addEventListener("click", function () {
  notas.push(entrada.value);
  entrada.value = "";
  guardar();
  pintar();
});

document.getElementById("borrar").addEventListener("click", function (evento) {
  evento.preventDefault();
  notas = [];
  guardar();
  pintar();
});

lista.addEventListener("click", function (evento) {
  if (evento.target.matches("[data-borrar]")) {
    evento.preventDefault();
    notas.splice(Number(evento.target.dataset.borrar), 1);
    guardar();
    pintar();
  }
});

pintar();
