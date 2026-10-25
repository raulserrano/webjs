# Soluciones Oficiales - Resultado de Aprendizaje 3 (RA3)

## Módulo: Desarrollo Web en Entorno Cliente (0612) - FP DAW
### Currículo Oficial: Real Decreto 686/2010 y BORM

Este directorio contiene las soluciones de referencia para los 8 retos de código de programación guiada del **Resultado de Aprendizaje 3 (RA3)**: *"Escribe código, identificando y aplicando las funcionalidades aportadas por los objetos predefinidos del lenguaje (BOM y nativos)"*.

---

### Criterio de Coherencia Didáctica y Pedagógica

Conforme a la secuenciación curricular del ciclo DAW:
- **RA1:** Arquitecturas web, cliente/servidor, navegadores y DevTools.
- **RA2:** Sintaxis del lenguaje, variables (`let`, `const`), tipos primitivos, operadores, conversiones, condicionales (`if`, `switch`, ternario) y bucles (`for`, `while`, `do-while`).
- **RA3:** Objetos predefinidos del lenguaje y BOM (`window`, `screen`, `location`, `history`, `navigator`, diálogos modales, `Number`, `Math`, `String`, `Date`, `RegExp`, `localStorage`, `sessionStorage`, `JSON`).
- **RA4 (Posterior):** Estructuras definidas por el usuario: funciones (`function`, arrow, callbacks), arrays avanzados y métodos funcionales, y Programación Orientada a Objetos (POO, literales de objetos con atributos, clases y prototipos).

Por tanto, **todas las soluciones de este directorio se resuelven exclusivamente mediante elementos de JavaScript explicados hasta el RA3**, sin declarar funciones de usuario, sin crear objetos con atributos personalizados y sin métodos funcionales de arrays.

---

### Índice de Retos y Soluciones

1. [Reto 1: Extractor y Validador de Parámetros de URL con URLSearchParams](./reto1_parametros_url.js)
   - **Contenido:** BOM `window.location` y objeto nativo `URLSearchParams` (`has`, `get`, `keys`).
   - **Estructura:** Variables primitivas, bucle `for...of` con `keys()` y conteo.

2. [Reto 2: Generador Estadístico de Tiradas en Rango con Math](./reto2_tiradas_math.js)
   - **Contenido:** Objeto nativo `Math` (`floor`, `random`, `min`, `max`) y formato con `Number.toFixed()`.
   - **Estructura:** Bucle `for` acumulador sin requerir arrays.

3. [Reto 3: Calculador de Antigüedad y Diferencia en Días con Date](./reto3_diferencia_fechas.js)
   - **Contenido:** Objeto nativo `Date`, marcas de tiempo `getTime()`, cálculo de días y `getDay()`.
   - **Estructura:** Estructura de control `switch` para días de la semana de RA2.

4. [Reto 4: Validador Estricto de Códigos Postales con RegExp](./reto4_validador_codigo_postal.js)
   - **Contenido:** Objeto nativo `RegExp` (`test()`), anclajes y `String.slice()`.
   - **Estructura:** Condicional `if-else` y variables booleanas.

5. [Reto 5: Enmascarador de Datos Sensibles con RegExp y Replace](./reto5_enmascarador_email.js)
   - **Contenido:** Objeto nativo `String` (`split`, `slice`, longitud y concatenación).
   - **Estructura:** Lógica de anonimización conforme al RGPD en cliente.

6. [Reto 6: Conversor y Validador de Datos con JSON y Tipos Primitivos](./reto6_validador_json.js)
   - **Contenido:** Objeto nativo `JSON` (`JSON.parse`, `JSON.stringify`), operador `typeof` y control de excepciones `try / catch`.
   - **Estructura:** Manejo defensivo ante JSON mal formado o tipos primitivos.

7. [Reto 7: Gestor de Persistencia Segura con Web Storage y JSON](./reto7_persistencia_storage.js)
   - **Contenido:** `window.localStorage` y `window.sessionStorage` (`setItem`, `getItem`, `removeItem`) junto con serialización `JSON`.
   - **Estructura:** Preservación estricta de tipos numéricos, booleanos y textuales sin objetos de usuario.

8. [Reto 8: Analizador y Perfilador de Entorno de Cliente (BOM Profiler)](./reto8_bom_profiler.js)
   - **Contenido:** Mini-proyecto integrador del BOM (`screen`, `navigator`, `location`), métodos de `String` y lógica de baremación.
   - **Estructura:** Diagnóstico desacoplado en variables independientes de resultado.
