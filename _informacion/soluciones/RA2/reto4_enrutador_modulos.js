/**
 * RETO 4: Enrutador de Módulos DAW con Estructura Switch
 * Resultado de Aprendizaje 2 (RA2) - Criterios b, e
 *
 * Objetivo:
 * Asociar códigos oficiales del ciclo formativo DAW a sus respectivos nombres
 * y horas semanales mediante switch, case, break y default.
 */

"use strict";

// Variable de entrada con el código oficial del módulo:
let codigoModulo = "0612";

// Variables de salida:
let nombreModulo;
let horasSemanales;

// Enrutamiento con estructura selectiva switch
switch (codigoModulo) {
  case "0612":
    nombreModulo = "Desarrollo Web en Entorno Cliente";
    horasSemanales = 6;
    break;

  case "0613":
    nombreModulo = "Desarrollo Web en Entorno Servidor";
    horasSemanales = 8;
    break;

  case "0614":
    nombreModulo = "Despliegue de Aplicaciones Web";
    horasSemanales = 4;
    break;

  case "0615":
    nombreModulo = "Diseño de Interfaces Web";
    horasSemanales = 6;
    break;

  default:
    nombreModulo = "Módulo Desconocido";
    horasSemanales = 0;
    break;
}

// Verificación por consola:
console.log("Código:", codigoModulo, "| Nombre:", nombreModulo, "| Horas:", horasSemanales);
