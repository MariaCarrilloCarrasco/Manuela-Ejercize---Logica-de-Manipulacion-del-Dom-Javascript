// Obtenemos los botones y el contenedor
const aboutBtn = document.getElementById("aboutBtn");
const inicioBtn = document.getElementById("inicioBtn");
const contenido = document.getElementById("contenido");
// Cuando el usuario hace clic en "About Me"
aboutBtn.addEventListener("click", () => {
    contenido.innerHTML = `
        <h1>Desarrolladora Web Full Stack y Social Developer que transforma la escucha activa en soluciones tecnológicas con propósito social.</h1>
        <p>Poseo una resiliencia natural para convertir desafíos en oportunidades, aportando una visión humana y de lealtad hacia el equipo. Mi enfoque combina creatividad constante con una energía positiva que fortalece la cohesión grupal y la confianza del cliente. Me comprometo a impulsar la innovación técnica siempre al servicio del bienestar de las personas.</p>
        <h2>Habilidades, competencias y servicios</h2>
        <p>Formación, coaching para la vida, consultoría de IT, Diseño Empático, Comunicación, Conocimiento del Sector, Formación y Desarrollo, Aptitudes de Supervisión, Toma de decisiones, Resolución de Conflictos y TICs.</p>
    `;
});
// Cuando el usuario hace clic en "Inicio"
inicioBtn.addEventListener("click", () => {
    contenido.innerHTML = `
        <h2>Bienvenida</h2>
        <p>Haz clic en "About Me" para conocer más sobre mí.</p>
    `;
});
