/**
 * SOLUCIÓN OFICIAL - RETO 4 (RA3)
 * Módulo: Desarrollo Web en Entorno Cliente (0612)
 * Criterios evaluados: RA3 (a, h - Expresiones regulares RegExp y String)
 * Elementos JS permitidos: Variables, if-else, RegExp y String.slice().
 * SIN funciones de usuario ni objetos declarados por el usuario.
 */

// Variable de entrada:
let codigoPostal = "30008";

// Variables de resultado:
let esValido = false;
let codigoProvincia = "";
let esMurcia = false;

// 1. Expresión regular para 5 dígitos con provincias del 01 al 52
const regexCP = /^(0[1-9]|[1-4][0-9]|5[0-2])\d{3}$/;
esValido = regexCP.test(codigoPostal);

// 2. Extracción de provincia y comprobación
if (esValido) {
  codigoProvincia = codigoPostal.slice(0, 2);
  esMurcia = (codigoProvincia === "30");
} else {
  codigoProvincia = "";
  esMurcia = false;
}

console.log("¿Es válido?:", esValido);
console.log("Código de provincia:", codigoProvincia, "| ¿Es Murcia?:", esMurcia);
