/**
 * RETO 7: Sumatorio Filtrado con Break y Continue
 * Resultado de Aprendizaje 2 (RA2) - Criterios b, f, h
 *
 * Objetivo:
 * Recorrer el intervalo [inicio, fin], saltar los pares con 'continue',
 * e interrumpir el bucle con 'break' si sumar el siguiente impar supera topeMaximo.
 */

"use strict";

// Variables de entrada:
let inicio = 1;
let fin = 20;
let topeMaximo = 50;

// Variables de salida:
let sumaImpares = 0;
let imparesSumados = 0;

for (let i = inicio; i <= fin; i++) {
  // 1. Saltar números pares con la sentencia continue
  if (i % 2 === 0) {
    continue;
  }

  // 2. Si la suma del siguiente impar sobrepasa el tope máximo, romper el bucle con break
  if (sumaImpares + i > topeMaximo) {
    break;
  }

  // 3. Acumular el impar e incrementar el contador
  sumaImpares += i;
  imparesSumados++;
}

// Verificación por consola:
console.log("Suma de Impares:", sumaImpares, "| Cantidad sumada:", imparesSumados);
