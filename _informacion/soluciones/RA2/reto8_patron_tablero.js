/**
 * RETO 8 (Mini-Proyecto): Generador de Patrón de Tablero con Bucles Anidados
 * Resultado de Aprendizaje 2 (RA2) - Criterios b, f, h
 *
 * Objetivo:
 * Construir una cuadrícula de caracteres bidimensional alternando '*' y '.'
 * mediante dos bucles for anidados, separando filas con salto de línea.
 */

"use strict";

// Dimensiones de entrada para la cuadrícula:
let filas = 4;
let columnas = 4;

// Variable de salida:
let patronTablero = "";

// Bucle exterior para recorrer las filas (f)
for (let f = 0; f < filas; f++) {
  // Bucle interior para recorrer las columnas (c)
  for (let c = 0; c < columnas; c++) {
    // Si la suma de coordenadas (f + c) es par, colocamos asterisco; si es impar, punto
    if ((f + c) % 2 === 0) {
      patronTablero += "*";
    } else {
      patronTablero += ".";
    }
  }

  // Añadir salto de línea al final de cada fila, excepto en la última fila
  if (f < filas - 1) {
    patronTablero += "\n";
  }
}

// Verificación por consola:
console.log("Patrón generado:\n" + patronTablero);
