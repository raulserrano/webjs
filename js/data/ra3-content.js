/**
 * CONTENIDO DIDÁCTICO INTEGRAL: RESULTADO DE APRENDIZAJE 3 (RA3)
 * Módulo: Desarrollo Web en Entorno Cliente (0612) - FP DAW
 * Criterios de evaluación oficiales a) hasta h) y contenidos BORM / BOE RD 686/2010
 * "Escribe código, identificando y aplicando las funcionalidades aportadas por los objetos predefinidos del lenguaje."
 */

export const RA3_CONTENT = {
  id: 'ra3',
  title: 'Objetos Predefinidos del Lenguaje y Modelo de Objetos del Navegador (BOM)',
  duration: '12 Horas lectivas',
  officialCode: 'RA3 - Criterios a-h',

  // =========================================================================
  // LISTA DE APARTADOS TEÓRICOS (8 APARTADOS CON EJEMPLOS Y CALLOUTS)
  // Nota pedagógica: Titulados con numeración de apartado (3.1 a 3.8)
  // =========================================================================
  topics: [
    {
      id: 'apartado-bom-window',
      title: '3.1 Jerarquía del BOM y el Objeto Global window',
      criteriaRef: 'Criterios a), b)',
      description: 'Arquitectura jerárquica del Browser Object Model (BOM), el objeto global window como raíz del entorno de ejecución cliente y gestión del tiempo con temporizadores.',
      theoryHtml: `
        <p>En el entorno de ejecución del navegador, no existe un objeto <code>process</code> como en Node.js; la cúspide de la jerarquía es el objeto <strong><code>window</code></strong>. Representa la ventana o pestaña del navegador que contiene el documento web y actúa simultáneamente como:</p>
        <ol>
          <li><strong>El Objeto Global de JavaScript</strong>: Todas las funciones globales (como <code>parseInt</code> o <code>fetch</code>) y las variables declaradas con <code>var</code> son propiedades directas de <code>window</code>.</li>
          <li><strong>La puerta de entrada al BOM (Browser Object Model)</strong>: Proporciona acceso a subsistemas del navegador como <code>navigator</code>, <code>screen</code>, <code>location</code>, <code>history</code> y al propio <code>document</code> (DOM).</li>
        </ol>

        <h4>A. Jerarquía Estructural del BOM</h4>
        <div style="background: var(--bg-surface-2); border: var(--border-subtle); border-radius: var(--radius-md); padding: 14px; margin: 12px 0; font-family: var(--font-code); font-size: 0.85rem;">
          <span style="color: var(--color-brand); font-weight: 700;">window</span> (Objeto raíz global)<br>
          ├── <span style="color: var(--color-cyan);">navigator</span> (Información y capacidades del agente de usuario/navegador)<br>
          ├── <span style="color: var(--color-cyan);">screen</span> (Propiedades físicas y de resolución del monitor del usuario)<br>
          ├── <span style="color: var(--color-cyan);">location</span> (URL actual, protocolo, host, rutas y control de redirecciones)<br>
          ├── <span style="color: var(--color-cyan);">history</span> (Pila de navegación de la sesión y manipulación del historial)<br>
          └── <span style="color: #10b981;">document</span> (El árbol DOM del documento web cargado en la ventana)
        </div>

        <h4>B. Ámbito Global: Variables Implícitas vs Explícitas</h4>
        <p>Al programar en cliente, cualquier propiedad o método de <code>window</code> puede invocarse sin el prefijo <code>window.</code>:</p>
        <ul>
          <li><code>window.alert("Hola")</code> es idéntico a <code>alert("Hola")</code>.</li>
          <li><code>var aula = "DAW2"</code> crea <code>window.aula</code>.</li>
          <li><strong>¡Atención ES6!</strong> Las variables declaradas con <code>let</code> o <code>const</code> en el ámbito superior <em>tienen alcance global de script</em>, pero <strong>NO</strong> se adhieren como propiedades del objeto <code>window</code>. Esto evita la colisión de nombres y mejora el aislamiento.</li>
        </ul>

        <h4>C. Gestión de Temporización Asíncrona</h4>
        <p>El BOM provee mecanismos esenciales de temporización gobernados por el <em>Event Loop</em>:</p>
        <ul>
          <li><code>setTimeout(callback, delayMs, ...args)</code>: Programa la ejecución diferida de una función una única vez tras transcurrir al menos <code>delayMs</code> milisegundos. Devuelve un identificador numérico único (<code>timerId</code>).</li>
          <li><code>setInterval(callback, intervalMs, ...args)</code>: Invoca la función de forma periódica y repetitiva cada <code>intervalMs</code> milisegundos hasta su cancelación.</li>
          <li><code>clearTimeout(timerId)</code> y <code>clearInterval(timerId)</code>: Detienen la cuenta atrás y liberan los recursos asociados en la cola de tareas.</li>
          <li><code>requestAnimationFrame(callback)</code>: Mecanismo de alta precisión sincronizado con la tasa de refresco del monitor (habitualmente 60Hz / 144Hz), ideal para animaciones suaves sin caídas de frames.</li>
        </ul>
      `,
      callout: {
        type: 'fp-exam',
        title: 'Pregunta',
        text: '¿Qué valor imprime <code>window.profesor</code> si declaramos <code>const profesor = "Raúl";</code> en el ámbito superior de un script? <strong>undefined</strong>. Las variables declaradas con <code>let</code> y <code>const</code> no se convierten en propiedades de <code>window</code>, a diferencia de la arcaica <code>var</code>.'
      },
      examples: [
        {
          id: 'ex-bom-window-properties',
          title: 'Ejemplo Práctico 1: Inspección de Dimensiones y Estado en el Objeto window',
          description: 'Observa cómo consultar las dimensiones del viewport, la posición de desplazamiento y el estado del navegador a través de window.',
          initialCode: `// Demostración de propiedades del objeto global window
console.log("=== Inspección del Objeto Global window ===");

// 1. Dimensiones interiores visibles (viewport)
console.log("1. Área visible en el navegador:");
console.log("Ancho interior (innerWidth):", window.innerWidth, "px");
console.log("Alto interior (innerHeight):", window.innerHeight, "px");

// 2. Dimensiones exteriores totales de la ventana
console.log("\\n2. Dimensiones exteriores totales:");
console.log("Ancho exterior (outerWidth):", window.outerWidth, "px");
console.log("Alto exterior (outerHeight):", window.outerHeight, "px");

// 3. Posición de desplazamiento (scroll)
console.log("\\n3. Desplazamiento actual:");
console.log("Scroll horizontal (scrollX):", window.scrollX, "px");
console.log("Scroll vertical (scrollY):", window.scrollY, "px");

// 4. Estado de la ventana
console.log("\\n4. Estado:");
console.log("¿Ventana cerrada?:", window.closed);
console.log("Nombre de la ventana:", window.name || "(sin nombre asignado)");`
        }
      ]
    },

    {
      id: 'apartado-screen-nav-loc-hist',
      title: '3.2 Objetos de Navegación y Pantalla: screen, navigator, location y history',
      criteriaRef: 'Criterios b), c)',
      description: 'Inspección de las capacidades del dispositivo con screen y navigator, gestión de URLs y redirecciones con location, y control de navegación con history.',
      theoryHtml: `
        <p>Los subobjetos del BOM permiten al desarrollador consultar el entorno de ejecución y manipular la navegación sin depender del contenido HTML:</p>

        <h4>A. Objeto <code>window.screen</code>: Inspección del Monitor</h4>
        <p>Informa sobre las propiedades de la pantalla física del usuario:</p>
        <ul>
          <li><code>screen.width</code> / <code>screen.height</code>: Resolución física total en píxeles (ej: 1920x1080).</li>
          <li><code>screen.availWidth</code> / <code>screen.availHeight</code>: Espacio disponible excluyendo las barras del sistema operativo (como la barra de tareas de Windows o el Dock de macOS).</li>
          <li><code>screen.colorDepth</code>: Profundidad de bits de color por píxel (habitualmente 24 o 32 bits).</li>
        </ul>

        <h4>B. Objeto <code>window.navigator</code>: Información del Cliente</h4>
        <p>Proporciona metadatos del navegador y APIs de capacidades del dispositivo:</p>
        <ul>
          <li><code>navigator.userAgent</code>: Cadena identificadora del navegador, motor de render y SO.</li>
          <li><code>navigator.language</code> / <code>navigator.languages</code>: Idioma preferido configurado por el usuario (ej: <code>"es-ES"</code>).</li>
          <li><code>navigator.onLine</code>: Booleano que indica si el navegador tiene conectividad a la red.</li>
          <li><code>navigator.clipboard</code>: API moderna asíncrona para leer y escribir en el portapapeles.</li>
          <li><code>navigator.geolocation</code>: API para solicitar coordenadas GPS previa autorización del usuario.</li>
        </ul>

        <h4>C. Objeto <code>window.location</code>: Desglose y Redirección de URLs</h4>
        <table style="width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 0.88rem;">
          <thead>
            <tr style="background: rgba(255,255,255,0.06); text-align: left;">
              <th style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Propiedad</th>
              <th style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Ejemplo</th>
              <th style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Descripción</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>location.href</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>"https://fp.edu:8080/curso?mod=0612#ra3"</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">URL completa. Reasignable para redirigir.</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>location.protocol</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>"https:"</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Protocolo web de la conexión.</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>location.host</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>"fp.edu:8080"</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Nombre del host junto con el puerto.</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>location.pathname</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>"/curso"</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Ruta interna del recurso solicitado.</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>location.search</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>"?mod=0612"</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Parámetros de consulta (Query String).</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>location.hash</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>"#ra3"</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Identificador de fragmento o ancla.</td>
            </tr>
          </tbody>
        </table>
        <p><strong>Métodos clave de redirección:</strong></p>
        <ul>
          <li><code>location.assign(url)</code>: Carga una nueva URL y <em>guarda la página anterior en el historial</em> (el usuario puede pulsar Atrás).</li>
          <li><code>location.replace(url)</code>: Carga una nueva URL <em>reemplazando la actual en el historial</em> (impide volver atrás; indispensable tras logins o compras para evitar envíos duplicados).</li>
          <li><code>location.reload(forceReload)</code>: Recarga el documento actual.</li>
        </ul>

        <h4>D. Objeto <code>window.history</code>: Historial y SPAs</h4>
        <p>Permite simular la navegación adelante/atrás (<code>history.back()</code>, <code>history.forward()</code>, <code>history.go(-2)</code>) y, mediante la <em>HTML5 History API</em> (<code>history.pushState()</code> y <code>history.replaceState()</code>), modificar la barra de direcciones sin recargar la página, pilar fundamental de los routers en aplicaciones SPA.</p>
      `,
      callout: {
        type: 'architecture',
        title: 'Buenas Prácticas de Redirección en DAW',
        text: 'En flujos de autenticación o pasarelas de pago, utiliza siempre <code>location.replace()</code> en lugar de <code>location.href = ...</code>. De esta forma, el usuario no podrá reingresar al formulario expirado pulsando el botón "Atrás" del navegador.'
      },
      examples: [
        {
          id: 'ex-bom-location-params',
          title: 'Ejemplo Práctico 2: Inspección y Procesamiento de Parámetros de URL',
          description: 'Uso de la API moderna URLSearchParams para extraer parámetros de una query string sin expresiones regulares complejas.',
          initialCode: `// Simulación de análisis de URL y parámetros
const urlSimulada = "https://aulavirtual.fp.es:443/modulo?codigo=0612&ciclo=DAW&curso=2#evaluacion";
console.log("URL de prueba:", urlSimulada);

// Parseo mediante el objeto nativo URL
const objetoUrl = new URL(urlSimulada);

console.log("1. Hostname:", objetoUrl.hostname);
console.log("2. Protocolo:", objetoUrl.protocol);
console.log("3. Ruta (pathname):", objetoUrl.pathname);
console.log("4. Fragmento (hash):", objetoUrl.hash);

// Procesamiento de parámetros con URLSearchParams
const params = objetoUrl.searchParams;
console.log("5. Parámetro 'codigo':", params.get("codigo"));
console.log("6. Parámetro 'ciclo':", params.get("ciclo"));
console.log("7. ¿Existe el parámetro 'convocatoria'?:", params.has("convocatoria"));

// Iterar todos los parámetros recibidos
console.log("Listado completo de parámetros:");
for (const [clave, valor] of params.entries()) {
  console.log(\`  - \${clave} => \${valor}\`);
}`
        }
      ]
    },

    {
      id: 'apartado-dialogos-interaccion',
      title: '3.3 Diálogos Nativos del Navegador e Interacción con el Usuario',
      criteriaRef: 'Criterio e)',
      description: 'Métodos síncronos de interacción modal (alert, confirm, prompt), el fenómeno del bloqueo del hilo principal y la API moderna de diálogos HTML5.',
      theoryHtml: `
        <p>JavaScript en el navegador dispone de tres métodos clásicos pertenecientes al objeto <code>window</code> para interactuar con el usuario mediante cuadros de diálogo modales del sistema operativo:</p>

        <h4>A. Métodos de Diálogo Tradicionales</h4>
        <table style="width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 0.88rem;">
          <thead>
            <tr style="background: rgba(255,255,255,0.06); text-align: left;">
              <th style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Método</th>
              <th style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Botones que presenta</th>
              <th style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Tipo y Valor devuelto</th>
              <th style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Caso de uso docente</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>alert(mensaje)</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Aceptar</td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>undefined</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Avisos informativos urgentes.</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>confirm(pregunta)</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Aceptar / Cancelar</td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>boolean</code> (<code>true</code> o <code>false</code>)</td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Confirmación de borrado o acciones críticas.</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>prompt(texto, defecto)</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Aceptar / Cancelar + Caja de texto</td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>string</code> (si pulsa Aceptar)<br><code>null</code> (si pulsa Cancelar o Esc)</td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Entrada rápida de datos por teclado.</td>
            </tr>
          </tbody>
        </table>

        <h4>B. El Gran Inconveniente: Bloqueo Síncrono del Hilo Principal (UI Thread)</h4>
        <p>Estos tres métodos son <strong>síncronos y bloqueantes</strong>:</p>
        <ul>
          <li>En el instante en que se invoca <code>alert()</code> o <code>prompt()</code>, la ejecución completa de JavaScript <strong>se congela</strong>.</li>
          <li>El repintado de la pantalla (Rendering Engine) se detiene, los temporizadores encolados no se ejecutan y los eventos de usuario quedan en espera hasta que el usuario cierre el diálogo.</li>
          <li>No pueden ser estilizados con CSS y presentan aspecto dependiente del sistema operativo.</li>
        </ul>

        <h4>C. La Alternativa Estándar Moderna: El Elemento <code>&lt;dialog&gt;</code> de HTML5</h4>
        <p>En el desarrollo web profesional contemporáneo, se sustituyen estos métodos por la etiqueta nativa <code>&lt;dialog&gt;</code> combinada con los métodos <code>dialogElement.showModal()</code> y <code>dialogElement.close()</code>. Esta solución no bloquea el hilo principal, soporta CSS completo, maneja automáticamente la accesibilidad (tecla Escape y foco) y el oscurecimiento del fondo con el pseudo-elemento <code>::backdrop</code>.</p>
      `,
      callout: {
        type: 'architecture',
        title: 'Trampa Clásica con prompt() y Números',
        text: '<code>prompt()</code> devuelve SIEMPRE un <code>string</code> o <code>null</code>. Si el usuario escribe <code>25</code>, la variable contendrá <code>"25"</code>. Si intentas sumar <code>edad + 5</code> obtendrás <code>"255"</code> por concatenación. Es imprescindible convertir explícitamente con <code>Number(valor)</code> o <code>parseInt(valor, 10)</code>.'
      },
      examples: [
        {
          id: 'ex-bom-dialog-flow',
          title: 'Ejemplo Práctico 3: Lógica de Validación con Diálogos Modales (prompt y confirm)',
          description: 'Flujo condicional defensivo gestionando las respuestas del usuario y la pulsación del botón Cancelar sin funciones ni objetos.',
          initialCode: `// Demostración de flujo defensivo con prompt y confirm
console.log("=== Simulación de Proceso de Matrícula ===");

// 1. Simulación de valores introducidos (como si procediesen de prompt y confirm):
const nombreIntroducido = "   Ana López   "; // Si pulsase 'Cancelar', sería null
const confirmarAccion = true;             // Simulación del resultado de confirm()

console.log("Iniciando comprobación de datos...");

// 2. Control de cancelación o datos vacíos
if (nombreIntroducido === null) {
  console.warn("Operación abortada: El usuario pulsó 'Cancelar' en el prompt.");
} else {
  const nombreLimpio = nombreIntroducido.trim();

  if (nombreLimpio === "") {
    console.error("Error: Debe introducir un nombre válido (no puede estar en blanco).");
  } else if (!confirmarAccion) {
    console.warn("Matriculación no confirmada por el usuario en el cuadro confirm.");
  } else {
    console.log(\`✓ ¡Matrícula confirmada con éxito para: \${nombreLimpio}!\`);
  }
}`
        }
      ]
    },

    {
      id: 'apartado-number-math',
      title: '3.4 Objeto Predefinido Number y Objeto Nativo Math',
      criteriaRef: 'Criterio a)',
      description: 'Constantes y métodos estáticos de Number, precisión de coma flotante IEEE 754 con Number.EPSILON, conversiones a distintas bases y funciones analíticas de Math.',
      theoryHtml: `
        <p>JavaScript gestiona los valores numéricos mediante el tipo primitivo <code>number</code> y su objeto envoltorio predefinido <strong><code>Number</code></strong>, complementado con el objeto estático <strong><code>Math</code></strong> para operaciones matemáticas avanzadas.</p>

        <h4>A. Representación IEEE 754 y el Problema de la Precisión</h4>
        <p>Todos los números en JavaScript son de coma flotante en doble precisión de 64 bits (estándar <strong>IEEE 754</strong>). Esto provoca que ciertas operaciones con decimales generen pequeñas imprecisiones binarias:</p>
        <pre style="background: var(--bg-code-editor); border: 1px solid rgba(87, 76, 67, 0.3); padding: 10px; border-radius: var(--radius-sm); font-family: var(--font-code); font-size: 0.85rem; color: #fbd38d;">
console.log(0.1 + 0.2); // 0.30000000000000004
console.log(0.1 + 0.2 === 0.3); // false
        </pre>
        <p><strong>La solución canónica con <code>Number.EPSILON</code>:</strong> Para comparar números en coma flotante de forma segura, se comprueba si la diferencia absoluta es menor que <code>Number.EPSILON</code>:</p>
        <pre style="background: var(--bg-code-editor); border: 1px solid rgba(87, 76, 67, 0.3); padding: 10px; border-radius: var(--radius-sm); font-family: var(--font-code); font-size: 0.85rem; color: #10b981;">
const sonIguales = Math.abs((0.1 + 0.2) - 0.3) < Number.EPSILON; // true
        </pre>

        <h4>B. Atributos y Constantes Estáticas de <code>Number</code></h4>
        <table style="width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 0.88rem;">
          <thead>
            <tr style="background: rgba(255,255,255,0.06); text-align: left;">
              <th style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Constante</th>
              <th style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Valor / Significado</th>
              <th style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Utilidad en DAW</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>Number.MAX_VALUE</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">~1.7976931348623157 × 10³⁰⁸</td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Mayor número positivo almacenable. Valores superiores se convierten en <code>Infinity</code>.</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>Number.MIN_VALUE</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">~5 × 10⁻³²⁴</td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Menor número positivo no nulo (el valor más próximo a cero).</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>Number.MAX_SAFE_INTEGER</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">9,007,199,254,740,991 (2⁵³ - 1)</td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Límite para cálculos enteros exactos. A partir de aquí se debe usar <code>BigInt</code>.</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>Number.MIN_SAFE_INTEGER</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">-9,007,199,254,740,991 (-(2⁵³ - 1))</td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Límite inferior para operaciones enteras precisas.</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>Number.POSITIVE_INFINITY</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>Infinity</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Desbordamiento positivo (ej: <code>1 / 0</code>).</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>Number.NEGATIVE_INFINITY</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>-Infinity</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Desbordamiento negativo (ej: <code>-1 / 0</code>).</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>Number.NaN</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">"Not-a-Number"</td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Resultado de operaciones numéricas no válidas (ej: <code>0 / 0</code>).</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>Number.EPSILON</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">~2.220446049250313 × 10⁻¹⁶</td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Mínima diferencia entre 1 y el siguiente flotante. Tolerancia de redondeo.</td>
            </tr>
          </tbody>
        </table>

        <h4>C. Métodos Estáticos de <code>Number</code> (ES6) vs Funciones Globales</h4>
        <p>Una mejora crucial introducida en ES6 fue trasladar las funciones globales a métodos estáticos de <code>Number</code> con comportamiento estricto:</p>
        <ul>
          <li><code>Number.isNaN(valor)</code>: <strong>No realiza coerción de tipos</strong>. Solo devuelve <code>true</code> si el argumento es de tipo number y exactamente <code>NaN</code>.
            <div style="background: var(--bg-surface-2); padding: 8px; border-radius: 4px; margin: 4px 0; font-family: var(--font-code); font-size: 0.8rem;">
              isNaN("hola") &rarr; true (¡coerción peligrosa!)<br>
              Number.isNaN("hola") &rarr; false (estricto y seguro)
            </div>
          </li>
          <li><code>Number.isFinite(valor)</code>: Comprueba si es un número finito sin convertir el tipo previo.</li>
          <li><code>Number.isInteger(valor)</code>: Retorna <code>true</code> si el valor es numérico y carece de parte fraccionaria (<code>Number.isInteger(4.0) === true</code>, <code>Number.isInteger(4.2) === false</code>, <code>Number.isInteger("4") === false</code>).</li>
          <li><code>Number.isSafeInteger(valor)</code>: Comprueba si es un entero dentro del intervalo seguro <code>[MIN_SAFE_INTEGER, MAX_SAFE_INTEGER]</code>.</li>
          <li><code>Number.parseInt(str, radix)</code> / <code>Number.parseFloat(str)</code>: Métodos idénticos a los globales, preferidos por legibilidad modular.</li>
        </ul>

        <h4>D. Métodos de Instancia (Prototipo) de <code>Number</code></h4>
        <p>Invocables sobre cualquier variable o literal numérico (usando paréntesis para literales, ej: <code>(255).toString(16)</code>):</p>
        <ul>
          <li><code>num.toFixed(decimales)</code>: Formatea el número a una cantidad fija de decimales redondeando según sea necesario. <strong>¡Devuelve siempre un String!</strong></li>
          <li><code>num.toPrecision(digitos)</code>: Formatea el número a una cantidad fija de dígitos significativos totales.</li>
          <li><code>num.toExponential(fraccion)</code>: Devuelve una cadena con la representación del número en notación exponencial.</li>
          <li><code>num.toString(radix)</code>: Convierte el número a cadena en la base especificada (radix entre 2 y 36):
            <ul>
              <li><code>(255).toString(2)</code> &rarr; <code>"11111111"</code> (Binario).</li>
              <li><code>(255).toString(8)</code> &rarr; <code>"377"</code> (Octal).</li>
              <li><code>(255).toString(16)</code> &rarr; <code>"ff"</code> (Hexadecimal).</li>
            </ul>
          </li>
          <li><code>num.valueOf()</code>: Retorna el valor primitivo numérico envuelto.</li>
        </ul>

        <h4>E. El Objeto Nativo Estático <code>Math</code></h4>
        <p>A diferencia de <code>Number</code>, <strong><code>Math</code> no es un constructor</strong> ni tiene instancias; agrupa funciones matemáticas y constantes:</p>
        <ul>
          <li><strong>Constantes</strong>: <code>Math.PI</code> (~3.14159), <code>Math.E</code> (~2.71828), <code>Math.SQRT2</code> (~1.4142).</li>
          <li><strong>Redondeos</strong>:
            <ul>
              <li><code>Math.round(x)</code>: Redondeo aritmético al entero más cercano (0.5 hacia arriba).</li>
              <li><code>Math.floor(x)</code>: Redondeo hacia abajo (hacia el infinito negativo).</li>
              <li><code>Math.ceil(x)</code>: Redondeo hacia arriba (hacia el infinito positivo).</li>
              <li><code>Math.trunc(x)</code>: Trunca la parte decimal sin redondear.</li>
            </ul>
          </li>
          <li><strong>Generación de Aleatorios</strong>:
            <pre style="background: var(--bg-code-editor); border: 1px solid rgba(87, 76, 67, 0.3); padding: 8px; border-radius: var(--radius-sm); font-family: var(--font-code); font-size: 0.85rem; color: #10b981;">
// Fórmula oficial para enteros aleatorios entre min y max (ambos inclusive):
const aleatorio = Math.floor(Math.random() * (max - min + 1)) + min;
            </pre>
          </li>
          <li><strong>Operaciones analíticas</strong>: <code>Math.max(...nums)</code>, <code>Math.min(...nums)</code>, <code>Math.abs(x)</code>, <code>Math.pow(base, exp)</code> (o <code>base ** exp</code>), <code>Math.sqrt(x)</code>, <code>Math.cbrt(x)</code>.</li>
        </ul>
      `,
      callout: {
        type: 'fp-exam',
        title: 'Pregunta: isNaN vs Number.isNaN',
        text: '¿Qué devuelven <code>isNaN("123abc")</code> y <code>Number.isNaN("123abc")</code>? La función global <code>isNaN("123abc")</code> devuelve <strong>true</strong> porque primero intenta convertir el string a número (obteniendo <code>NaN</code>). En cambio, <code>Number.isNaN("123abc")</code> devuelve <strong>false</strong> porque el argumento no es de tipo number. ¡Usa siempre <code>Number.isNaN</code> para evitar falsos positivos!'
      },
      examples: [
        {
          id: 'ex-number-math-precision',
          title: 'Ejemplo Práctico 4: Precisión Numérica con Number.EPSILON, Conversión de Bases y Métodos Math',
          description: 'Demostración práctica de tolerancias de coma flotante, formateo de moneda con toFixed, conversión a hexadecimal y cálculo de aleatorios.',
          initialCode: `// 1. Comparación segura de coma flotante con Number.EPSILON
const a = 0.1 + 0.2;
const b = 0.3;
console.log("0.1 + 0.2 exacto:", a);
console.log("¿0.1 + 0.2 === 0.3?:", a === b); // false

const diferencia = Math.abs(a - b);
const sonIgualesFlotantes = diferencia < Number.EPSILON;
console.log("Comparación segura con EPSILON:", sonIgualesFlotantes); // true

// 2. Comprobación estricta de tipos numéricos
console.log("\\n--- Métodos Estáticos de Number ---");
console.log("Number.isInteger(42):", Number.isInteger(42));       // true
console.log("Number.isInteger(42.5):", Number.isInteger(42.5));   // false
console.log("Number.isNaN(NaN):", Number.isNaN(NaN));             // true
console.log("Number.isNaN('texto'):", Number.isNaN("texto"));     // false (global isNaN daría true)

// 3. Conversión de bases con toString(radix)
const numeroColor = 255;
console.log("\\n--- Conversión de Bases ---");
console.log(\`\${numeroColor} en Binario:\`, numeroColor.toString(2));
console.log(\`\${numeroColor} en Octal:\`, numeroColor.toString(8));
console.log(\`\${numeroColor} en Hexadecimal:\`, numeroColor.toString(16).toUpperCase());

// 4. Formateo y redondeos con toFixed y Math
const precio = 129.4567;
console.log("\\n--- Formateo y Métodos Math ---");
console.log("Precio toFixed(2):", precio.toFixed(2)); // "129.46" (String)
console.log("Math.round(4.5):", Math.round(4.5));     // 5
console.log("Math.floor(-4.1):", Math.floor(-4.1));   // -5
console.log("Math.trunc(-4.9):", Math.trunc(-4.9));   // -4`
        }
      ]
    },

    {
      id: 'apartado-string-metodos',
      title: '3.5 Objeto Predefinido String: Propiedades, Métodos de Manipulación y Búsqueda',
      criteriaRef: 'Criterio a)',
      description: 'Inmutabilidad de cadenas, propiedad length, acceso por índice (at, charAt), búsqueda (includes, indexOf), extracción (slice, substring, split), transformación, relleno (padStart) y localización (localeCompare).',
      theoryHtml: `
        <p>El objeto <strong><code>String</code></strong> es uno de los componentes más versátiles de JavaScript. Permite manipular secuencias textuales mediante una amplísima gama de propiedades y métodos nativos.</p>

        <h4>A. Inmutabilidad y Naturaleza de los Strings</h4>
        <p>En JavaScript, las cadenas son valores <strong>primitivos e inmutables</strong>. Esto implica dos reglas de oro:</p>
        <ol>
          <li><strong>Ningún método de String modifica la cadena original</strong>: Todos los métodos (como <code>replace</code>, <code>slice</code> o <code>trim</code>) devuelven una <em>nueva</em> cadena de texto en memoria.</li>
          <li>Intentar asignar un carácter por índice (<code>cadena[0] = "X"</code>) falla silenciosamente (o lanza un error en modo estricto <code>"use strict"</code>).</li>
        </ol>
        <p><strong>Propiedad fundamental:</strong> <code>cadena.length</code> devuelve el número de unidades de código UTF-16 de la cadena.</p>

        <h4>B. Acceso a Caracteres y Códigos Unicode</h4>
        <table style="width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 0.88rem;">
          <thead>
            <tr style="background: rgba(255,255,255,0.06); text-align: left;">
              <th style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Método / Sintaxis</th>
              <th style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Comportamiento</th>
              <th style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Ejemplo ("DAW")</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>str.charAt(i)</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Devuelve el carácter en la posición. Si está fuera de rango, devuelve cadena vacía <code>""</code>.</td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>str.charAt(0) &rarr; "D"</code></td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>str[i]</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Acceso indexado tipo array. Si está fuera de rango, devuelve <code>undefined</code>.</td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>str[1] &rarr; "A"</code></td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>str.at(i)</code> (ES2022)</td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><strong>Soporta índices negativos</strong>: <code>-1</code> es el último carácter, <code>-2</code> el penúltimo.</td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>str.at(-1) &rarr; "W"</code></td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>str.charCodeAt(i)</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Devuelve el código numérico UTF-16 (0 a 65535) del carácter.</td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>str.charCodeAt(0) &rarr; 68</code></td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>str.codePointAt(i)</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Punto de código Unicode completo de 32 bits (compatible con emojis y caracteres extendidos).</td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>"🚀".codePointAt(0) &rarr; 128640</code></td>
            </tr>
          </tbody>
        </table>

        <h4>C. Búsqueda y Comprobación de Contenido</h4>
        <ul>
          <li><code>str.indexOf(sub, [desde])</code>: Devuelve el índice de la primera coincidencia o <code>-1</code> si no existe.</li>
          <li><code>str.lastIndexOf(sub, [desde])</code>: Devuelve el índice de la última coincidencia o <code>-1</code>.</li>
          <li><code>str.includes(sub, [desde])</code>: Retorna <code>true</code> o <code>false</code> si la subcadena está contenida (reemplazo moderno y limpio de <code>indexOf !== -1</code>).</li>
          <li><code>str.startsWith(prefijo, [desde])</code>: Comprueba si la cadena comienza por el texto indicado.</li>
          <li><code>str.endsWith(sufijo, [longitud])</code>: Comprueba si la cadena finaliza con el texto indicado.</li>
          <li><code>str.search(regexp)</code>: Busca coincidencia con una expresión regular y devuelve su posición inicial.</li>
        </ul>

        <h4>D. Métodos de Extracción y Subcadenas</h4>
        <table style="width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 0.88rem;">
          <thead>
            <tr style="background: rgba(255,255,255,0.06); text-align: left;">
              <th style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Método</th>
              <th style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Parámetros</th>
              <th style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Peculiaridades / Recomendación</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>str.slice(inicio, [fin])</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">(inicio inclusive, fin exclusive)</td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><span style="color: #10b981; font-weight: 700;">Recomendado Oficial.</span> Admite índices negativos (ej: <code>slice(-4)</code> toma los últimos 4 caracteres).</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>str.substring(inicio, [fin])</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">(inicio inclusive, fin exclusive)</td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">No admite negativos (los trata como <code>0</code>). Si <code>inicio &gt; fin</code>, intercambia los argumentos automáticamente.</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>str.substr(inicio, [longitud])</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">(inicio, cantidad de caracteres)</td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><span style="color: #ef4444; font-weight: 700;">Obsoleto (Deprecated).</span> No debe utilizarse en código moderno. Usar siempre <code>slice()</code>.</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>str.split(separador, [limite])</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">(delimitador string o regex)</td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Divide la cadena y retorna un <strong>Array</strong> con los fragmentos resultantes. <code>"a,b".split(",") &rarr; ["a", "b"]</code>.</td>
            </tr>
          </tbody>
        </table>

        <h4>E. Transformación, Limpieza y Relleno</h4>
        <ul>
          <li><code>str.toLowerCase()</code> / <code>str.toUpperCase()</code>: Conversión estándar a minúsculas o mayúsculas.</li>
          <li><code>str.toLocaleLowerCase()</code> / <code>str.toLocaleUpperCase()</code>: Respetando reglas lingüísticas locales.</li>
          <li><code>str.trim()</code>: Elimina espacios en blanco, tabuladores y saltos de línea al principio y al final.</li>
          <li><code>str.trimStart()</code> (o <code>trimLeft()</code>) / <code>str.trimEnd()</code> (o <code>trimRight()</code>): Limpieza selectiva de los extremos izquierdo o derecho.</li>
          <li><code>str.padStart(longitudObjetivo, [relleno])</code>: Rellena la cadena por la izquierda hasta alcanzar la longitud deseada. Esencial para enmascarar tarjetas (<code>"1234".padStart(8, "*") &rarr; "****1234"</code>) o formatear ceros a la izquierda (<code>"7".padStart(3, "0") &rarr; "007"</code>).</li>
          <li><code>str.padEnd(longitudObjetivo, [relleno])</code>: Rellena la cadena por la derecha.</li>
          <li><code>str.repeat(veces)</code>: Duplica la cadena el número especificado de veces.</li>
          <li><code>str.concat(...cadenas)</code>: Concatena cadenas (habitualmente reemplazado por el operador <code>+</code> o template literals).</li>
        </ul>

        <h4>F. Reemplazo Masivo y Comparación Lingüística</h4>
        <ul>
          <li><code>str.replace(patron, nuevoValor)</code>: Reemplaza la <strong>primera</strong> coincidencia si <code>patron</code> es un string. Para reemplazar todas con este método se requiere una RegExp con flag global (<code>/patron/g</code>).</li>
          <li><code>str.replaceAll(patron, nuevoValor)</code> (ES2021): Reemplaza <strong>todas</strong> las coincidencias del string sin requerir expresiones regulares.</li>
          <li><code>str.localeCompare(otraCadena, [locales], [opciones])</code>:
            <p>Compara dos cadenas según el orden alfabético del idioma del usuario o especificado. Devuelve <code>-1</code> si la cadena va antes en el diccionario, <code>1</code> si va después, y <code>0</code> si son equivalentes. <strong>Esencial para comparar palabras con tildes y letra 'ñ' en español:</strong></p>
            <pre style="background: var(--bg-code-editor); border: 1px solid rgba(87, 76, 67, 0.3); padding: 8px; border-radius: var(--radius-sm); font-family: var(--font-code); font-size: 0.85rem; color: #10b981;">
const palabra1 = "Álvaro";
const palabra2 = "Daniel";
console.log(palabra1.localeCompare(palabra2, "es")); // -1 ("Álvaro" va antes que "Daniel")
console.log("Ñoño".localeCompare("Nuria", "es"));    // 1 ("Ñoño" va después que "Nuria")
            </pre>
          </li>
          <li><code>str.normalize([forma])</code>: Normaliza caracteres diacríticos en Unicode (ej: descomponer <code>"é"</code> en <code>"e" + acento</code> con forma <code>"NFD"</code> para eliminar tildes fácilmente).</li>
        </ul>

        <h4>G. Métodos Estáticos del Constructor <code>String</code></h4>
        <ul>
          <li><code>String.fromCharCode(n1, n2, ...)</code>: Construye un string a partir de una secuencia de códigos UTF-16 (ej: <code>String.fromCharCode(65, 66, 67) &rarr; "ABC"</code>).</li>
          <li><code>String.fromCodePoint(p1, p2, ...)</code>: Soporta puntos de código Unicode de 32 bits (ej: <code>String.fromCodePoint(0x1F600) &rarr; "😀"</code>).</li>
          <li><code>String.raw\`plantilla\`</code>: Devuelve la cadena cruda sin procesar secuencias de escape como <code>\\n</code> o <code>\\t</code>.</li>
        </ul>
      `,
      callout: {
        type: 'pro-tip',
        title: 'Buenas Prácticas DAW: slice() frente a substring() y substr()',
        text: 'En pruebas y proyectos profesionales, utiliza <strong>siempre <code>slice()</code></strong> para recortar cadenas. Admite índices negativos de forma intuitiva (ej: <code>cadena.slice(-3)</code> para los 3 últimos caracteres), a diferencia de <code>substring()</code> (que trata negativos como 0 e invierte parámetros de forma impredecible). Desecha por completo <code>substr()</code>, ya que está marcada como obsoleta en el estándar ECMAScript.'
      },
      examples: [
        {
          id: 'ex-string-manipulation-pipeline',
          title: 'Ejemplo Práctico 5: Pipeline de Sanitización, Búsqueda, Máscaras con padStart y Normalización',
          description: 'Flujo completo de procesamiento de cadenas: limpieza de espacios, extracción con slice y at, formateo de números de cuenta con padStart y comparación con localeCompare.',
          initialCode: `// Demostración completa de métodos del objeto predefinido String
console.log("=== Pipeline de Manipulación de String ===");

// 1. Acceso a caracteres con at(-1) y slice
const curso = "Desarrollo Web en Entorno Cliente";
console.log("Primer carácter (at 0):", curso.at(0));
console.log("Último carácter (at -1):", curso.at(-1));
console.log("Últimas 7 letras (slice -7):", curso.slice(-7));

// 2. Limpieza y comprobación
const entradaUsuario = "   daw2_alumno@instituto.es   ";
const correoLimpio = entradaUsuario.trim().toLowerCase();
console.log("\\nCorreo limpio:", correoLimpio);
console.log("¿Empieza por 'daw2'?:", correoLimpio.startsWith("daw2"));
console.log("¿Contiene '@instituto'?:", correoLimpio.includes("@instituto"));
console.log("Dominio extraído con split:", correoLimpio.split("@")[1]);

// 3. Relleno y enmascaramiento con padStart y padEnd
const idFactura = 48;
const codigoFormateado = String(idFactura).padStart(6, "0");
console.log("\\nCódigo factura con padStart(6, '0'):", codigoFormateado); // "000048"

const numeroTarjeta = "4548123456789012";
const ultimos4 = numeroTarjeta.slice(-4);
const tarjetaEnmascarada = ultimos4.padStart(numeroTarjeta.length, "*");
console.log("Tarjeta enmascarada:", tarjetaEnmascarada); // "************9012"

// 4. Reemplazo masivo con replaceAll
const textoOriginal = "El servidor A y el servidor B reportan OK.";
const textoCambiado = textoOriginal.replaceAll("servidor", "nodo");
console.log("\\nReemplazo con replaceAll:", textoCambiado);

// 5. Comparación lingüística en español con localeCompare
const palabraA = "Álvaro";
const palabraB = "Daniel";
const comparacion = palabraA.localeCompare(palabraB, "es");
console.log("\\nComparación con localeCompare ('Álvaro' vs 'Daniel'):", comparacion);
if (comparacion < 0) {
  console.log(\`"\${palabraA}" se sitúa alfabéticamente antes que "\${palabraB}" en español.\`);
}`
        }
      ]
    },

    {
      id: 'apartado-date-gestion-temporal',
      title: '3.6 Objeto Nativo Date, Marcas de Tiempo y Formateo Internacional',
      criteriaRef: 'Criterio a)',
      description: 'Instanciación de fechas, marcas de tiempo Unix Epoch, manipulación de componentes temporales, cálculo de intervalos y formateo con Intl.DateTimeFormat.',
      theoryHtml: `
        <p>El objeto nativo <strong><code>Date</code></strong> representa un único instante temporal en milisegundos transcurridos desde el <strong>Unix Epoch</strong> (1 de enero de 1970 a las 00:00:00 UTC).</p>

        <h4>A. Formas de Instanciar un Objeto Date</h4>
        <ol>
          <li><code>new Date()</code>: Fecha y hora exacta en el instante de la ejecución en la zona horaria del cliente.</li>
          <li><code>new Date(milisegundos)</code>: Timestamp en ms desde el 1/1/1970 (ej: <code>new Date(0)</code> = 01/01/1970 UTC).</li>
          <li><code>new Date("2026-09-05T10:30:00Z")</code>: Parseo de cadena de fecha en formato estricto ISO 8601.</li>
          <li><code>new Date(año, mesIndice, dia, horas, minutos, segundos, ms)</code>: Parámetros numéricos separados.</li>
        </ol>

        <h4>B. La Trampa Histórica de los Meses en JavaScript</h4>
        <div style="background: rgba(239, 68, 68, 0.1); border-left: 4px solid #ef4444; padding: 12px; margin: 12px 0; border-radius: var(--radius-sm);">
          <strong>¡Cuidado en los Exámenes de FP!</strong> Los meses en JavaScript están <strong>indexados en base 0</strong>:
          <ul>
            <li><code>0</code> = Enero, <code>1</code> = Febrero, ..., <code>8</code> = <strong>Septiembre</strong>, ..., <code>11</code> = Diciembre.</li>
            <li>En cambio, los días del mes (<code>getDate()</code>) van del <code>1</code> al <code>31</code>.</li>
            <li>El día de la semana (<code>getDay()</code>) va del <code>0</code> (Domingo) al <code>6</code> (Sábado).</li>
          </ul>
        </div>

        <h4>C. Métodos Getters y Setters (Locales vs UTC)</h4>
        <ul>
          <li><code>getFullYear()</code> / <code>setFullYear(año)</code>: Año con 4 dígitos (no usar el obsoleto <code>getYear()</code>).</li>
          <li><code>getMonth()</code>: Devuelve el índice del mes (0 a 11).</li>
          <li><code>getDate()</code>: Día del mes (1 a 31).</li>
          <li><code>getHours()</code>, <code>getMinutes()</code>, <code>getSeconds()</code>, <code>getMilliseconds()</code>: Componentes horarios.</li>
          <li><code>getTime()</code> / <code>Date.now()</code>: Devuelve el valor numérico en milisegundos (ideal para aritmética de fechas).</li>
        </ul>

        <h4>D. Aritmética Temporal: Diferencia entre Fechas</h4>
        <p>Para calcular la diferencia de días entre dos fechas, se restan sus timestamps en milisegundos y se divide por la cantidad de milisegundos en un día natural (<code>1000 * 60 * 60 * 24 = 86.400.000 ms</code>):</p>
        <pre style="background: var(--bg-code-editor); border: 1px solid rgba(87, 76, 67, 0.3); padding: 12px; border-radius: var(--radius-sm); font-family: var(--font-code); font-size: 0.85rem; color: #38bdf8;">
const msPorDia = 1000 * 60 * 60 * 24;
const diasDiferencia = Math.floor(Math.abs(fechaB.getTime() - fechaA.getTime()) / msPorDia);
        </pre>

        <h4>E. Formateo Moderno con <code>Intl.DateTimeFormat</code></h4>
        <p>La API nativa de internacionalización <code>Intl.DateTimeFormat</code> permite formatear fechas de acuerdo a la localización cultural del usuario sin librerías externas pesadas (como Moment.js):</p>
        <pre style="background: var(--bg-code-editor); border: 1px solid rgba(87, 76, 67, 0.3); padding: 12px; border-radius: var(--radius-sm); font-family: var(--font-code); font-size: 0.85rem; color: #fbd38d;">
const formateador = new Intl.DateTimeFormat('es-ES', {
  dateStyle: 'full',
  timeStyle: 'short'
});
console.log(formateador.format(new Date())); // "sábado, 5 de septiembre de 2026, 12:30"
        </pre>
      `,
      callout: {
        type: 'fp-exam',
        title: 'Pregunta Clásica: getDay() vs getDate()',
        text: 'Nunca confundas <code>getDate()</code> con <code>getDay()</code>: <code>getDate()</code> devuelve el número del día del mes (ej: 25 de mayo -> 25). <code>getDay()</code> devuelve el día de la semana (0 para Domingo, 1 para Lunes, ..., 5 para Viernes).'
      },
      examples: [
        {
          id: 'ex-date-calc-difference',
          title: 'Ejemplo Práctico 6: Cálculo de Plazos de Entrega y Formateo Internacional',
          description: 'Cálculo de días restantes hasta una fecha de entrega límite de un proyecto DAW y formateo en español.',
          initialCode: `// Fecha actual vs Fecha límite de entrega de proyecto
const hoy = new Date();
// 15 de Octubre de 2026 (mes 9 en base 0):
const fechaLimite = new Date(2026, 9, 15, 23, 59, 59);

const diferenciaMs = fechaLimite.getTime() - hoy.getTime();
const msPorDia = 1000 * 60 * 60 * 24;
const diasRestantes = Math.ceil(diferenciaMs / msPorDia);

console.log("Fecha actual:", hoy.toLocaleDateString("es-ES"));
console.log("Fecha límite:", fechaLimite.toLocaleDateString("es-ES"));
console.log(\`Plazo disponible: \${diasRestantes} días naturales restantes.\`);

// Formateo formal para acta de departamento
const formatoOficial = new Intl.DateTimeFormat("es-ES", {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
});

console.log("Acta oficial fijada el:", formatoOficial.format(fechaLimite));`
        }
      ]
    },

    {
      id: 'apartado-regexp-cadenas',
      title: '3.7 Expresiones Regulares Nativas (RegExp) y Métodos de Cadena',
      criteriaRef: 'Criterios a), h)',
      description: 'Definición de patrones literales y con constructor, modificadores (flags), clases de caracteres, cuantificadores, métodos test() / exec() y métodos de String asociados.',
      theoryHtml: `
        <p>Una <strong>Expresión Regular (RegExp)</strong> es un objeto predefinido en JavaScript que describe un patrón formal de búsqueda y manipulación de texto.</p>

        <h4>A. Creación de Expresiones Regulares</h4>
        <ul>
          <li><strong>Notación Literal (Recomendada)</strong>: <code>const regex = /^[0-9]{8}[A-Z]$/i;</code>. Se compila en tiempo de parseo del script.</li>
          <li><strong>Constructor <code>new RegExp(patron, flags)</code></strong>: <code>const regex = new RegExp("^[0-9]{8}[A-Z]$", "i");</code>. Necesario cuando el patrón se construye dinámicamente en tiempo de ejecución. Recuerda escapar las barras: <code>"\\\\d+"</code>.</li>
        </ul>

        <h4>B. Modificadores Principales (Flags)</h4>
        <ul>
          <li><code>g</code> (Global): Busca todas las coincidencias en el texto, en lugar de detenerse tras la primera.</li>
          <li><code>i</code> (Case-Insensitive): Ignora diferencias entre mayúsculas y minúsculas.</li>
          <li><code>m</code> (Multilínea): Modifica <code>^</code> y <code>$</code> para que coincidan con el inicio y fin de cada línea individual.</li>
          <li><code>u</code> (Unicode): Habilita soporte completo para caracteres Unicode y emojis.</li>
        </ul>

        <h4>C. Elementos de la Sintaxis de Expresiones Regulares</h4>
        <table style="width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 0.88rem;">
          <thead>
            <tr style="background: rgba(255,255,255,0.06); text-align: left;">
              <th style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Símbolo</th>
              <th style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Significado</th>
              <th style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Ejemplo</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>^</code> / <code>$</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Anclas de inicio y fin de cadena completa</td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>/^DAW/</code> empieza por "DAW"</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>\\d</code> / <code>\\D</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Dígito numérico <code>[0-9]</code> / No dígito</td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>/\\d{3}/</code> tres números</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>\\w</code> / <code>\\W</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Carácter alfanumérico <code>[a-zA-Z0-9_]</code> / No alfanumérico</td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>/\\w+/</code> identificador</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>\\s</code> / <code>\\S</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Espacio en blanco, tabulador, salto de línea / No espacio</td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>/\\s+/</code> separar por espacios</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>+</code> / <code>*</code> / <code>?</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">1 o más / 0 o más / Opcional (0 o 1)</td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>/https?/</code> http o https</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>{n,m}</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Cuantificador de repetición: entre n y m veces</td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>/\\d{4,6}/</code> entre 4 y 6 cifras</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>(patron)</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Grupo de captura: aísla subpartes referenciables con <code>$1</code>, <code>$2</code></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><code>/(\\w+)@(\\w+\\.\\w+)/</code></td>
            </tr>
          </tbody>
        </table>

        <h4>D. Métodos del Objeto RegExp vs Métodos de String</h4>
        <ul>
          <li><code>regex.test(cadena)</code>: Devuelve <code>true</code> o <code>false</code>. El método más rápido y eficiente para validaciones.</li>
          <li><code>regex.exec(cadena)</code>: Devuelve un array con la coincidencia y grupos de captura, o <code>null</code>.</li>
          <li><code>string.match(regex)</code>: Devuelve array de coincidencias.</li>
          <li><code>string.replace(regex, reemplazo)</code>: Sustituye coincidencias. Si se usan grupos de captura, se referencian con <code>$1</code>, <code>$2</code>, etc.</li>
        </ul>
      `,
      callout: {
        type: 'fp-exam',
        title: 'Trampa Devastadora en Exámenes: regex.test() con flag /g',
        text: 'Si declaras una RegExp con el flag global <code>/g</code> (ej: <code>const r = /abc/g;</code>), el objeto almacena el puntero interno <code>r.lastIndex</code>. Al llamar consecutivamente <code>r.test("abc")</code>: la primera vez devolverá <code>true</code> y avanzará <code>lastIndex = 3</code>; ¡la segunda vez sobre la misma cadena devolverá <code>false</code>! Para validaciones simples con <code>test()</code>, <strong>NUNCA uses el flag /g</strong>.'
      },
      examples: [
        {
          id: 'ex-regexp-validator-replace',
          title: 'Ejemplo Práctico 7: Validación de Formatos y Reemplazo con Grupos de Captura',
          description: 'Validación de código postal español (5 dígitos, provincias 01 a 52) y reordenación de fechas con grupos de captura.',
          initialCode: `// 1. Validador de Código Postal de España (01000 a 52999)
const regexCP = /^(0[1-9]|[1-4][0-9]|5[0-2])\\d{3}$/;

console.log("¿30001 (Murcia) es válido?:", regexCP.test("30001"));
console.log("¿28013 (Madrid) es válido?:", regexCP.test("28013"));
console.log("¿99123 (Provincia inexistente)?:", regexCP.test("99123"));
console.log("¿Texto '30001a'?:", regexCP.test("30001a"));

// 2. Transformación de formato de fecha usando Grupos de Captura:
// Convertir de "AAAA-MM-DD" a "DD/MM/AAAA"
const fechaIso = "2026-09-05";
const regexFecha = /^(\\d{4})-(\\d{2})-(\\d{2})$/;

const fechaEspañola = fechaIso.replace(regexFecha, "$3/$2/$1");
console.log(\`Transformación: \${fechaIso} => \${fechaEspañola}\`);`
        }
      ]
    },

    {
      id: 'apartado-webstorage-json',
      title: '3.8 Persistencia en Cliente: Web Storage (localStorage, sessionStorage) y Serialización JSON',
      criteriaRef: 'Criterios a), g), h)',
      description: 'Almacenamiento clave-valor estructurado con localStorage y sessionStorage, cuotas y ciclo de vida, serialización con el objeto nativo JSON y eventos storage.',
      theoryHtml: `
        <p>Para persistir información en el navegador sin depender de cookies ni sobrecargar las cabeceras HTTP, el estándar HTML5 introdujo la <strong>Web Storage API</strong> (compuesta por <code>localStorage</code> y <code>sessionStorage</code>), complementada con el objeto nativo <strong><code>JSON</code></strong> para estructurar datos complejos.</p>

        <h4>A. De las Cookies a Web Storage: Ventajas Técnicas</h4>
        <table style="width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 0.88rem;">
          <thead>
            <tr style="background: rgba(255,255,255,0.06); text-align: left;">
              <th style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Característica</th>
              <th style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">localStorage</th>
              <th style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">sessionStorage</th>
              <th style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Cookies HTTP (Histórico)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><strong>Persistencia</strong></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Permanente (hasta borrado explícito del usuario o por código)</td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Temporal (se destruye al cerrar la pestaña o ventana)</td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Definida por <code>max-age</code> o <code>expires</code></td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><strong>Ámbito (Scope)</strong></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Mismo origen (protocolo + dominio + puerto) compartido por todas las pestañas</td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Mismo origen pero <em>aislado por pestaña/ventana individual</em></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Mismo dominio y rutas (path) especificadas</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><strong>Capacidad</strong></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">~5 MB a 10 MB por origen</td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">~5 MB por origen y pestaña</td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Apenas 4 KB por cookie</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><strong>Tráfico de Red</strong></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">100% cliente (nunca se envía en peticiones HTTP)</td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">100% cliente (nunca se envía en peticiones HTTP)</td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Se envía automáticamente en CADA petición HTTP</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);"><strong>API</strong></td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Interfaz <code>Storage</code> limpia y orientada a objetos</td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Interfaz <code>Storage</code> limpia y orientada a objetos</td>
              <td style="padding: 8px; border: 1px solid rgba(255,255,255,0.1);">Manipulación compleja de cadena con <code>document.cookie</code></td>
            </tr>
          </tbody>
        </table>

        <h4>B. La Interfaz Común <code>Storage</code>: Métodos y Propiedades</h4>
        <p>Tanto <code>window.localStorage</code> como <code>window.sessionStorage</code> implementan exactamente los mismos métodos sincrónicos:</p>
        <ul>
          <li><code>storage.setItem(clave, valor)</code>: Almacena el valor asociado a la clave. <strong>¡Atención crítica!</strong> Los valores siempre se convierten internamente a <code>string</code>.</li>
          <li><code>storage.getItem(clave)</code>: Devuelve el valor textual almacenado o <code>null</code> si la clave no existe.</li>
          <li><code>storage.removeItem(clave)</code>: Elimina la clave y su valor del almacén.</li>
          <li><code>storage.clear()</code>: Vacía completamente todos los pares clave-valor almacenados para ese origen.</li>
          <li><code>storage.key(indice)</code>: Retorna el nombre de la clave en la posición indicada (0 a <code>length - 1</code>).</li>
          <li><code>storage.length</code>: Propiedad numérica que indica la cantidad de claves almacenadas.</li>
        </ul>

        <h4>C. Serialización y Deserialización Segura con <code>JSON</code></h4>
        <p>Dado que Web Storage solo guarda cadenas de texto, para almacenar números, booleanos u otros datos sin perder su formato o precisión se utiliza el objeto nativo <strong><code>JSON</code></strong>:</p>
        <pre style="background: var(--bg-code-editor); border: 1px solid rgba(87, 76, 67, 0.3); padding: 12px; border-radius: var(--radius-sm); font-family: var(--font-code); font-size: 0.85rem; color: #fbd38d;">
// 1. Escritura: Conversión a cadena de texto JSON -> localStorage
const puntuacionRecord = 9500;
localStorage.setItem("record_actual", JSON.stringify(puntuacionRecord));

// 2. Lectura Segura: localStorage -> Parseo con JSON.parse y try/catch
let puntuacionRecuperada = 0;
try {
  const datoCrudo = localStorage.getItem("record_actual");
  if (datoCrudo !== null) {
    puntuacionRecuperada = JSON.parse(datoCrudo);
  }
} catch (error) {
  console.error("Error al procesar JSON de almacenamiento:", error.message);
}
console.log("Puntuación:", puntuacionRecuperada, typeof puntuacionRecuperada); // 9500 "number"
        </pre>

        <h4>D. Gestión de Errores: La Excepción <code>QuotaExceededError</code></h4>
        <p>Cuando el almacén alcanza el límite de memoria asignado por el navegador (~5 MB por origen) o cuando el usuario navega en modos ultra-restrictivos de privacidad, <code>setItem()</code> lanza una excepción de tipo <code>DOMException: QuotaExceededError</code>. Por esta razón, las escrituras en almacenamiento persistente deben estar protegidas dentro de un bloque <code>try / catch</code>.</p>

        <h4>E. Sincronización Multi-Pestaña con el Evento <code>storage</code></h4>
        <p>Cuando un script de una pestaña modifica <code>localStorage</code>, el navegador emite automáticamente un evento <code>storage</code> en el objeto <code>window</code> de <strong>todas las demás pestañas abiertas del mismo origen</strong> (no se dispara en la misma pestaña que provocó el cambio). Este mecanismo del BOM permite sincronizar estados o carritos de compra entre pestañas en tiempo real.</p>
      `,
      callout: {
        type: 'architecture',
        title: 'Persistencia de Tipos en Web Storage',
        text: '<code>localStorage</code> y <code>sessionStorage</code> solo almacenan cadenas de texto. Si guardas un número con <code>localStorage.setItem("edad", 25)</code>, al leerlo con <code>getItem("edad")</code> obtendrás la cadena <code>"25"</code>. Para preservar o recuperar el tipo de dato primitivo original, se utiliza conversión explícita (como <code>Number()</code>) o la serialización nativa con <code>JSON.stringify()</code> y <code>JSON.parse()</code>.'
      },
      examples: [
        {
          id: 'ex-webstorage-json-manager',
          title: 'Ejemplo Práctico 8: Gestor de Persistencia y Preferencias con Web Storage y JSON',
          description: 'Persistencia directa con localStorage, verificación de tipos textuales, conversión explícita y serialización/deserialización con JSON.',
          initialCode: `// Demostración de persistencia en el navegador con localStorage y JSON
console.log("=== Persistencia con Web Storage y JSON ===");

// 1. Guardar pares clave-valor en localStorage
localStorage.setItem("temaVisual", "dark");
localStorage.setItem("tamanoFuente", "18");
localStorage.setItem("sesionActiva", "true");

console.log("1. Total de elementos almacenados en localStorage:", localStorage.length);

// 2. Recuperar valores y comprobar que siempre son de tipo String
const temaRecuperado = localStorage.getItem("temaVisual");
const fuenteRecuperada = localStorage.getItem("tamanoFuente");
const sesionRecuperada = localStorage.getItem("sesionActiva");

console.log("\\n2. Valores recuperados:");
console.log("Tema:", temaRecuperado, "(tipo:", typeof temaRecuperado, ")");
console.log("Fuente:", fuenteRecuperada, "(tipo:", typeof fuenteRecuperada, ")");
console.log("Sesión:", sesionRecuperada, "(tipo:", typeof sesionRecuperada, ")");

// 3. Conversión explícita necesaria con tipos primitivos
const tamanoNumerico = Number(fuenteRecuperada);
const esSesionBooleana = (sesionRecuperada === "true");
console.log("Fuente convertida a número:", tamanoNumerico, "(tipo:", typeof tamanoNumerico, ")");
console.log("Sesión convertida a booleano:", esSesionBooleana, "(tipo:", typeof esSesionBooleana, ")");

// 4. Uso del objeto nativo JSON para serializar y deserializar valores
const numeroOriginal = 1500;
const jsonNumero = JSON.stringify(numeroOriginal);
console.log("\\n3. Serialización JSON de número:", jsonNumero, "(tipo:", typeof jsonNumero, ")");

const numeroParseado = JSON.parse(jsonNumero);
console.log("Deserialización con JSON.parse():", numeroParseado, "(tipo:", typeof numeroParseado, ")");

// 5. Comprobar existencia y eliminar claves
console.log("\\n4. Comprobación y borrado:");
console.log("¿Existe 'temaVisual'?:", localStorage.getItem("temaVisual") !== null);
console.log("¿Existe 'claveInexistente'?:", localStorage.getItem("claveInexistente") !== null);

localStorage.removeItem("sesionActiva");
console.log("Tras eliminar 'sesionActiva', total de claves restantes:", localStorage.length);`
        }
      ]
    }
  ],

  // =========================================================================
  // BATERÍA DE 14 PREGUNTAS DE AUTOEVALUACIÓN (TIPO TEST DE EXAMEN FP)
  // Con explicaciones pedagógicas exhaustivas basadas en los criterios a) a h)
  // =========================================================================
  quizzes: [
    {
      id: 'quiz-ra3-1',
      difficulty: 'Examen FP',
      difficultyClass: 'diff-examen',
      topicTag: 'BOM: Objeto Global window',
      question: 'En el navegador, tras ejecutar el siguiente código en el ámbito global superior, ¿qué mostrará la consola?',
      codeSnippet: `var alumno = "Marcos";
let modulo = "DAW Cliente";
const centro = "IES FP";

console.log(window.alumno, window.modulo, window.centro);`,
      options: [
        '"Marcos" "DAW Cliente" "IES FP"',
        '"Marcos" undefined undefined',
        'undefined undefined undefined',
        'Lanza un ReferenceError: modulo is not defined'
      ],
      correctIndex: 1,
      explanation: 'En JavaScript del navegador, las variables declaradas con "var" en el ámbito global se añaden como propiedades del objeto "window" (window.alumno = "Marcos"). Por el contrario, las declaraciones con "let" y "const" (introducidas en ES6) residen en el ámbito léxico del script (Declarative Environment Record) y NO se vinculan a window. Por tanto, window.modulo y window.centro devuelven undefined.'
    },

    {
      id: 'quiz-ra3-2',
      difficulty: 'Examen FP',
      difficultyClass: 'diff-examen',
      topicTag: 'BOM: location vs History',
      question: '¿Cuál es la diferencia fundamental entre ejecutar window.location.assign(url) y window.location.replace(url)?',
      codeSnippet: `// Opción A:
window.location.assign("https://fp.edu/login");

// Opción B:
window.location.replace("https://fp.edu/login");`,
      options: [
        'assign() solo admite URLs relativas mientras que replace() requiere URLs absolutas',
        'replace() sustituye la entrada de la página actual en el historial de sesión, impidiendo que el usuario vuelva atrás con el botón del navegador',
        'assign() recarga la caché del navegador mientras que replace() hace una recarga forzada desde el servidor',
        'No hay ninguna diferencia; replace() es simplemente un alias moderno de assign()'
      ],
      correctIndex: 1,
      explanation: '"location.assign(url)" añade la nueva URL a la pila de navegación del historial, permitiendo al usuario regresar a la página anterior mediante el botón Atrás. En cambio, "location.replace(url)" sobreescribe la página actual en la sesión del historial, impidiendo volver a ella con el botón Atrás. Esta técnica es obligatoria tras procesar formularios de pago o autenticación para evitar reenvíos accidentales.'
    },

    {
      id: 'quiz-ra3-3',
      difficulty: 'Medio',
      difficultyClass: 'diff-medio',
      topicTag: 'BOM: screen vs inner dimensions',
      question: 'Un usuario tiene un monitor de resolución 1920x1080 píxeles, con una barra de tareas de Windows de 40 píxeles de altura. ¿Qué propiedad nos indicará la altura neta disponible para el navegador?',
      codeSnippet: `const h1 = window.screen.height;
const h2 = window.screen.availHeight;
const h3 = window.innerHeight;`,
      options: [
        'window.screen.height (devolverá 1040)',
        'window.screen.availHeight (devolverá 1040, descontando la barra de tareas)',
        'window.innerHeight (devolverá siempre 1080)',
        'window.outerHeight (que coincide obligatoriamente con screen.height)'
      ],
      correctIndex: 1,
      explanation: '"screen.height" mide la resolución física total del monitor (1080px). "screen.availHeight" mide el espacio vertical disponible para ventanas del sistema operativo, restando la barra de tareas fija u otros elementos del sistema (1080 - 40 = 1040px). Por su parte, "window.innerHeight" mide el viewport interior de la ventana del navegador (descontando pestañas, barra de marcadores e inspección DevTools).'
    },

    {
      id: 'quiz-ra3-4',
      difficulty: 'Examen FP',
      difficultyClass: 'diff-examen',
      topicTag: 'BOM: Diálogos Modales y Event Loop',
      question: '¿Qué consecuencia técnica directa ocurre en el navegador al ejecutarse una llamada a window.alert() o window.prompt()?',
      codeSnippet: `console.log("Paso 1: Antes del diálogo");
alert("Atención: Mensaje del sistema");
console.log("Paso 2: Después del diálogo");`,
      options: [
        'alert() se ejecuta en segundo plano y el navegador continúa ejecutando código sin esperar al usuario',
        'alert() detiene síncronamente el hilo principal (UI Thread), congelando la ejecución del código y el renderizado hasta que el usuario pulse Aceptar',
        'alert() lanza un error en tiempo de ejecución si se invoca dentro de un script de cliente',
        'El navegador omite automáticamente la llamada a alert() en entornos de desarrollo modernos'
      ],
      correctIndex: 1,
      explanation: 'Los métodos de diálogo modal clásicos (alert, confirm, prompt) son síncronos y bloqueantes: suspenden la ejecución del hilo principal de JavaScript y congelan el renderizado del navegador hasta que el usuario interactúe y cierre la ventana modal.'
    },

    {
      id: 'quiz-ra3-5',
      difficulty: 'Examen FP',
      difficultyClass: 'diff-examen',
      topicTag: 'String: Métodos de Extracción y Negativos',
      question: '¿Cuál es el resultado de evaluar "DAW-Cliente".slice(-7) y por qué se recomienda frente a substring()?',
      codeSnippet: `const modulo = "DAW-Cliente";
const resultado = modulo.slice(-7);
console.log(resultado);`,
      options: [
        'Devuelve "Cliente", porque slice() admite índices negativos computando desde el final de la cadena hacia atrás',
        'Devuelve undefined, ya que en JavaScript los índices de String nunca pueden ser negativos',
        'Lanza un RangeError en tiempo de ejecución',
        'Devuelve "DAW-Cli" contando 7 posiciones desde el inicio'
      ],
      correctIndex: 0,
      explanation: 'El método "str.slice(inicio, fin)" es el estándar recomendado para extraer subcadenas en JavaScript moderno porque admite índices negativos: "-7" indica comenzar a contar 7 caracteres antes del final de la cadena ("Cliente"). En contraste, el método clásico "substring(-7)" trata cualquier valor negativo como 0, devolviendo la cadena completa desde el principio.'
    },

    {
      id: 'quiz-ra3-6',
      difficulty: 'Examen FP',
      difficultyClass: 'diff-examen',
      topicTag: 'Math: Aleatoriedad en Rango',
      question: '¿Cuál de las siguientes expresiones genera con total certeza un número entero aleatorio entre 10 y 20 (ambos inclusive)?',
      codeSnippet: `// Opciones para generar entero en rango cerrado [10, 20]:
const n1 = Math.floor(Math.random() * 10) + 10;
const n2 = Math.floor(Math.random() * 11) + 10;
const n3 = Math.round(Math.random() * 10) + 10;
const n4 = Math.ceil(Math.random() * 11) + 10;`,
      options: [
        'n1: Math.floor(Math.random() * 10) + 10;',
        'n2: Math.floor(Math.random() * 11) + 10;',
        'n3: Math.round(Math.random() * 10) + 10;',
        'n4: Math.ceil(Math.random() * 11) + 10;'
      ],
      correctIndex: 1,
      explanation: 'La amplitud de un rango cerrado [min, max] es (max - min + 1). Para [10, 20] es (20 - 10 + 1) = 11 posibles enteros. Math.random() * 11 produce un número en [0, 10.999...]. Aplicando Math.floor() obtenemos enteros equiprobables del 0 al 10. Al sumarle min (10), el resultado es exactamente un número entero del 10 al 20 inclusive.'
    },

    {
      id: 'quiz-ra3-7',
      difficulty: 'Medio',
      difficultyClass: 'diff-medio',
      topicTag: 'Math: Redondeo de Negativos',
      question: '¿Cuáles son los resultados de evaluar Math.floor(-3.7) y Math.trunc(-3.7)?',
      codeSnippet: `console.log(Math.floor(-3.7), Math.trunc(-3.7));`,
      options: [
        '-3 y -3',
        '-4 y -3',
        '-3 y -4',
        '-4 y -4'
      ],
      correctIndex: 1,
      explanation: '"Math.floor(x)" siempre redondea hacia el entero inferior (hacia el infinito negativo); como -4 es menor que -3.7, Math.floor(-3.7) da -4. En cambio, "Math.trunc(x)" (introducido en ES6) simplemente descarta la parte decimal sin redondear, devolviendo -3.'
    },

    {
      id: 'quiz-ra3-8',
      difficulty: 'Examen FP',
      difficultyClass: 'diff-examen',
      topicTag: 'Date: Índice de Meses',
      question: 'Al ejecutar new Date(2026, 4, 15), ¿a qué fecha natural del calendario se refiere?',
      codeSnippet: `const examen = new Date(2026, 4, 15);
console.log(examen.getMonth());`,
      options: [
        '15 de Abril de 2026',
        '15 de Mayo de 2026',
        '4 de Enero de 2026',
        '4 de Mayo de 2026'
      ],
      correctIndex: 1,
      explanation: 'En JavaScript los meses son 0-indexados (Enero = 0, Febrero = 1, Marzo = 2, Abril = 3, Mayo = 4). Por tanto, pasar el número 4 como segundo argumento al constructor de Date representa el mes de Mayo. El día del mes es el 15.'
    },

    {
      id: 'quiz-ra3-9',
      difficulty: 'Medio',
      difficultyClass: 'diff-medio',
      topicTag: 'Date: Diferencia Temporal',
      question: 'Para calcular la cantidad exacta de días completos entre dos instancias de Date en JavaScript, ¿cuál es el cálculo correcto?',
      codeSnippet: `const fInicio = new Date("2026-09-01");
const fFin = new Date("2026-09-11");
// ¿Cómo calcular los días de diferencia?`,
      options: [
        'fFin.getDate() - fInicio.getDate();',
        '(fFin.getTime() - fInicio.getTime()) / (1000 * 60 * 60 * 24);',
        'fFin.getDay() - fInicio.getDay();',
        'Date.parse(fFin) - Date.parse(fInicio); sin dividir por nada'
      ],
      correctIndex: 1,
      explanation: 'Restar fFin.getDate() solo funciona dentro del mismo mes calendario y falla en cambios de mes o año. El método estándar consiste en restar los milisegundos Epoch obtenidos con getTime() y dividir el resultado entre los milisegundos que componen un día natural (1000 ms * 60 s * 60 min * 24 h = 86.400.000 ms).'
    },

    {
      id: 'quiz-ra3-10',
      difficulty: 'Avanzado',
      difficultyClass: 'diff-examen',
      topicTag: 'RegExp: El Peligro del Flag /g y lastIndex',
      question: '¿Qué imprimirá por consola el siguiente fragmento con RegExp.test() repetido?',
      codeSnippet: `const patron = /daw/g;
const texto = "daw";

console.log(patron.test(texto));
console.log(patron.test(texto));`,
      options: [
        'true y true',
        'true y false',
        'false y false',
        'Lanza un TypeError en la segunda llamada'
      ],
      correctIndex: 1,
      explanation: 'Cuando una RegExp contiene el flag global "/g", el objeto conserva un estado interno en la propiedad mutable "patron.lastIndex". En la primera llamada, test() encuentra la coincidencia en el índice 0 y actualiza lastIndex a 3 (el final de la coincidencia). En la segunda llamada, la búsqueda comienza en el índice 3, donde ya no hay texto coincidente, devolviendo false y reseteando lastIndex a 0.'
    },

    {
      id: 'quiz-ra3-11',
      difficulty: 'Medio',
      difficultyClass: 'diff-medio',
      topicTag: 'RegExp: Grupos de Captura en Replace',
      question: '¿Cuál será el contenido de la variable "resultado" tras ejecutar este reemplazo?',
      codeSnippet: `const codigo = "PROYECTO-2026";
const resultado = codigo.replace(/^([A-Z]+)-(\\d{4})$/, "$2::$1");
console.log(resultado);`,
      options: [
        '"PROYECTO-2026"',
        '"$2::$1"',
        '"2026::PROYECTO"',
        '"2026-PROYECTO"'
      ],
      correctIndex: 2,
      explanation: 'Los paréntesis definen grupos de captura numerados: el primer grupo ($1) captura las letras ("PROYECTO") y el segundo grupo ($2) captura los cuatro dígitos ("2026"). En la cadena de sustitución, "$2::$1" coloca primero el segundo grupo seguido de "::" y el primer grupo, dando "2026::PROYECTO".'
    },

    {
      id: 'quiz-ra3-12',
      difficulty: 'Examen FP',
      difficultyClass: 'diff-examen',
      topicTag: 'JSON: Tipos de Datos y Serialización',
      question: 'Al utilizar el objeto nativo JSON para serializar y deserializar datos primitivos, ¿cuál es el resultado de evaluar el siguiente código?',
      codeSnippet: `const datoOriginal = 42;
const serializado = JSON.stringify(datoOriginal);
const deserializado = JSON.parse(serializado);

console.log(typeof serializado, typeof deserializado);`,
      options: [
        '"string" "number"',
        '"number" "string"',
        '"string" "string"',
        '"number" "number"'
      ],
      correctIndex: 0,
      explanation: '"JSON.stringify(42)" convierte el número a su representación textual en formato JSON, devolviendo la cadena "42" (de tipo string). Posteriormente, "JSON.parse("42")" procesa dicha cadena y reconstruye el valor primitivo numérico 42 (de tipo number).'
    },

    {
      id: 'quiz-ra3-13',
      difficulty: 'Examen FP',
      difficultyClass: 'diff-examen',
      topicTag: 'Web Storage: localStorage vs sessionStorage',
      question: '¿Cuál es la diferencia fundamental en persistencia y ámbito de aislamiento entre localStorage y sessionStorage?',
      codeSnippet: `// Ventana A y Ventana B abiertas en el mismo navegador hacia https://mi-instituto.es
localStorage.setItem("tema", "dark");
sessionStorage.setItem("token_temporal", "xyz-123");`,
      options: [
        'localStorage se comparte entre todas las pestañas/ventanas del mismo origen y persiste tras cerrar el navegador; sessionStorage solo vive en esa pestaña específica y se destruye al cerrarla',
        'sessionStorage se guarda en el servidor web mediante peticiones HTTP automáticas, mientras que localStorage se guarda en cliente',
        'localStorage tiene un límite de 4 KB y sessionStorage permite almacenar hasta 500 MB',
        'No existe ninguna diferencia funcional; sessionStorage es simplemente el nombre antiguo de localStorage en navegadores heredados'
      ],
      correctIndex: 0,
      explanation: '"localStorage" ofrece almacenamiento permanente con ámbito por origen (protocolo + dominio + puerto) compartido entre todas las pestañas y ventanas del navegador. Por su parte, "sessionStorage" mantiene los datos única y exclusivamente mientras la pestaña o ventana permanezca abierta (sobrevive a recargas con F5, pero se destruye inmediatamente al cerrar la pestaña), sin compartirse con otras pestañas aunque compartan el mismo origen.'
    },

    {
      id: 'quiz-ra3-14',
      difficulty: 'Medio',
      difficultyClass: 'diff-medio',
      topicTag: 'Web Storage: Tipos y Almacenamiento Textual',
      question: '¿Qué tipo de dato y valor devuelve localStorage.getItem("puntuacion") tras ejecutar el siguiente código?',
      codeSnippet: `localStorage.setItem("puntuacion", 100);

const recuperado = localStorage.getItem("puntuacion");
console.log(typeof recuperado, recuperado);`,
      options: [
        '"string" con el valor "100", ya que Web Storage siempre almacena y retorna los valores como cadenas de texto',
        '"number" con el valor 100, preservando el tipo primitivo original sin alteraciones',
        'null, porque setItem() rechaza silenciosamente cualquier valor que no sea de tipo string',
        'Lanza una excepción de tipo TypeError en tiempo de ejecución'
      ],
      correctIndex: 0,
      explanation: 'La Web Storage API (localStorage y sessionStorage) solo almacena cadenas de texto. Cuando se pasa un valor no textual como segundo parámetro de setItem() (en este caso el número 100), JavaScript ejecuta internamente String(100), guardándolo como "100". Al recuperarlo con getItem(), el resultado devuelto es siempre de tipo "string", requiriendo conversión explícita con Number() o JSON.parse() si se desea operar numéricamente.'
    }
  ],

  // =========================================================================
  // BATERÍA DE 8 RETOS DE PROGRAMACIÓN GUIADA (CODING CHALLENGES)
  // Con suites de pruebas unitarias automáticas evaluadas en evaluator.js
  // =========================================================================
  challenges: [
    {
      id: 'challenge-ra3-1',
      title: 'Reto 1: Extractor y Validador de Parámetros de URL con URLSearchParams',
      difficulty: 'Básico',
      topicTag: 'BOM: location & search',
      type: 'variable',
      targetVars: ['existeParametro', 'valorParametro', 'totalParametros'],
      instructions: `En el desarrollo web cliente, procesar la cadena de consulta (query string) de una URL es una tarea habitual mediante el objeto nativo del BOM <code>URLSearchParams</code>:
      <ul>
        <li>Dada la variable de entrada <code>cadenaQuery</code> (que puede comenzar con <code>?</code> o no, o estar vacía) y la variable <code>parametroBuscado</code> (nombre del parámetro a consultar).</li>
        <li>Instancia un objeto <code>URLSearchParams</code> a partir de <code>cadenaQuery</code>.</li>
        <li>Asigna a <code>existeParametro</code> un booleano (<code>true</code> o <code>false</code>) indicando si <code>parametroBuscado</code> está presente en la consulta mediante el método <code>has()</code>.</li>
        <li>Asigna a <code>valorParametro</code> el valor de dicho parámetro obtenido con <code>get()</code>. Si el parámetro no existe o la cadena está vacía, debe contener una cadena vacía <code>""</code>.</li>
        <li>Asigna a <code>totalParametros</code> el número de parámetros presentes en la consulta (contando las claves devueltas con <code>keys()</code> o mediante la propiedad <code>size</code>). Si la cadena está vacía, debe ser <code>0</code>.</li>
      </ul>`,
      starterCode: `// Variables de entrada (query string simulada y parámetro a buscar):
let cadenaQuery = "?modulo=0612&ciclo=DAW&curso=2";
let parametroBuscado = "ciclo";

// Variables de resultado:
let existeParametro = false;
let valorParametro = "";
let totalParametros = 0;

// TODO: Utiliza URLSearchParams para consultar el parámetro y contar el total:


console.log("¿Existe parámetro?:", existeParametro);
console.log("Valor:", valorParametro);
console.log("Total parámetros:", totalParametros);`,
      hint: 'Crea const sp = new URLSearchParams(cadenaQuery); luego usa sp.has(parametroBuscado) y sp.get(parametroBuscado). Para contar, puedes iterar for (const k of sp.keys()) totalParametros++ o consultar sp.size.',
      tests: [
        {
          name: 'Comprueba y extrae correctamente parámetro estándar con ? inicial',
          inputs: { cadenaQuery: "?modulo=0612&ciclo=DAW&curso=2", parametroBuscado: "ciclo" },
          expected: {
            existeParametro: true,
            valorParametro: "DAW",
            totalParametros: 3
          }
        },
        {
          name: 'Procesa query string sin el carácter ? inicial',
          inputs: { cadenaQuery: "usuario=raulp&rol=docente", parametroBuscado: "rol" },
          expected: {
            existeParametro: true,
            valorParametro: "docente",
            totalParametros: 2
          }
        },
        {
          name: 'Devuelve valores por defecto cuando el parámetro no existe',
          inputs: { cadenaQuery: "?codigo=0612", parametroBuscado: "inexistente" },
          expected: {
            existeParametro: false,
            valorParametro: "",
            totalParametros: 1
          }
        },
        {
          name: 'Maneja cadena vacía devolviendo false, cadena vacía y 0 parámetros',
          inputs: { cadenaQuery: "", parametroBuscado: "id" },
          expected: {
            existeParametro: false,
            valorParametro: "",
            totalParametros: 0
          }
        }
      ]
    },

    {
      id: 'challenge-ra3-2',
      title: 'Reto 2: Generador Estadístico de Tiradas en Rango con Math',
      difficulty: 'Básico',
      topicTag: 'Objeto Nativo Math',
      type: 'variable',
      targetVars: ['sumaTotal', 'mediaAritmetica', 'valorMinimo', 'valorMaximo'],
      instructions: `Simula la generación de números enteros pseudoaleatorios dentro de un rango utilizando el objeto nativo <code>Math</code>:
      <ul>
        <li>Dadas las entradas: <code>limiteMin</code>, <code>limiteMax</code> y <code>cantidadTiradas</code>.</li>
        <li>Genera exactamente <code>cantidadTiradas</code> números enteros aleatorios uniformemente distribuidos en el rango cerrado <code>[limiteMin, limiteMax]</code> (ambos límites inclusive) mediante la fórmula con <code>Math.floor</code> y <code>Math.random</code>.</li>
        <li>Calcula la <code>sumaTotal</code> acumulando todos los valores generados.</li>
        <li>Determina el <code>valorMinimo</code> y el <code>valorMaximo</code> obtenidos utilizando <code>Math.min</code> y <code>Math.max</code>.</li>
        <li>Calcula la <code>mediaAritmetica</code> redondeada a 2 decimales (como tipo <code>number</code>, usando <code>Number((sumaTotal / cantidadTiradas).toFixed(2))</code>).</li>
        <li>Si <code>cantidadTiradas</code> es 0, todas las métricas (<code>sumaTotal</code>, <code>mediaAritmetica</code>, <code>valorMinimo</code> y <code>valorMaximo</code>) deben valer 0.</li>
      </ul>`,
      starterCode: `// Variables de entrada:
let limiteMin = 1;
let limiteMax = 6;
let cantidadTiradas = 5;

// Variables de resultado:
let sumaTotal = 0;
let mediaAritmetica = 0;
let valorMinimo = 0;
let valorMaximo = 0;

// TODO: Genera las tiradas en el rango [limiteMin, limiteMax] calculando suma, media, mínimo y máximo:


console.log("Suma Total:", sumaTotal, "| Media:", mediaAritmetica);
console.log("Mínimo:", valorMinimo, "| Máximo:", valorMaximo);`,
      hint: 'Usa un bucle de 1 a cantidadTiradas con la fórmula: Math.floor(Math.random() * (limiteMax - limiteMin + 1)) + limiteMin. Actualiza valorMinimo y valorMaximo con Math.min y Math.max.',
      tests: [
        {
          name: 'Para límites idénticos (min = max = 10) todas las métricas son 10 y suma 40',
          inputs: { limiteMin: 10, limiteMax: 10, cantidadTiradas: 4 },
          expected: {
            sumaTotal: 40,
            mediaAritmetica: 10,
            valorMinimo: 10,
            valorMaximo: 10
          }
        },
        {
          name: 'Maneja cantidadTiradas = 0 devolviendo 0 en todas las métricas',
          inputs: { limiteMin: 5, limiteMax: 15, cantidadTiradas: 0 },
          expected: {
            sumaTotal: 0,
            mediaAritmetica: 0,
            valorMinimo: 0,
            valorMaximo: 0
          }
        },
        {
          name: 'Rango de 1 tirada única en límites [50, 50]',
          inputs: { limiteMin: 50, limiteMax: 50, cantidadTiradas: 1 },
          expected: {
            sumaTotal: 50,
            mediaAritmetica: 50,
            valorMinimo: 50,
            valorMaximo: 50
          }
        },
        {
          name: 'Genera tiradas válidas dentro de rango [1, 6] con suma y media coherentes',
          inputs: { limiteMin: 1, limiteMax: 6, cantidadTiradas: 10 },
          customCheck: (outputs) => {
            const { sumaTotal, mediaAritmetica, valorMinimo, valorMaximo } = outputs;
            if (sumaTotal < 10 || sumaTotal > 60) return false;
            if (valorMinimo < 1 || valorMinimo > 6) return false;
            if (valorMaximo < valorMinimo || valorMaximo > 6) return false;
            const mediaEsperada = Number((sumaTotal / 10).toFixed(2));
            return Math.abs(mediaAritmetica - mediaEsperada) < 0.01;
          },
          customError: 'Los valores generados deben estar entre 1 y 6, y la media debe coincidir con sumaTotal / 10 redondeada a 2 decimales.'
        }
      ]
    },

    {
      id: 'challenge-ra3-3',
      title: 'Reto 3: Calculador de Antigüedad y Diferencia en Días con Date',
      difficulty: 'Medio',
      topicTag: 'Objeto Nativo Date',
      type: 'variable',
      targetVars: ['diasDiferencia', 'estaVencido', 'diaSemanaInicio'],
      instructions: `Gestiona plazos administrativos de convocatorias y entregas en FP utilizando el objeto nativo <code>Date</code>:
      <ul>
        <li>Dadas dos cadenas de fecha en formato ISO: <code>fechaInicioStr</code> y <code>fechaFinStr</code> (ej: <code>"2026-09-01"</code>).</li>
        <li>Instancia sendos objetos <code>Date</code> a partir de dichas cadenas.</li>
        <li>Calcula los días naturales completos de diferencia absoluta entre ambas fechas y guárdalo en <code>diasDiferencia</code> (usando la diferencia de milisegundos con <code>Math.round(Math.abs(fFin - fInicio) / (1000 * 60 * 60 * 24))</code>).</li>
        <li>Determina si la fecha de inicio es estrictamente posterior a la fecha de fin y asígnalo al booleano <code>estaVencido</code> (es decir, <code>fInicio.getTime() > fFin.getTime()</code>).</li>
        <li>Asigna a <code>diaSemanaInicio</code> el nombre del día de la semana de la fecha de inicio en español: <code>"domingo"</code>, <code>"lunes"</code>, <code>"martes"</code>, <code>"miércoles"</code>, <code>"jueves"</code>, <code>"viernes"</code> o <code>"sábado"</code> (recuerda que <code>getDay()</code> devuelve 0 para domingo, 1 para lunes, etc.; puedes asignarlo mediante una sentencia <code>switch</code>).</li>
      </ul>`,
      starterCode: `// Variables de entrada:
let fechaInicioStr = "2026-09-01";
let fechaFinStr = "2026-09-11";

// Variables de resultado:
let diasDiferencia = 0;
let estaVencido = false;
let diaSemanaInicio = "";

// TODO: Instancia los objetos Date, calcula días de diferencia, vencimiento y día de la semana:


console.log("Días de diferencia:", diasDiferencia);
console.log("¿Está vencido?:", estaVencido);
console.log("Día de inicio:", diaSemanaInicio);`,
      hint: 'Milisegundos en un día: 1000 * 60 * 60 * 24 = 86400000. Evalúa getDay() mediante un bloque switch: case 0: diaSemanaInicio = "domingo"; case 1: diaSemanaInicio = "lunes"; etc.',
      tests: [
        {
          name: 'Calcula 10 días entre 01/09/2026 (martes) y 11/09/2026',
          inputs: { fechaInicioStr: "2026-09-01", fechaFinStr: "2026-09-11" },
          expected: {
            diasDiferencia: 10,
            estaVencido: false,
            diaSemanaInicio: "martes"
          }
        },
        {
          name: 'Detecta vencido si fecha de inicio es posterior a la de fin',
          inputs: { fechaInicioStr: "2026-10-15", fechaFinStr: "2026-10-05" },
          expected: {
            diasDiferencia: 10,
            estaVencido: true,
            diaSemanaInicio: "jueves"
          }
        },
        {
          name: 'Mismo día resulta en 0 días de diferencia y no vencido',
          inputs: { fechaInicioStr: "2026-06-07", fechaFinStr: "2026-06-07" },
          expected: {
            diasDiferencia: 0,
            estaVencido: false,
            diaSemanaInicio: "domingo"
          }
        },
        {
          name: 'Diferencia a través de cambio de año (31 días entre 1 dic y 1 ene)',
          inputs: { fechaInicioStr: "2026-12-01", fechaFinStr: "2027-01-01" },
          expected: {
            diasDiferencia: 31,
            estaVencido: false,
            diaSemanaInicio: "martes"
          }
        }
      ]
    },

    {
      id: 'challenge-ra3-4',
      title: 'Reto 4: Validador Estricto de Códigos Postales con RegExp',
      difficulty: 'Medio',
      topicTag: 'Expresiones Regulares (RegExp)',
      type: 'variable',
      targetVars: ['esValido', 'codigoProvincia', 'esMurcia'],
      instructions: `La validación de datos de entrada es un criterio fundamental del RA3 y RA5 en DAW. Valida un código postal español según la normativa postal oficial:
      <ul>
        <li>Dada la variable <code>codigoPostal</code> (de tipo string).</li>
        <li>Un código postal de España es válido si y solo si:
          <ul>
            <li>Consta de exactamente 5 dígitos numéricos (anclado con <code>^</code> y <code>$</code>).</li>
            <li>Los dos primeros dígitos representan una provincia española válida, que comprende desde el <code>01</code> hasta el <code>52</code> (las provincias 00 o superiores a 52 no existen).</li>
          </ul>
        </li>
        <li>Asigna a <code>esValido</code> un booleano (<code>true</code> o <code>false</code>) indicando si cumple la especificación.</li>
        <li>Si es válido:
          <ul>
            <li>Asigna a <code>codigoProvincia</code> los dos primeros caracteres (ej: <code>"30"</code>).</li>
            <li>Asigna a <code>esMurcia</code> <code>true</code> si el código de provincia es estrictamente <code>"30"</code> (Región de Murcia), o <code>false</code> en caso contrario.</li>
          </ul>
        </li>
        <li>Si no es válido: asigna a <code>codigoProvincia</code> la cadena <code>""</code> y a <code>esMurcia</code> el valor <code>false</code>.</li>
      </ul>`,
      starterCode: `// Variable de entrada:
let codigoPostal = "30008";

// Variables de resultado:
let esValido = false;
let codigoProvincia = "";
let esMurcia = false;

// TODO: Valida el código postal mediante RegExp y extrae la provincia:


console.log("¿Es válido?:", esValido);
console.log("Código de provincia:", codigoProvincia, "| ¿Es Murcia?:", esMurcia);`,
      hint: 'Puedes usar una expresión regular como /^(0[1-9]|[1-4][0-9]|5[0-2])\\d{3}$/. Si test() es true, codigoProvincia = codigoPostal.substring(0, 2).',
      tests: [
        {
          name: 'Código postal 30008 de Murcia es válido y se identifica',
          inputs: { codigoPostal: "30008" },
          expected: {
            esValido: true,
            codigoProvincia: "30",
            esMurcia: true
          }
        },
        {
          name: 'Código postal 28013 de Madrid es válido y no es Murcia',
          inputs: { codigoPostal: "28013" },
          expected: {
            esValido: true,
            codigoProvincia: "28",
            esMurcia: false
          }
        },
        {
          name: 'Provincia 00999 es inválida (00 no existe)',
          inputs: { codigoPostal: "00999" },
          expected: {
            esValido: false,
            codigoProvincia: "",
            esMurcia: false
          }
        },
        {
          name: 'Provincia 60123 es inválida (máximo oficial es 52)',
          inputs: { codigoPostal: "60123" },
          expected: {
            esValido: false,
            codigoProvincia: "",
            esMurcia: false
          }
        }
      ]
    },

    {
      id: 'challenge-ra3-5',
      title: 'Reto 5: Enmascarador de Datos Sensibles con RegExp y Replace',
      difficulty: 'Medio',
      topicTag: 'RegExp: Grupos y String.replace',
      type: 'variable',
      targetVars: ['emailEnmascarado', 'dominioExtraido'],
      instructions: `En cumplimiento del RGPD en aplicaciones cliente, es habitual anonimizar u ocultar datos personales sensibles antes de renderizarlos en pantalla:
      <ul>
        <li>Dada una dirección de correo electrónico en la variable <code>correoOriginal</code> (ej: <code>"profesor.javascript@campusfp.es"</code>).</li>
        <li>Utiliza una expresión regular con <strong>grupos de captura</strong> y el método <code>replace()</code>:
          <ul>
            <li>Extrae el nombre de usuario (antes de la <code>@</code>) y el dominio completo (después de la <code>@</code>).</li>
            <li>Enmascara el usuario dejando únicamente los <strong>dos primeros caracteres</strong> visibles, seguidos de exactamente tres asteriscos <code>***</code>.</li>
            <li>Si el usuario tiene 2 o menos caracteres, deja el primer carácter visible seguido de <code>***</code>.</li>
            <li>Une la parte enmascarada con el carácter <code>@</code> y el dominio original intacto en <code>emailEnmascarado</code>.</li>
            <li>Almacena el dominio limpio en la variable <code>dominioExtraido</code>.</li>
          </ul>
        </li>
        <li>Ejemplo: Para <code>"carlos@gmail.com"</code> produce <code>emailEnmascarado = "ca***@gmail.com"</code> y <code>dominioExtraido = "gmail.com"</code>.</li>
      </ul>`,
      starterCode: `// Variable de entrada:
let correoOriginal = "laura.garcia@murciaeduca.es";

// Variables de resultado:
let emailEnmascarado = "";
let dominioExtraido = "";

// TODO: Procesa correoOriginal con expresiones regulares para enmascarar el usuario:


console.log("Email enmascarado:", emailEnmascarado);
console.log("Dominio extraído:", dominioExtraido);`,
      hint: 'Puedes capturar con /^([^@]+)@(.+)$/. Luego toma los primeros 2 caracteres del usuario con slice(0, 2) y concatena "***@" + dominio.',
      tests: [
        {
          name: 'Enmascara correctamente correo corporativo largo',
          inputs: { correoOriginal: "laura.garcia@murciaeduca.es" },
          expected: {
            emailEnmascarado: "la***@murciaeduca.es",
            dominioExtraido: "murciaeduca.es"
          }
        },
        {
          name: 'Enmascara correo corto manteniendo 2 caracteres si tiene más de 2',
          inputs: { correoOriginal: "carlos@gmail.com" },
          expected: {
            emailEnmascarado: "ca***@gmail.com",
            dominioExtraido: "gmail.com"
          }
        },
        {
          name: 'Usuario de 2 caracteres muestra 1 carácter y asteriscos',
          inputs: { correoOriginal: "al@empresa.com" },
          expected: {
            emailEnmascarado: "a***@empresa.com",
            dominioExtraido: "empresa.com"
          }
        },
        {
          name: 'Dominio complejo con subdominios se preserva intacto',
          inputs: { correoOriginal: "admin@server01.dept.fp.org" },
          expected: {
            emailEnmascarado: "ad***@server01.dept.fp.org",
            dominioExtraido: "server01.dept.fp.org"
          }
        }
      ]
    },

    {
      id: 'challenge-ra3-6',
      title: 'Reto 6: Conversor y Validador de Datos con JSON y Tipos Primitivos',
      difficulty: 'Avanzado',
      topicTag: 'Objeto Nativo JSON',
      type: 'variable',
      targetVars: ['esJsonValido', 'valorDeserializado', 'tipoDatoDetectado', 'cadenaReserializada'],
      instructions: `El objeto nativo <code>JSON</code> permite serializar y deserializar información con comprobación estricta de sintaxis mediante <code>JSON.parse()</code> y <code>JSON.stringify()</code>:
      <ul>
        <li>Dada la variable de entrada <code>cadenaJson</code> (cadena de texto con un valor en formato JSON o potencialmente mal formada).</li>
        <li>Utiliza un bloque de control <code>try / catch</code> para intentar parsear la cadena con <code>JSON.parse(cadenaJson)</code>:</li>
        <li>Si el parseo tiene éxito (JSON sintácticamente válido):
          <ul>
            <li>Asigna a <code>esJsonValido</code> el booleano <code>true</code>.</li>
            <li>Guarda el resultado parseado en <code>valorDeserializado</code>.</li>
            <li>Asigna a <code>tipoDatoDetectado</code> el tipo de dato obtenido usando <code>typeof valorDeserializado</code>.</li>
            <li>Vuelve a serializar <code>valorDeserializado</code> a cadena con <code>JSON.stringify()</code> y guárdalo en <code>cadenaReserializada</code>.</li>
          </ul>
        </li>
        <li>Si se produce un error de sintaxis en <code>JSON.parse()</code> (capturado en el bloque <code>catch</code>):
          <ul>
            <li>Asigna a <code>esJsonValido</code> el booleano <code>false</code>.</li>
            <li>Asigna a <code>valorDeserializado</code> el valor <code>null</code>.</li>
            <li>Asigna a <code>tipoDatoDetectado</code> la cadena <code>"error"</code>.</li>
            <li>Asigna a <code>cadenaReserializada</code> una cadena vacía <code>""</code>.</li>
          </ul>
        </li>
      </ul>`,
      starterCode: `// Variable de entrada (cadena JSON a evaluar):
let cadenaJson = "150.75";

// Variables de resultado:
let esJsonValido = false;
let valorDeserializado = null;
let tipoDatoDetectado = "";
let cadenaReserializada = "";

// TODO: Evalúa cadenaJson con JSON.parse dentro de un bloque try / catch:


console.log("¿Es JSON válido?:", esJsonValido);
console.log("Valor deserializado:", valorDeserializado, "| Tipo:", tipoDatoDetectado);
console.log("Cadena reserializada:", cadenaReserializada);`,
      hint: 'Envuelve JSON.parse(cadenaJson) dentro de un bloque try. En caso de error, el flujo pasará al bloque catch donde debes asignar false, null, "error" y "".',
      tests: [
        {
          name: 'Procesa correctamente un número decimal en JSON',
          inputs: { cadenaJson: "150.75" },
          expected: {
            esJsonValido: true,
            valorDeserializado: 150.75,
            tipoDatoDetectado: "number",
            cadenaReserializada: "150.75"
          }
        },
        {
          name: 'Procesa correctamente un valor booleano en JSON',
          inputs: { cadenaJson: "true" },
          expected: {
            esJsonValido: true,
            valorDeserializado: true,
            tipoDatoDetectado: "boolean",
            cadenaReserializada: "true"
          }
        },
        {
          name: 'Procesa una cadena de texto válida con comillas en JSON',
          inputs: { cadenaJson: '"DAW Cliente"' },
          expected: {
            esJsonValido: true,
            valorDeserializado: "DAW Cliente",
            tipoDatoDetectado: "string",
            cadenaReserializada: '"DAW Cliente"'
          }
        },
        {
          name: 'Captura con catch un texto no válido en formato JSON',
          inputs: { cadenaJson: "texto_invalido_sin_comillas" },
          expected: {
            esJsonValido: false,
            valorDeserializado: null,
            tipoDatoDetectado: "error",
            cadenaReserializada: ""
          }
        }
      ]
    },

    {
      id: 'challenge-ra3-7',
      title: 'Reto 7: Gestor de Persistencia Segura con Web Storage y JSON',
      difficulty: 'Medio',
      topicTag: 'BOM: Web Storage (localStorage, sessionStorage) y JSON',
      type: 'variable',
      targetVars: ['cadenaAlmacenada', 'existeClave', 'valorRecuperado', 'tipoRecuperado', 'fueEliminadoCorrectamente'],
      instructions: `La persistencia en cliente con Web Storage (localStorage y sessionStorage) requiere almacenar cadenas de texto y convertir o serializar los tipos con <code>JSON.stringify()</code> y <code>JSON.parse()</code>:
      <ul>
        <li>Dadas las variables de entrada:
          <ul>
            <li><code>nombreClave</code>: Nombre o identificador bajo el que persistir (string).</li>
            <li><code>valorAGuardar</code>: Valor primitivo a guardar (number, boolean o string).</li>
            <li><code>usarSession</code>: Booleano que indica el almacén de destino (<code>true</code> para <code>sessionStorage</code>, <code>false</code> para <code>localStorage</code>).</li>
          </ul>
        </li>
        <li>Selecciona el almacén correspondiente (<code>sessionStorage</code> si <code>usarSession</code> es true, o <code>localStorage</code> en caso contrario).</li>
        <li>Serializa <code>valorAGuardar</code> a formato JSON con <code>JSON.stringify()</code> y guárdalo en la variable <code>cadenaAlmacenada</code>.</li>
        <li>Guarda la cadena <code>cadenaAlmacenada</code> en el almacén seleccionado bajo la clave <code>nombreClave</code> usando <code>storage.setItem()</code>.</li>
        <li>Verifica si la clave existe en el almacén mediante <code>storage.getItem(nombreClave) !== null</code> y asigna el resultado a <code>existeClave</code>.</li>
        <li>Lee el valor persistido con <code>storage.getItem(nombreClave)</code>, deserialízalo con <code>JSON.parse()</code> y guárdalo en <code>valorRecuperado</code>.</li>
        <li>Asigna a <code>tipoRecuperado</code> el tipo devuelto por <code>typeof valorRecuperado</code>.</li>
        <li>Elimina la clave del almacén con <code>storage.removeItem(nombreClave)</code> para liberar recursos.</li>
        <li>Verifica que la clave ha sido eliminada con <code>storage.getItem(nombreClave) === null</code> y asigna este booleano a <code>fueEliminadoCorrectamente</code>.</li>
      </ul>`,
      starterCode: `// Variables de entrada:
let nombreClave = "nivel_volumen";
let valorAGuardar = 75;
let usarSession = false;

// Variables de resultado:
let cadenaAlmacenada = "";
let existeClave = false;
let valorRecuperado = null;
let tipoRecuperado = "";
let fueEliminadoCorrectamente = false;

// TODO:
// 1. Selecciona sessionStorage o localStorage según usarSession.
// 2. Serializa valorAGuardar con JSON.stringify() en cadenaAlmacenada y guárdalo con setItem.
// 3. Comprueba existencia (!== null) en existeClave.
// 4. Lee con getItem, parsea con JSON.parse en valorRecuperado y extrae typeof en tipoRecuperado.
// 5. Elimina con removeItem y comprueba que getItem sea null en fueEliminadoCorrectamente.


console.log("Cadena almacenada:", cadenaAlmacenada);
console.log("¿Existe clave en Storage?:", existeClave);
console.log("Valor recuperado:", valorRecuperado, "| Tipo:", tipoRecuperado);
console.log("¿Eliminado correctamente?:", fueEliminadoCorrectamente);`,
      hint: 'Define const storage = usarSession ? sessionStorage : localStorage; luego usa storage.setItem(nombreClave, JSON.stringify(valorAGuardar)), storage.getItem(nombreClave) y storage.removeItem(nombreClave).',
      tests: [
        {
          name: 'Almacena y recupera un número en localStorage preservando su tipo number',
          inputs: {
            nombreClave: "nivel_volumen",
            valorAGuardar: 75,
            usarSession: false
          },
          expected: {
            cadenaAlmacenada: "75",
            existeClave: true,
            valorRecuperado: 75,
            tipoRecuperado: "number",
            fueEliminadoCorrectamente: true
          }
        },
        {
          name: 'Almacena y recupera una cadena de texto en sessionStorage',
          inputs: {
            nombreClave: "token_temporal",
            valorAGuardar: "tok-abc-123",
            usarSession: true
          },
          expected: {
            cadenaAlmacenada: '"tok-abc-123"',
            existeClave: true,
            valorRecuperado: "tok-abc-123",
            tipoRecuperado: "string",
            fueEliminadoCorrectamente: true
          }
        },
        {
          name: 'Almacena un booleano en localStorage y verifica su tipo booleano',
          inputs: {
            nombreClave: "modo_noche",
            valorAGuardar: true,
            usarSession: false
          },
          expected: {
            cadenaAlmacenada: "true",
            existeClave: true,
            valorRecuperado: true,
            tipoRecuperado: "boolean",
            fueEliminadoCorrectamente: true
          }
        },
        {
          name: 'Almacena el número cero en sessionStorage preservando tipo y valor',
          inputs: {
            nombreClave: "contador_visitas",
            valorAGuardar: 0,
            usarSession: true
          },
          expected: {
            cadenaAlmacenada: "0",
            existeClave: true,
            valorRecuperado: 0,
            tipoRecuperado: "number",
            fueEliminadoCorrectamente: true
          }
        }
      ]
    },

    {
      id: 'challenge-ra3-8',
      title: 'Reto 8 (Mini-Proyecto): Analizador y Perfilador de Entorno de Cliente (BOM Profiler)',
      difficulty: 'Avanzado',
      topicTag: 'BOM Integral (Screen, Location, Navigator)',
      type: 'variable',
      targetVars: ['tipoDispositivo', 'resolucionPantalla', 'orientacionPantalla', 'idiomaPrincipal', 'protocoloSeguro', 'puntuacionModernidad'],
      instructions: `Como proyecto integrador del Resultado de Aprendizaje 3, construye un diagnosticador de capacidades del cliente web analizando el entorno BOM mediante variables independientes:
      <ul>
        <li>Dadas las entradas que simulan los datos del entorno: <code>anchoPantalla</code>, <code>altoPantalla</code>, <code>idiomaNavegador</code> y <code>esConexionSegura</code>.</li>
        <li>Calcula y asigna las siguientes variables de resultado:
          <ul>
            <li><code>tipoDispositivo</code>: <code>"movil"</code> si <code>anchoPantalla &lt; 768</code>, <code>"tablet"</code> si <code>anchoPantalla &gt;= 768 && anchoPantalla &lt; 1024</code>, o <code>"escritorio"</code> si es mayor o igual a 1024.</li>
            <li><code>resolucionPantalla</code>: Cadena formateada <code>"\${anchoPantalla}x\${altoPantalla}"</code> (ej: <code>"1920x1080"</code>).</li>
            <li><code>orientacionPantalla</code>: <code>"horizontal"</code> si <code>anchoPantalla &gt;= altoPantalla</code>, o <code>"vertical"</code> si el alto supera al ancho.</li>
            <li><code>idiomaPrincipal</code>: Los 2 primeros caracteres en minúsculas de <code>idiomaNavegador</code> extraídos con <code>slice(0, 2).toLowerCase()</code> (ej: <code>"es"</code> de <code>"es-ES"</code>).</li>
            <li><code>protocoloSeguro</code>: Si <code>esConexionSegura</code> es <code>true</code> asigna <code>"https:"</code>, de lo contrario <code>"http:"</code>.</li>
          </ul>
        </li>
        <li>Calcula una <code>puntuacionModernidad</code> numérica (de 0 a 100):
          <ul>
            <li>Puntuación base inicial: 50 puntos.</li>
            <li>Suma 25 puntos si <code>esConexionSegura</code> es <code>true</code>.</li>
            <li>Suma 15 puntos si <code>anchoPantalla &gt;= 1920</code> (pantalla Full HD o superior).</li>
            <li>Suma 10 puntos si el idioma contiene guión separador regional (ej: comprueba si <code>idiomaNavegador.includes("-")</code> es <code>true</code>).</li>
          </ul>
        </li>
      </ul>`,
      starterCode: `// Variables de entrada que simulan el entorno BOM:
let anchoPantalla = 1920;
let altoPantalla = 1080;
let idiomaNavegador = "es-ES";
let esConexionSegura = true;

// Variables de resultado:
let tipoDispositivo = "";
let resolucionPantalla = "";
let orientacionPantalla = "";
let idiomaPrincipal = "";
let protocoloSeguro = "";
let puntuacionModernidad = 0;

// TODO: Calcula cada variable del diagnóstico BOM y la puntuacionModernidad:


console.log("Dispositivo:", tipoDispositivo, "| Resolución:", resolucionPantalla);
console.log("Orientación:", orientacionPantalla, "| Idioma:", idiomaPrincipal);
console.log("Protocolo:", protocoloSeguro, "| Puntuación:", puntuacionModernidad);`,
      hint: 'Usa condicionales if/else para clasificar tipoDispositivo segun anchoPantalla, interpola resolucionPantalla con template literals, y suma los puntos sobre 50 evaluando las condiciones.',
      tests: [
        {
          name: 'Entorno de escritorio Full HD seguro con idioma regional obtiene 100 puntos',
          inputs: {
            anchoPantalla: 1920,
            altoPantalla: 1080,
            idiomaNavegador: "es-ES",
            esConexionSegura: true
          },
          expected: {
            tipoDispositivo: "escritorio",
            resolucionPantalla: "1920x1080",
            orientacionPantalla: "horizontal",
            idiomaPrincipal: "es",
            protocoloSeguro: "https:",
            puntuacionModernidad: 100
          }
        },
        {
          name: 'Dispositivo móvil en vertical con conexión insegura',
          inputs: {
            anchoPantalla: 390,
            altoPantalla: 844,
            idiomaNavegador: "en-US",
            esConexionSegura: false
          },
          expected: {
            tipoDispositivo: "movil",
            resolucionPantalla: "390x844",
            orientacionPantalla: "vertical",
            idiomaPrincipal: "en",
            protocoloSeguro: "http:",
            puntuacionModernidad: 60
          }
        },
        {
          name: 'Tablet en orientación horizontal',
          inputs: {
            anchoPantalla: 820,
            altoPantalla: 600,
            idiomaNavegador: "fr",
            esConexionSegura: true
          },
          expected: {
            tipoDispositivo: "tablet",
            resolucionPantalla: "820x600",
            orientacionPantalla: "horizontal",
            idiomaPrincipal: "fr",
            protocoloSeguro: "https:",
            puntuacionModernidad: 75
          }
        },
        {
          name: 'Monitor ultrawide 4K (2560x1440) seguro con idioma regional',
          inputs: {
            anchoPantalla: 2560,
            altoPantalla: 1440,
            idiomaNavegador: "de-DE",
            esConexionSegura: true
          },
          expected: {
            tipoDispositivo: "escritorio",
            resolucionPantalla: "2560x1440",
            orientacionPantalla: "horizontal",
            idiomaPrincipal: "de",
            protocoloSeguro: "https:",
            puntuacionModernidad: 100
          }
        }
      ]
    }
  ]
};
