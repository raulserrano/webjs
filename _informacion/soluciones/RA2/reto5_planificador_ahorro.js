/**
 * RETO 5: Planificador de Ahorro con Bucle While
 * Resultado de Aprendizaje 2 (RA2) - Criterios b, f
 *
 * Objetivo:
 * Calcular la cantidad de meses necesarios para alcanzar o superar una meta
 * de ahorro financiero acumulando una aportación mensual constante con un bucle while.
 */

"use strict";

// Variables de entrada:
let metaAhorro = 800;
let ahorroMensual = 150;
let saldoActual = 200;

// Variables de salida:
let mesesNecesarios = 0;
let saldoFinal = saldoActual;

// Bucle while con condición indeterminada: se ejecuta mientras no se alcance la meta
while (saldoFinal < metaAhorro) {
  saldoFinal += ahorroMensual;
  mesesNecesarios++;
}

// Verificación por consola:
console.log("Meta:", metaAhorro, "| Meses:", mesesNecesarios, "| Saldo Final:", saldoFinal);
