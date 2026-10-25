/**
 * SOLUCIÓN OFICIAL - RETO 5 (RA3)
 * Módulo: Desarrollo Web en Entorno Cliente (0612)
 * Criterios evaluados: RA3 (a - Objeto nativo String y RegExp)
 * Elementos JS permitidos: Variables, if-else, String.split, slice y concatenación.
 * SIN funciones de usuario ni objetos declarados por el usuario.
 */

// Variable de entrada:
let correoOriginal = "laura.garcia@murciaeduca.es";

// Variables de resultado:
let emailEnmascarado = "";
let dominioExtraido = "";

// 1. Separar usuario y dominio mediante split
const partes = correoOriginal.split("@");
const usuario = partes[0];
dominioExtraido = partes[1];

// 2. Enmascarar usuario según su longitud
let usuarioEnmascarado = "";
if (usuario.length <= 2) {
  usuarioEnmascarado = usuario.slice(0, 1) + "***";
} else {
  usuarioEnmascarado = usuario.slice(0, 2) + "***";
}

// 3. Componer dirección final anonimizada
emailEnmascarado = usuarioEnmascarado + "@" + dominioExtraido;

console.log("Email enmascarado:", emailEnmascarado);
console.log("Dominio extraído:", dominioExtraido);
