/**
 * SOLUCIÓN OFICIAL - RETO 3 (RA3)
 * Módulo: Desarrollo Web en Entorno Cliente (0612)
 * Criterios evaluados: RA3 (a - Objeto nativo Date y aritmética temporal)
 * Elementos JS permitidos: Variables, control de flujo switch, operadores y Date.
 * SIN funciones de usuario ni objetos declarados por el usuario.
 */

// Variables de entrada:
let fechaInicioStr = "2026-09-01";
let fechaFinStr = "2026-09-11";

// Variables de resultado:
let diasDiferencia = 0;
let estaVencido = false;
let diaSemanaInicio = "";

// 1. Instanciación de fechas
const fInicio = new Date(fechaInicioStr);
const fFin = new Date(fechaFinStr);

// 2. Cálculo de días absolutos
const msPorDia = 1000 * 60 * 60 * 24;
diasDiferencia = Math.round(Math.abs(fFin.getTime() - fInicio.getTime()) / msPorDia);

// 3. Comprobación de vencimiento
estaVencido = fInicio.getTime() > fFin.getTime();

// 4. Día de la semana mediante estructura switch de RA2
switch (fInicio.getDay()) {
  case 0:
    diaSemanaInicio = "domingo";
    break;
  case 1:
    diaSemanaInicio = "lunes";
    break;
  case 2:
    diaSemanaInicio = "martes";
    break;
  case 3:
    diaSemanaInicio = "miércoles";
    break;
  case 4:
    diaSemanaInicio = "jueves";
    break;
  case 5:
    diaSemanaInicio = "viernes";
    break;
  case 6:
    diaSemanaInicio = "sábado";
    break;
  default:
    diaSemanaInicio = "";
}

console.log("Días de diferencia:", diasDiferencia);
console.log("¿Está vencido?:", estaVencido);
console.log("Día de inicio:", diaSemanaInicio);
