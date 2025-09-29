function agregarComentario() {
  const titulo = document.getElementById("titulo").value;
  const comentario = document.getElementById("comentario").value;
  const publicaciones = document.getElementById("publicaciones");
  const nuevo = document.createElement("div");
  nuevo.innerHTML = `<h4>${titulo}</h4><p>${comentario}</p>`;
  publicaciones.appendChild(nuevo);
}
function iniciarSimulacion() {
  document.getElementById("resultadoSimulador").innerText =
    "Sesión de simulación iniciada correctamente.";
}
function buscarRecurso() {
  const query = document.getElementById("query").value.toLowerCase();
  const resultados = document.getElementById("resultadosBusqueda");
  resultados.innerHTML = "";
  const recursos = ["manual", "video", "diagrama"];
  const encontrados = recursos.filter(r => r.includes(query));
  if (encontrados.length > 0) {
    encontrados.forEach(r => {
      resultados.innerHTML += `<p>Recurso encontrado: ${r}</p>`;
    });
  } else {
    resultados.innerHTML = "<p>No se encontraron recursos.</p>";
  }
}