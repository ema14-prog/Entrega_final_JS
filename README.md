# 🎮 Proyecto Final - Trivia Millonaria

Este proyecto corresponde a la **entrega final del curso de JavaScript (Coderhouse - Comisión 96015)**.  
Se trata de un **simulador interactivo** en forma de trivia sobre River Plate, desarrollado con **HTML, CSS y JavaScript**, que utiliza **JSON**, **DOM dinámico**, **eventos**, **LocalStorage** y la librería externa **SweetAlert2** para la interacción con el usuario.

---

## 📂 Estructura del proyecto

ProyectoFinal-Rinaldi/
│
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── data/
│   └── preguntas.json
├── img/
│   └── favicon.ico
└── README.md

## 🚀 Funcionalidades

- **Formulario inicial**: el jugador ingresa su nombre (precargado con "vos").  
- **Menú principal** con botones para:
  - Jugar la trivia completa.
  - Responder una pregunta al azar.
  - Ver el ranking de puntajes.
  - Reiniciar la partida.

- **Trivia completa**:
  - Se muestran las preguntas una por una.
  - Feedback inmediato: cada respuesta indica si fue correcta o incorrecta.
  - Al finalizar, aparece un mensaje con el puntaje y la posición en el ranking (SweetAlert2).

- **Pregunta al azar**:
  - Permite responder una sola pregunta sin finalizar la trivia completa.
  - Actualiza puntajes y ranking, pero no muestra el mensaje final.

- **Ranking**:
  - Se renderiza en pantalla y también se muestra en un modal con SweetAlert2.
  - Los puntajes se ordenan automáticamente de mayor a menor.

- **Persistencia con LocalStorage**:
  - Los puntajes de los jugadores se guardan y se mantienen entre sesiones.

- **Datos remotos (JSON)**:
  - Las preguntas se cargan desde el archivo `preguntas.json` mediante `fetch`.

- **Estilos visuales**:
  - Botones estilizados con hover.
  - Feedback visual: respuestas correctas en verde, incorrectas en rojo.
  - Formulario inicial con diseño consistente.

---

## 🛠️ Tecnologías utilizadas

- **HTML5** para la estructura.
- **CSS3** para los estilos y feedback visual.
- **JavaScript (ES6)** para la lógica, manejo del DOM, eventos y LocalStorage.
- **SweetAlert2** para los mensajes interactivos.
- **JSON** para simular datos remotos.

---

## 📸 Capturas (opcional)

Podés agregar imágenes del proyecto en ejecución para mostrar cómo se ve la trivia:

```markdown
![Trivia Millonaria](./img/captura.png)

📌 Autor
Emanuel Rinaldi  
Comisión 96015 - Curso de JavaScript (Coderhouse)