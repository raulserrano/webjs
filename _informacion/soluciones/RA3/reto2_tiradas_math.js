/**
 * SOLUCIÓN OFICIAL - RETO 2 (RA3)
 * Módulo: Desarrollo Web en Entorno Cliente (0612)
 * Criterios evaluados: RA3 (a - Objeto nativo Math y conversiones con Number)
 * Elementos JS permitidos: Variables, bucles for, operadores y Math.
 * SIN funciones de usuario, objetos de usuario ni arrays.
 */

// Variables de entrada:
let limiteMin = 1;
let limiteMax = 6;
let cantidadTiradas = 5;

// Variables de resultado:
let sumaTotal = 0;
let mediaAritmetica = 0;
let valorMinimo = 0;
let valorMaximo = 0;

if (cantidadTiradas <= 0) {
  sumaTotal = 0;
  mediaAritmetica = 0;
  valorMinimo = 0;
  valorMaximo = 0;
} else {
  sumaTotal = 0;
  valorMinimo = limiteMax;
  valorMaximo = limiteMin;

  for (let i = 0; i < cantidadTiradas; i++) {
    // Generación de entero en rango cerrado [limiteMin, limiteMax]
    const tirada = Math.floor(Math.random() * (limiteMax - limiteMin + 1)) + limiteMin;
    sumaTotal += tirada;
    valorMinimo = Math.min(valorMinimo, tirada);
    valorMaximo = Math.max(valorMaximo, tirada);
  }

  mediaAritmetica = Number((sumaTotal / cantidadTiradas).toFixed(2));
}

console.log("Suma Total:", sumaTotal, "| Media:", mediaAritmetica);
console.log("Mínimo:", valorMinimo, "| Máximo:", valorMaximo);
