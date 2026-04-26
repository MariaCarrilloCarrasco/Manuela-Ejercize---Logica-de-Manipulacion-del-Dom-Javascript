// Referencias a los botones y al contenedor
const inicioBtn = document.getElementById("inicioBtn");
const aboutBtn = document.getElementById("aboutBtn");
const fizzBtn = document.getElementById("fizzBtn");
const contenido = document.getElementById("contenido");

// ====== SECCIÓN INICIO ======
inicioBtn.addEventListener("click", () => {
  contenido.innerHTML = `
    <h2>Bienvenida</h2>
    <p>Haz clic en los botones "About Me" o "FizzBuzz" para ver más.</p>
  `;
});

// ====== SECCIÓN ABOUT ME ======
aboutBtn.addEventListener("click", () => {
  contenido.innerHTML = `
    <h1 style="font-size:22px;">Desarrolladora Web Full Stack y Social Developer que transforma la escucha activa en soluciones tecnológicas con propósito social.</h1>
    <p>Poseo una resiliencia natural para convertir desafíos en oportunidades, aportando una visión humana y de lealtad hacia el equipo. Mi enfoque combina creatividad constante con una energía positiva que fortalece la cohesión grupal y la confianza del cliente. Me comprometo a impulsar la innovación técnica siempre al servicio del bienestar de las personas.</p>
    <h2>Habilidades, competencias y servicios</h2>
    <p>Formación, coaching para la vida, consultoría de IT, Diseño Empático, Comunicación, Conocimiento del Sector, Formación y Desarrollo, Aptitudes de Supervisión, Toma de decisiones, Resolución de Conflictos y TICs.</p>
  `;
});

// ====== SECCIÓN FIZZBUZZ ======
fizzBtn.addEventListener("click", () => {
  contenido.innerHTML = `
    <h2>Ejercicio FizzBuzz 🧠</h2>
    <input id="numero" type="text" placeholder="Escribe un número">
    <button id="procesarBtn">Procesar</button>
    <div id="resultado"></div>
    <h3>Historial</h3>
    <div id="historial"></div>
  `;

  // Referencias internas del contenido FizzBuzz
  const input = document.getElementById("numero");
  const procesarBtn = document.getElementById("procesarBtn");
  const resultadoDiv = document.getElementById("resultado");
  const historialDiv = document.getElementById("historial");

  let historial = [];

  procesarBtn.addEventListener("click", () => {
    try {
      const valor = input.value.trim();
      if (valor === "" || isNaN(valor)) {
        throw new Error("Por favor, ingresa un número válido.");
      }

      const numero = Number(valor);
      let resultado = "";

      if (numero % 3 === 0 && numero % 5 === 0) {
        resultado = "FizzBuzz";
      } else if (numero % 3 === 0) {
        resultado = "Fizz";
      } else if (numero % 5 === 0) {
        resultado = "Buzz";
      } else {
        resultado = numero.toString();
      }

      const respuesta = {
        status: "success",
        message: "Número procesado correctamente",
        data: {
          number: numero,
          result: resultado
        }
      };

      resultadoDiv.textContent = `${respuesta.data.number}: ${respuesta.data.result}`;
      resultadoDiv.classList.remove("error");
      historial.push(respuesta.data);
      mostrarHistorial();

    } catch (error) {
      resultadoDiv.textContent = error.message;
      resultadoDiv.classList.add("error");
    }
  });

  function mostrarHistorial() {
    historialDiv.innerHTML = "";
    historial.forEach(item => {
      const p = document.createElement("p");
      p.textContent = `${item.number}: ${item.result}`;
      historialDiv.appendChild(p);
    });
  }
});
