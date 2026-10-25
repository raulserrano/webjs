# Soluciones del Resultado de Aprendizaje 2 (RA2): Programación en JavaScript

**Módulo:** Desarrollo Web en Entorno Cliente (DWEC - 0612)  
**Ciclo:** Grado Superior en Desarrollo de Aplicaciones Web (DAW)  
**Unidad Didáctica:** RA2 — Manejo de la Sintaxis del Lenguaje: Variables, Tipos, Operadores, Decisiones y Bucles.

---

## 📁 Estructura de Archivos en esta Carpeta

Esta carpeta contiene las soluciones completas, modulares y probadas tanto para los **8 Retos de Código de la plataforma** como para los **4 Ejercicios de la Tarea Práctica de Tienda Online**:

```text
_informacion/soluciones/RA2/
├── README.md                                  # Este documento explicativo
├── probar_retos.html                          # Lienzo interactivo para probar los 8 retos en navegador
│
├── 💻 Retos de Código de la Plataforma (RA2):
│   ├── reto1_validador_falsy.js               # Reto 1: Validador de Tipos Primitivos y Falsy Estricto
│   ├── reto2_conversor_formulario.js          # Reto 2: Conversor de Entradas de Formulario y Cálculo de Total
│   ├── reto3_clasificador_calificaciones.js   # Reto 3: Clasificador Oficial de Calificaciones FP con if/else
│   ├── reto4_enrutador_modulos.js             # Reto 4: Enrutador de Módulos DAW con estructura switch
│   ├── reto5_planificador_ahorro.js           # Reto 5: Planificador de Ahorro con bucle while
│   ├── reto6_fizzbuzz_texto.js                # Reto 6: Secuencia Numérica FizzBuzz con bucle for
│   ├── reto7_sumatorio_filtrado.js            # Reto 7: Sumatorio Filtrado con break y continue
│   └── reto8_patron_tablero.js                # Reto 8: Generador de Patrón de Tablero con bucles anidados
│
└── 🛒 Tarea Oficial de Tienda Online (DWEC02 / RA2):
    ├── ejercicio1.html                        # Ejercicio 1: Calculadora de Venta y Ticket con if/else
    ├── ejercicio2.html                        # Ejercicio 2: Clasificador de IVA y Stock con switch
    ├── ejercicio3.html                        # Ejercicio 3: Terminal Punto de Venta (TPV) con bucle while
    └── ejercicio4.html                        # Ejercicio 4: Tabla de Escalado de Precios con bucle for
```

---

## 1. Soluciones a los 8 Retos de Código de la Plataforma

Cada solución está optimizada al máximo nivel de simplicidad pedagógica, respetando estrictamente los contenidos teóricos del RA2 (sin utilizar funciones avanzadas, arrays o librerías externas):

