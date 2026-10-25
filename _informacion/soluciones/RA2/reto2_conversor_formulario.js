/**
 * RETO 2: Conversor de Entradas de Formulario y Cálculo de Total
 * Resultado de Aprendizaje 2 (RA2) - Criterios b, d, e
 *
 * Objetivo:
 * Convertir cadenas numéricas procedentes de formularios a tipo Number,
 * validar que no sean NaN ni números negativos, y calcular el total con descuento.
 */

"use strict";

// Variables de entrada que simulan valores recibidos de un formulario HTML:
let precioTexto = "25.50";
let unidadesTexto = "4";
let descuentoPorcentajeTexto = "10";

// Variables de salida:
let totalFinal;
let estadoOperacion;

// 1. Conversión explícita de texto a número con Number()
const precio = Number(precioTexto);
const unidades = Number(unidadesTexto);
const descuentoPorcentaje = Number(descuentoPorcentajeTexto);

// 2. Validación con Number.isNaN() y comprobación de valores positivos
const datosInvalidos = Number.isNaN(precio) || precio < 0 ||
                       Number.isNaN(unidades) || unidades < 0 ||
                       Number.isNaN(descuentoPorcentaje) || descuentoPorcentaje < 0;

if (datosInvalidos) {
  totalFinal = null;
  estadoOperacion = "ERROR_DATOS";
} else {
  // 3. Cálculo de importes y aplicación de descuento porcentual
  const subtotal = precio * unidades;
  const descuento = subtotal * (descuentoPorcentaje / 100);
  totalFinal = subtotal - descuento;
  estadoOperacion = "CORRECTO";
}

// Verificación por consola:
console.log("Estado:", estadoOperacion, "| Total Final:", totalFinal);
