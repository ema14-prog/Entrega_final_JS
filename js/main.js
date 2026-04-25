
function Pregunta(id, texto, opciones, correcta) {
  this.id = id;
  this.texto = texto;
  this.opciones = opciones;
  this.correcta = correcta;
  this.respondida = false;
}


function Jugador(id, nombre) {
  this.id = id;
  this.nombre = nombre;
  this.puntaje = 0;
}


let preguntas = [];


let jugadores = JSON.parse(localStorage.getItem("jugadores")) || [
  new Jugador("j01", "vos"),
  new Jugador("j02", "juan"),
  new Jugador("j03", "maria"),
  new Jugador("j04", "pedro")
];


let indiceActual = 0;
let modoTriviaCompleta = false;
let jugadorPrincipal = "vos"; 


fetch("./data/preguntas.json")
  .then(res => res.json())
  .then(data => {
    preguntas = data.map(
      p => new Pregunta(p.id, p.texto, p.opciones, p.correcta)
    );
  });


function renderPregunta(p) {
  const divPregunta = document.getElementById("pregunta");
  const divOpciones = document.getElementById("opciones");
  const divResultado = document.getElementById("resultado");

  divPregunta.textContent = p.texto;
  divOpciones.innerHTML = "";
  divResultado.textContent = "";
  divResultado.className = "";

  p.opciones.forEach(op => {
    const btn = document.createElement("button");
    btn.textContent = op;
    btn.addEventListener("click", () => verificarRespuesta(p, op));
    divOpciones.appendChild(btn);
  });
}


function verificarRespuesta(p, respuesta) {
  const divResultado = document.getElementById("resultado");
  if (respuesta === p.correcta) {
    divResultado.textContent = "¡Correcta!";
    divResultado.className = "correcto";
    jugadores.find(j => j.nombre === jugadorPrincipal).puntaje += 3;
  } else {
    divResultado.textContent = "Incorrecta. La respuesta era: " + p.correcta;
    divResultado.className = "incorrecto";
    jugadores.find(j => j.nombre === jugadorPrincipal).puntaje--;
  }

 
  jugadores.forEach(j => {
    if (j.nombre !== jugadorPrincipal) {
      j.puntaje += Math.floor(Math.random() * 3) - 1;
    }
  });

  localStorage.setItem("jugadores", JSON.stringify(jugadores));
  renderRanking();

  const divOpciones = document.getElementById("opciones");
  divOpciones.innerHTML = "";

  if (modoTriviaCompleta) {
    const btnNext = document.createElement("button");
    btnNext.textContent = "Siguiente";
    btnNext.addEventListener("click", () => avanzarTrivia());
    divOpciones.appendChild(btnNext);
  }
}


function avanzarTrivia() {
  indiceActual++;
  if (indiceActual < preguntas.length) {
    renderPregunta(preguntas[indiceActual]);
  } else {
    jugadores.sort((a, b) => b.puntaje - a.puntaje);
    const posicion = jugadores.findIndex(j => j.nombre === jugadorPrincipal) + 1;
    Swal.fire({
      title: "Trivia finalizada",
      text: `Tu puntaje es ${jugadores.find(j => j.nombre === jugadorPrincipal).puntaje}. Quedaste en la posición ${posicion} del ranking.`,
      icon: "success",
      confirmButtonText: "Volver al menú"
    });
    modoTriviaCompleta = false;
  }
}


function renderRanking() {
  jugadores.sort((a, b) => b.puntaje - a.puntaje);
  const divRanking = document.getElementById("ranking");
  divRanking.innerHTML = "<h3>Ranking</h3>";
  jugadores.forEach((j, i) => {
    divRanking.innerHTML += `${i + 1}. ${j.nombre}: ${j.puntaje}<br>`;
  });
}


function mostrarRanking() {
  jugadores.sort((a, b) => b.puntaje - a.puntaje);
  let mensaje = "";
  jugadores.forEach((j, i) => {
    mensaje += `${i + 1}. ${j.nombre}: ${j.puntaje}\n`;
  });
  Swal.fire({
    title: "Ranking de jugadores",
    text: mensaje,
    icon: "info",
    confirmButtonText: "Cerrar"
  });
}

function resetPuntajes() {
  jugadores.forEach(j => (j.puntaje = 0));
  localStorage.setItem("jugadores", JSON.stringify(jugadores));
  renderRanking();
}

document.getElementById("btnJugar").addEventListener("click", () => {
  indiceActual = 0;
  modoTriviaCompleta = true;
  renderPregunta(preguntas[indiceActual]);
});

document.getElementById("btnAzar").addEventListener("click", () => {
  modoTriviaCompleta = false;
  const indice = Math.floor(Math.random() * preguntas.length);
  renderPregunta(preguntas[indice]);
});

document.getElementById("btnRanking").addEventListener("click", mostrarRanking);

document.getElementById("btnReset").addEventListener("click", resetPuntajes);


document.getElementById("btnStart").addEventListener("click", () => {
  const nombreInput = document.getElementById("nombreJugador").value.trim();
  if (nombreInput) {
    jugadorPrincipal = nombreInput;
    
    if (!jugadores.find(j => j.nombre === jugadorPrincipal)) {
      jugadores.push(new Jugador("j99", jugadorPrincipal));
    }
    localStorage.setItem("jugadores", JSON.stringify(jugadores));
    Swal.fire({
      title: "Bienvenido",
      text: `Jugador ${jugadorPrincipal} listo para jugar.`,
      icon: "success",
      confirmButtonText: "Comenzar"
    });
    renderRanking();
  }
});


renderRanking();