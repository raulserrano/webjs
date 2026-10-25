/**
 * RETO 3: Clasificador Oficial de Calificaciones FP con Estructura Condicional
 * Resultado de Aprendizaje 2 (RA2) - Criterios b, e
 *
 * Objetivo:
 * Clasificar una nota numérica según los baremos oficiales de Formación Profesional
 * utilizando una estructura if / else if / else limpia y aplicando validación previa.
 */

"use strict";

// Variable de entrada (modificable para pruebas):
let nota = 7.5;

// Variable de salida:
let calificacion;

// 1. Validación de seguridad: descartar tipos no numéricos, NaN y valores fuera de rango [0, 10]
if (typeof nota !== "number" || Number.isNaN(nota) || nota < 0 || nota > 10) {
  calificacion = "Nota no válida";
} else if (nota < 5.0) {
  calificacion = "Insuficiente";
} else if (nota < 7.0) {
  calificacion = "Aprobado";
} else if (nota < 9.0) {
  calificacion = "Notable";
} else {
  calificacion = "Sobresaliente";
}

// Verificación por consola:
console.log("Nota:", nota, "-> Calificación:", calificacion);
