/**
 * RETO 1: Validador de Tipos Primitivos y Valores Falsy Estricto
 * Resultado de Aprendizaje 2 (RA2) - Criterios b, c, d
 *
 * Objetivo:
 * Evaluar datoEntrada y asignar un booleano (true o false) a esValido.
 * - esValido es false si datoEntrada es estrictamente null, undefined o NaN.
 * - esValido es true si es 0, cualquier string (incluso ""), o booleano (true/false).
 */

"use strict";

// Variable de entrada para pruebas locales (modificable para probar distintos casos):
let datoEntrada = null;

// Variable de salida:
let esValido;

// Solución: Descartamos estrictamente null, undefined y NaN con operadores lógicos
esValido = !(datoEntrada === null || datoEntrada === undefined || Number.isNaN(datoEntrada));

// Verificación por consola:
console.log("¿El dato es válido?:", esValido);
