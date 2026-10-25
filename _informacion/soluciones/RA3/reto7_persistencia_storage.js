/**
 * SOLUCIÓN OFICIAL - RETO 7 (RA3)
 * Módulo: Desarrollo Web en Entorno Cliente (0612)
 * Criterios evaluados: RA3 (g - Almacenamiento Web Storage y JSON)
 * Elementos JS permitidos: Variables, operador ternario, localStorage, sessionStorage, JSON.
 * SIN funciones de usuario ni objetos declarados por el usuario.
 */

// Variables de entrada:
let nombreClave = "nivel_volumen";
let valorAGuardar = 75;
let usarSession = false;

// Variables de resultado:
let cadenaAlmacenada = "";
let existeClave = false;
let valorRecuperado = null;
let tipoRecuperado = "";
let fueEliminadoCorrectamente = false;

// 1. Seleccionar almacén de destino
const storage = usarSession ? sessionStorage : localStorage;

// 2. Serializar y guardar
cadenaAlmacenada = JSON.stringify(valorAGuardar);
storage.setItem(nombreClave, cadenaAlmacenada);

// 3. Comprobar existencia
existeClave = (storage.getItem(nombreClave) !== null);

// 4. Recuperar, parsear y extraer typeof
const textoPersistido = storage.getItem(nombreClave);
valorRecuperado = JSON.parse(textoPersistido);
tipoRecuperado = typeof valorRecuperado;

// 5. Eliminar clave y verificar borrado
storage.removeItem(nombreClave);
fueEliminadoCorrectamente = (storage.getItem(nombreClave) === null);

console.log("Cadena almacenada:", cadenaAlmacenada);
console.log("¿Existe clave en Storage?:", existeClave);
console.log("Valor recuperado:", valorRecuperado, "| Tipo:", tipoRecuperado);
console.log("¿Eliminado correctamente?:", fueEliminadoCorrectamente);
