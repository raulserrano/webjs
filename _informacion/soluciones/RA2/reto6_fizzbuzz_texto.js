/**
 * RETO 6: Secuencia Numérica FizzBuzz en Formato Texto con Bucle For
 * Resultado de Aprendizaje 2 (RA2) - Criterios b, d, f
 *
 * Objetivo:
 * Construir una cadena de texto con la secuencia FizzBuzz desde 1 hasta limite,
 * separando cada elemento por coma y espacio, sin arrays ni funciones avanzadas.
 */

"use strict";

// Variable de entrada (límite superior de la secuencia):
let limite = 15;

// Variable de salida:
let resultadoFizzBuzz = "";

// Bucle for determinado desde 1 hasta limite (inclusive)
for (let i = 1; i <= limite; i++) {
  let valor = "";

  // Comprobar primero si es divisible simultáneamente por 3 y 5
  if (i % 3 === 0 && i % 5 === 0) {
    valor = "FizzBuzz";
  } else if (i % 3 === 0) {
    valor = "Fizz";
  } else if (i % 5 === 0) {
    valor = "Buzz";
  } else {
    valor = String(i);
  }

  // Concatenación: el primer elemento no lleva coma delante
  if (i === 1) {
    resultadoFizzBuzz = valor;
  } else {
    resultadoFizzBuzz += ", " + valor;
  }
}

// Verificación por consola:
console.log("Secuencia FizzBuzz:", resultadoFizzBuzz);
