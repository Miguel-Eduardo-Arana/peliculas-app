"use strict";
// Define los tipos de enumeración (o "enum")
console.log("Hola desde TypeScript");
// Genero de Película
var Genero;
(function (Genero) {
    Genero["Accion"] = "Acci\u00F3n";
    Genero["CienciaFiccion"] = "Ciencia Ficci\u00F3n";
    Genero["Comedia"] = "Comedia";
    Genero["Drama"] = "Drama";
    Genero["Terror"] = "Terror";
    Genero["Animacion"] = "Animaci\u00F3n";
    Genero["Documental"] = "Documental";
    Genero["Musical"] = "Musical";
    Genero["Thriller"] = "Thriller";
    Genero["Fantasia"] = "Fantas\u00EDa";
})(Genero || (Genero = {}));
// País de Origen
var Pais;
(function (Pais) {
    Pais["Venezuela"] = "Venezuela";
    Pais["EstadosUnidos"] = "Estados Unidos";
    Pais["Francia"] = "Francia";
    Pais["Japon"] = "Jap\u00F3n";
    Pais["Mexico"] = "M\u00E9xico";
    Pais["Espana"] = "Espa\u00F1a";
    Pais["ReinoUnido"] = "Reino Unido";
    Pais["Alemania"] = "Alemania";
    Pais["Italia"] = "Italia";
    Pais["China"] = "China";
    Pais["CoreaDelSur"] = "Corea del Sur";
    Pais["Brasil"] = "Brasil";
    Pais["Canada"] = "Canad\u00E1";
})(Pais || (Pais = {}));
// Lista expandida de películas
const peliculas = [
    // --- Películas Iniciales ---
    { titulo: "El Libertador", genero: Genero.Drama, pais: Pais.Venezuela },
    { titulo: "Avengers", genero: Genero.CienciaFiccion, pais: Pais.EstadosUnidos },
    { titulo: "Amélie", genero: Genero.Comedia, pais: Pais.Francia },
    { titulo: "Akira", genero: Genero.CienciaFiccion, pais: Pais.Japon },
    { titulo: "Roma", genero: Genero.Drama, pais: Pais.Mexico },
    // --- Expansión (45 adicionales) ---
    // **Películas de Estados Unidos**
    { titulo: "Pulp Fiction", genero: Genero.Thriller, pais: Pais.EstadosUnidos },
    { titulo: "El Padrino", genero: Genero.Drama, pais: Pais.EstadosUnidos },
    { titulo: "Titanic", genero: Genero.Drama, pais: Pais.EstadosUnidos },
    { titulo: "Interestelar", genero: Genero.CienciaFiccion, pais: Pais.EstadosUnidos },
    { titulo: "Mad Max: Furia en el Camino", genero: Genero.Accion, pais: Pais.EstadosUnidos },
    { titulo: "Forrest Gump", genero: Genero.Drama, pais: Pais.EstadosUnidos },
    { titulo: "Blade Runner", genero: Genero.CienciaFiccion, pais: Pais.EstadosUnidos },
    { titulo: "El Rey León", genero: Genero.Animacion, pais: Pais.EstadosUnidos },
    { titulo: "Origen", genero: Genero.CienciaFiccion, pais: Pais.EstadosUnidos },
    { titulo: "Parasite (Aunque es Corea del Sur, a veces se clasifica por distribución)", genero: Genero.Thriller, pais: Pais.CoreaDelSur },
    // **Películas de América Latina (México, Venezuela, Brasil)**
    { titulo: "Amores Perros", genero: Genero.Drama, pais: Pais.Mexico },
    { titulo: "Y tu mamá también", genero: Genero.Drama, pais: Pais.Mexico },
    { titulo: "Simon", genero: Genero.Drama, pais: Pais.Venezuela },
    { titulo: "Dios y el Diablo en la Tierra del Sol", genero: Genero.Drama, pais: Pais.Brasil },
    { titulo: "Ciudad de Dios", genero: Genero.Drama, pais: Pais.Brasil },
    // **Películas de Europa (España, Francia, Reino Unido, Italia, Alemania)**
    { titulo: "El Laberinto del Fauno", genero: Genero.Fantasia, pais: Pais.Espana },
    { titulo: "Hable con Ella", genero: Genero.Drama, pais: Pais.Espana },
    { titulo: "La Vida es Bella", genero: Genero.Drama, pais: Pais.Italia },
    { titulo: "Cinema Paradiso", genero: Genero.Drama, pais: Pais.Italia },
    { titulo: "El Gran Dictador", genero: Genero.Comedia, pais: Pais.ReinoUnido },
    { titulo: "El Discurso del Rey", genero: Genero.Drama, pais: Pais.ReinoUnido },
    { titulo: "Las Reglas del Juego", genero: Genero.Drama, pais: Pais.Francia },
    { titulo: "M, el Vampiro de Düsseldorf", genero: Genero.Thriller, pais: Pais.Alemania },
    { titulo: "Corre Lola Corre", genero: Genero.Accion, pais: Pais.Alemania },
    // **Películas de Asia (Japón, China, Corea del Sur)**
    { titulo: "El Viaje de Chihiro", genero: Genero.Animacion, pais: Pais.Japon },
    { titulo: "Los Siete Samuráis", genero: Genero.Accion, pais: Pais.Japon },
    { titulo: "Tren a Busan", genero: Genero.Terror, pais: Pais.CoreaDelSur },
    { titulo: "Oldboy", genero: Genero.Accion, pais: Pais.CoreaDelSur },
    { titulo: "Tigre y Dragón", genero: Genero.Accion, pais: Pais.China },
    { titulo: "Hero", genero: Genero.Accion, pais: Pais.China },
    // **Más Variedad de Géneros y Países**
    { titulo: "Volver al Futuro", genero: Genero.CienciaFiccion, pais: Pais.EstadosUnidos },
    { titulo: "Psicosis", genero: Genero.Terror, pais: Pais.EstadosUnidos },
    { titulo: "El Resplandor", genero: Genero.Terror, pais: Pais.EstadosUnidos },
    { titulo: "Whiplash", genero: Genero.Drama, pais: Pais.EstadosUnidos },
    { titulo: "Rocky", genero: Genero.Drama, pais: Pais.EstadosUnidos },
    { titulo: "Babel", genero: Genero.Drama, pais: Pais.EstadosUnidos },
    { titulo: "Kill Bill", genero: Genero.Accion, pais: Pais.EstadosUnidos },
    { titulo: "Taxi Driver", genero: Genero.Drama, pais: Pais.EstadosUnidos },
    { titulo: "La La Land", genero: Genero.Musical, pais: Pais.EstadosUnidos },
    { titulo: "Dunkerque", genero: Genero.Drama, pais: Pais.ReinoUnido },
    { titulo: "El Secreto de Sus Ojos", genero: Genero.Thriller, pais: Pais.Espana }, // Aunque es Argentina/España, la lista de enum es limitada.
    { titulo: "El Pianista", genero: Genero.Drama, pais: Pais.Francia },
    { titulo: "Seven", genero: Genero.Thriller, pais: Pais.EstadosUnidos },
    { titulo: "La Matanza de Texas", genero: Genero.Terror, pais: Pais.EstadosUnidos },
    { titulo: "Snatch: Cerdos y Diamantes", genero: Genero.Comedia, pais: Pais.ReinoUnido },
    { titulo: "Big Fish", genero: Genero.Fantasia, pais: Pais.EstadosUnidos }
];
window.onload = () => {
    const contenedor = document.getElementById("peliculas");
    if (!contenedor) {
        console.error("No se encontró el contenedor #peliculas");
        return;
    }
    peliculas.forEach((pelicula) => {
        const div = document.createElement("div");
        div.className = "pelicula";
        div.innerHTML = `
      <strong>${pelicula.titulo}</strong><br>
      Género: ${pelicula.genero}<br>
      País: ${pelicula.pais}
    `;
        contenedor.appendChild(div);
    });
    console.log("Películas renderizadas en el DOM");
};
//# sourceMappingURL=app.js.map