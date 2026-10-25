/**
 * SOLUCIÓN OFICIAL - RETO 6 (RA3)
 * Módulo: Desarrollo Web en Entorno Cliente (0612)
 * Criterios evaluados: RA3 (a, g - Objeto nativo JSON y manejo de excepciones)
 * Elementos JS permitidos: Variables, try-catch, typeof, JSON.parse y JSON.stringify.
 * SIN funciones de usuario ni objetos declarados por el usuario.
 */

// Variable de entrada:
let cadenaJson = "150.75";

// Variables de resultado:
let esJsonValido = false;
let valorDeserializado = null;
let tipoDatoDetectado = "";
let cadenaReserializada = "";

// Intentar deserializar mediante bloque try / catch
try {
  valorDeserializado = JSON.parse(cadenaJson);
  esJsonValido = true;
  tipoDatoDetectado = typeof valorDeserializado;
  cadenaReserializada = JSON.stringify(valorDeserializado);
} catch (error) {
  esJsonValido = false;
  valorDeserializado = null;
  tipoDatoDetectado = "error";
  cadenaReserializada = "";
}

console.log("¿Es JSON válido?:", esJsonValido);
console.log("Valor deserializado:", valorDeserializado, "| Tipo:", tipoDatoDetectado);
console.log("Cadena reserializada:", cadenaReserializada);