| Archivo | Nombre del Reto | Contenido Evaluado | Variable Objetivo |
| :--- | :--- | :--- | :--- |
| [`reto1_validador_falsy.js`](file:///c:/Users/raula/OneDrive/Documentos/JAVASCRIPT/APLICACIONES/webjs/_informacion/soluciones/RA2/reto1_validador_falsy.js) | **Reto 1:** Validador Falsy Estricto | Operadores lógicos (`||`, `!`), igualdad estricta (`===`), `Number.isNaN()` | `esValido` (boolean) |
| [`reto2_conversor_formulario.js`](file:///c:/Users/raula/OneDrive/Documentos/JAVASCRIPT/APLICACIONES/webjs/_informacion/soluciones/RA2/reto2_conversor_formulario.js) | **Reto 2:** Conversor de Formularios | Conversión explícita con `Number()`, validación de `NaN` y cálculo aritmético | `totalFinal`, `estadoOperacion` |
| [`reto3_clasificador_calificaciones.js`](file:///c:/Users/raula/OneDrive/Documentos/JAVASCRIPT/APLICACIONES/webjs/_informacion/soluciones/RA2/reto3_clasificador_calificaciones.js) | **Reto 3:** Clasificador FP | Estructura condicional múltiple `if / else if / else` y rangos oficiales | `calificacion` (string) |
| [`reto4_enrutador_modulos.js`](file:///c:/Users/raula/OneDrive/Documentos/JAVASCRIPT/APLICACIONES/webjs/_informacion/soluciones/RA2/reto4_enrutador_modulos.js) | **Reto 4:** Enrutador de Módulos | Sentencia `switch (codigoModulo)` con `case`, `break` y bloque `default` | `nombreModulo`, `horasSemanales` |
| [`reto5_planificador_ahorro.js`](file:///c:/Users/raula/OneDrive/Documentos/JAVASCRIPT/APLICACIONES/webjs/_informacion/soluciones/RA2/reto5_planificador_ahorro.js) | **Reto 5:** Planificador de Ahorro | Bucle iterativo de condición indeterminada `while` y acumuladores | `mesesNecesarios`, `saldoFinal` |
| [`reto6_fizzbuzz_texto.js`](file:///c:/Users/raula/OneDrive/Documentos/JAVASCRIPT/APLICACIONES/webjs/_informacion/soluciones/RA2/reto6_fizzbuzz_texto.js) | **Reto 6:** Secuencia FizzBuzz en Texto | Bucle `for`, operador módulo `%` y concatenación limpia con comas | `resultadoFizzBuzz` (string) |
| [`reto7_sumatorio_filtrado.js`](file:///c:/Users/raula/OneDrive/Documentos/JAVASCRIPT/APLICACIONES/webjs/_informacion/soluciones/RA2/reto7_sumatorio_filtrado.js) | **Reto 7:** Sumatorio Filtrado | Sentencias de control y salto de flujo: `continue` para pares y `break` por tope | `sumaImpares`, `imparesSumados` |
| [`reto8_patron_tablero.js`](file:///c:/Users/raula/OneDrive/Documentos/JAVASCRIPT/APLICACIONES/webjs/_informacion/soluciones/RA2/reto8_patron_tablero.js) | **Reto 8:** Patrón de Tablero | Bucles anidados (`for` dentro de `for`), indexación bidimensional y `\n` | `patronTablero` (string) |

### 🚀 Cómo probar los Retos de Código:
1. **Lienzo Visual Interactivo:** Abre [`probar_retos.html`](file:///c:/Users/raula/OneDrive/Documentos/JAVASCRIPT/APLICACIONES/webjs/_informacion/soluciones/RA2/probar_retos.html) en tu navegador para ver el código, ejecutarlo en consola y pasar los tests unitarios.
2. **Plataforma web principal:** Puedes copiar y pegar el contenido de cualquiera de los archivos `.js` directamente dentro del editor de código del reto correspondiente en la aplicación web del curso (`#challenges`) y pulsar **"🧪 Comprobar Solución"** para verificar que supera el 100% de los casos de prueba automáticos.

---

## 2. Soluciones a la Tarea de Tienda Online (DWEC02 / RA2)

Los 4 archivos HTML implementan procesos de negocio del comercio electrónico con entrada interactiva por `prompt()`, control de errores con `alert()` y renderizado directo sobre la página web mediante `document.write()`.

### 🛒 [`ejercicio1.html`](file:///c:/Users/raula/OneDrive/Documentos/JAVASCRIPT/APLICACIONES/webjs/_informacion/soluciones/RA2/ejercicio1.html) — Calculadora de Venta y Ticket
* **Puntuación:** 2.5 Puntos (Criterios b, d, e).
* **Entradas:** Nombre del artículo, precio unitario y cantidad de unidades.
* **Lógica:** Valida campos no vacíos ni nulos, convierte con `parseFloat()` y `parseInt()`, comprueba con `isNaN()` y `> 0`, aplica tramos de descuento por volumen (0%, 10% y 20%) y formatea el ticket en euros con dos decimales (`.toFixed(2)`).

### 🏷️ [`ejercicio2.html`](file:///c:/Users/raula/OneDrive/Documentos/JAVASCRIPT/APLICACIONES/webjs/_informacion/soluciones/RA2/ejercicio2.html) — IVA y Diagnóstico de Stock con `switch`
* **Puntuación:** 2.5 Puntos (Criterios b, e).
* **Entradas:** Nombre del artículo, precio base, código fiscal de IVA (1 a 4) y stock en almacén.
* **Lógica:** Estructura obligatoria `switch (tipoIva)` con `break;` y control de códigos inválidos en `default`. Evalúa niveles de stock (`0` -> AGOTADO, `1-5` -> STOCK CRÍTICO, `>5` -> STOCK SUFICIENTE) e imprime una ficha técnica detallada.

### 💳 [`ejercicio3.html`](file:///c:/Users/raula/OneDrive/Documentos/JAVASCRIPT/APLICACIONES/webjs/_informacion/soluciones/RA2/ejercicio3.html) — Terminal Punto de Venta (TPV) con `while`
* **Puntuación:** 2.5 Puntos (Criterios b, f, h).
* **Entradas:** Lectura interactiva consecutiva de precios de artículos.
* **Lógica:** Finaliza al pulsar Cancelar, dejar vacío o introducir `0` (centinela). Si el precio es inválido o negativo, muestra `alert()` preventivo sin interrumpir la sesión de cobro. Si es válido, acumula el total, cuenta los artículos y actualiza el artículo más caro. Genera el resumen de cierre de caja con precio medio por unidad.

### 📊 [`ejercicio4.html`](file:///c:/Users/raula/OneDrive/Documentos/JAVASCRIPT/APLICACIONES/webjs/_informacion/soluciones/RA2/ejercicio4.html) — Tabla de Escalado de Precios con `for`
* **Puntuación:** 2.5 Puntos (Criterios b, f, h).
* **Entradas:** Nombre del artículo, precio base y número máximo de unidades a presupuestar (entre 5 y 15).
* **Lógica:** Valida rango estricto [5, 15]. Ejecuta un bucle `for` desde 1 hasta el máximo generando dinámicamente filas `<tr>` y columnas `<td>`. Aplica tramos de descuento escalonado (0%, 5%, 10% y 15%) y calcula el precio unitario con descuento, total a pagar y ahorro acumulado.

---

## 3. Criterios de Calidad y Buenas Prácticas Aplicadas

1. **Modo Estricto (`"use strict"`):** Presente al inicio de cada script para garantizar ausencia de variables no declaradas o comportamientos anómalos.
2. **Declaración con `let` y `const`:** Prohibición total de la palabra reservada obsoleta `var`.
3. **Código Auto-documentado:** Nombres descriptivos y semánticos (`subtotalBruto`, `porcentajeDescuento`, `precioMaximo`) que hacen innecesario el exceso de comentarios.
4. **Patrón Early Return y Validación Rigurosa:** Las condiciones de error se evalúan primero mediante `isNaN()` y comparaciones de rango antes de operar con los datos.
5. **Formateo Monetario:** Todos los importes en euros se representan con dos decimales utilizando `.toFixed(2)`.
