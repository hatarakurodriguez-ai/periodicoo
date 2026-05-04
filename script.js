function toggleDarkMode() {
    document.body.classList.toggle("dark");
}
const noticias = [
    { titulo: "Nueva ley aprobada", categoria: "politica", contenido: "El gobierno aprobó una nueva ley..." },
    { titulo: "Equipo gana campeonato", categoria: "deportes", contenido: "Gran victoria en la final..." },
    { titulo: "Avance en inteligencia artificial", categoria: "tecnologia", contenido: "Nueva IA sorprende al mundo..." },
    { titulo: "Debate político nacional", categoria: "politica", contenido: "Se enfrentan candidatos..." }
];

function cargarNoticias(categoria) {
    const contenedor = document.getElementById("contenedor-noticias");
    contenedor.innerHTML = "";

    const filtradas = categoria === "todas"
        ? noticias
        : noticias.filter(n => n.categoria === categoria);

    filtradas.forEach(noticia => {
        const div = document.createElement("div");
        div.className = "article";
        div.innerHTML = `
            <h2>${noticia.titulo}</h2>
            <p>${noticia.contenido}</p>
        `;
        contenedor.appendChild(div);
    });

    cargarUltimas();
}

function cargarUltimas() {
    const lista = document.getElementById("ultimas");
    lista.innerHTML = "";

    noticias.slice(0, 3).forEach(n => {
        const li = document.createElement("li");
        li.textContent = n.titulo;
        lista.appendChild(li);
    });
}

// Cargar noticias al iniciar
cargarNoticias('todas');