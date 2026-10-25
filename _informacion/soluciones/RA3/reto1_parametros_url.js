/**
 * SOLUCIÓN OFICIAL - RETO 1 (RA3)
 * Módulo: Desarrollo Web en Entorno Cliente (0612)
 * Criterios evaluados: RA3 (b, c - BOM location y URLSearchParams)
 * Elementos JS permitidos: Variables, operadores, control de flujo y objetos predefinidos (URLSearchParams).
 * SIN funciones de usuario ni objetos declarados por el usuario.
 */

// Variables de entrada:
let cadenaQuery = "?modulo=0612&ciclo=DAW&curso=2";
let parametroBuscado = "ciclo";

// Variables de resultado:
let existeParametro = false;
let valorParametro = "";
let totalParametros = 0;

// Instanciar URLSearchParams a partir de la query string
const params = new URLSearchParams(cadenaQuery);

// Comprobar existencia y obtener valor
existeParametro = params.has(parametroBuscado);
valorParametro = params.get(parametroBuscado) || "";

// Contar parámetros iterando sobre las claves devueltas
totalParametros = 0;
for (const clave of params.keys()) {
  totalParametros++;
}

console.log("¿Existe parámetro?:", existeParametro);
console.log("Valor:", valorParametro);
console.log("Total parámetros:", totalParametros);
