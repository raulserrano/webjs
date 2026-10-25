/**
 * SOLUCIÓN OFICIAL - RETO 8 (RA3)
 * Módulo: Desarrollo Web en Entorno Cliente (0612)
 * Criterios evaluados: RA3 (b, c - BOM Screen, Location, Navigator)
 * Elementos JS permitidos: Variables, if-else, String.slice, template literals y operadores.
 * SIN funciones de usuario ni objetos declarados por el usuario.
 */

// Variables de entrada:
let anchoPantalla = 1920;
let altoPantalla = 1080;
let idiomaNavegador = "es-ES";
let esConexionSegura = true;

// Variables de resultado:
let tipoDispositivo = "";
let resolucionPantalla = "";
let orientacionPantalla = "";
let idiomaPrincipal = "";
let protocoloSeguro = "";
let puntuacionModernidad = 0;

// 1. Clasificación del dispositivo según ancho
if (anchoPantalla < 768) {
  tipoDispositivo = "movil";
} else if (anchoPantalla < 1024) {
  tipoDispositivo = "tablet";
} else {
  tipoDispositivo = "escritorio";
}

// 2. Resolución y orientación
resolucionPantalla = anchoPantalla + "x" + altoPantalla;
orientacionPantalla = (anchoPantalla >= altoPantalla) ? "horizontal" : "vertical";

// 3. Idioma principal y protocolo
idiomaPrincipal = idiomaNavegador.slice(0, 2).toLowerCase();
protocoloSeguro = esConexionSegura ? "https:" : "http:";

// 4. Cálculo de puntuación de modernidad
puntuacionModernidad = 50;
if (esConexionSegura) {
  puntuacionModernidad += 25;
}
if (anchoPantalla >= 1920) {
  puntuacionModernidad += 15;
}
if (idiomaNavegador.includes("-")) {
  puntuacionModernidad += 10;
}

console.log("Dispositivo:", tipoDispositivo, "| Resolución:", resolucionPantalla);
console.log("Orientación:", orientacionPantalla, "| Idioma:", idiomaPrincipal);
console.log("Protocolo:", protocoloSeguro, "| Puntuación:", puntuacionModernidad);
