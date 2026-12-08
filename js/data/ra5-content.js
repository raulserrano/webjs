/**
 * CONTENIDO DIDÁCTICO INTEGRAL: RESULTADO DE APRENDIZAJE 5 (RA5)
 * Módulo: Desarrollo Web en Entorno Cliente (0612) - FP DAW
 * Criterios de evaluación oficiales a) hasta h) y contenidos BORM / BOE RD 686/2010
 * "Desarrolla aplicaciones Web interactivas integrando mecanismos de manejo de eventos."
 */

export const RA5_CONTENT = {
  id: 'ra5',
  title: 'Manejo de Eventos y Validación de Formularios',
  duration: '10 Horas lectivas',
  officialCode: 'RA5 - Criterios a-h',

  // =========================================================================
  // LISTA DE APARTADOS TEÓRICOS (8 APARTADOS CON EJEMPLOS VISUALES Y CALLOUTS)
  // =========================================================================
  topics: [
    {
      id: 'apartado-eventos-modelo-captura',
      title: '5.1 Modelo de Gestión de Eventos: HTML Inline vs addEventListener',
      criteriaRef: 'Criterios a), b)',
      description: 'Evolución de los modelos de captura de eventos en la web: atributos en el lenguaje de marcas (inline), manejadores de propiedad DOM Nivel 0 y el estándar moderno W3C DOM Nivel 2 (addEventListener / removeEventListener).',
      theoryHtml: `
        <p>Las aplicaciones web modernas funcionan bajo el paradigma de <strong>programación dirigida por eventos (Event-Driven Programming)</strong>. El navegador permanece a la espera de acciones del usuario (clics, pulsaciones de tecla, envío de formularios) o del sistema (carga del documento, cambio de tamaño) y ejecuta funciones llamadas <strong>manejadores (event handlers / listeners)</strong> como respuesta.</p>

        <h4>A. Comparativa de los Tres Modelos de Gestión de Eventos</h4>
        <table style="width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 0.88rem;">
          <thead>
            <tr style="background: var(--bg-surface-2); text-align: left;">
              <th style="padding: 8px; border: var(--border-subtle);">Modelo</th>
              <th style="padding: 8px; border: var(--border-subtle);">Sintaxis</th>
              <th style="padding: 8px; border: var(--border-subtle);">Múltiples Listeners</th>
              <th style="padding: 8px; border: var(--border-subtle);">Valoración Profesional</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle); font-weight: 700; color: var(--color-danger);">1. Inline HTML</td>
              <td style="padding: 8px; border: var(--border-subtle);"><code>&lt;button onclick="guardar()"&gt;</code></td>
              <td style="padding: 8px; border: var(--border-subtle);">No</td>
              <td style="padding: 8px; border: var(--border-subtle);"><strong>Desaconsejado.</strong> Mezcla contenido y comportamiento; exige funciones globales y complica el mantenimiento.</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle); font-weight: 700; color: var(--color-warning);">2. DOM Nivel 0</td>
              <td style="padding: 8px; border: var(--border-subtle);"><code>btn.onclick = () =&gt; { ... };</code></td>
              <td style="padding: 8px; border: var(--border-subtle);">No (sobrescribe el anterior)</td>
              <td style="padding: 8px; border: var(--border-subtle);"><strong>Limitado.</strong> Solo admite un manejador por evento y no permite controlar la fase de captura ni opciones avanzadas.</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle); font-weight: 700; color: var(--color-success);">3. W3C DOM Nivel 2</td>
              <td style="padding: 8px; border: var(--border-subtle);"><code>btn.addEventListener("click", fn, opts)</code></td>
              <td style="padding: 8px; border: var(--border-subtle);">Sí (ilimitados y ordenados)</td>
              <td style="padding: 8px; border: var(--border-subtle);"><strong>Estándar oficial.</strong> Soporta múltiples listeners, fases, eliminación selectiva y opciones como <code>once</code> o <code>passive</code>.</td>
            </tr>
          </tbody>
        </table>

        <h4>B. Opciones Avanzadas de <code>addEventListener</code> y Eliminación Segura</h4>
        <p>El tercer parámetro de <code>addEventListener(tipo, callback, opciones)</code> acepta un objeto de configuración muy útil en aplicaciones reales:</p>
        <ul>
          <li><strong><code>{ once: true }</code></strong>: El listener se ejecuta <strong>una única vez</strong> y el navegador lo elimina automáticamente después (ideal para botones de confirmación o pagos).</li>
          <li><strong><code>{ capture: true }</code></strong>: Registra el manejador en la fase de captura (descendente) en lugar de la fase de burbujeo por defecto.</li>
          <li><strong><code>{ passive: true }</code></strong>: Indica al navegador que el manejador nunca llamará a <code>preventDefault()</code>, mejorando la fluidez del scroll táctil.</li>
          <li><strong><code>removeEventListener(tipo, referenciaFn)</code></strong>: Para retirar un listener es <strong>obligatorio pasar la misma referencia de función con nombre</strong> que se usó al registrarlo (una función anónima nueva no puede eliminarse).</li>
        </ul>

        <div style="background: var(--bg-surface-2); border: var(--border-subtle); border-radius: var(--radius-md); padding: 12px; margin: 12px 0; font-family: var(--font-code); font-size: 0.85rem;">
          // ✓ Correcto: función con referencia reutilizable<br>
          function alHacerClic() { console.log("Clic capturado"); }<br>
          boton.addEventListener("click", alHacerClic);<br>
          boton.removeEventListener("click", alHacerClic); // Funciona porque es la misma referencia
        </div>
      `,
      callout: {
        type: 'fp-exam',
        title: 'Pregunta Frecuente de Examen FP',
        text: '¿Por qué falla <code>btn.removeEventListener("click", () =&gt; console.log("Hola"))</code> aunque el texto de la función sea idéntico al del <code>addEventListener</code>? Porque cada expresión flecha crea una <strong>instancia de función distinta en memoria</strong>. Para desregistrar un evento debes guardar la función en una constante o declararla con nombre.'
      },
      examples: [
        {
          id: 'ex-ra5-modelo-listeners',
          title: 'Ejemplo Visual: Múltiples Listeners, { once: true } y removeEventListener',
          description: 'Pulsa en "▶ Ejecutar" para activar los manejadores en el lienzo. Después prueba los botones interactivos: verás cómo un botón acumula dos listeners simultáneos, otro solo se dispara una vez y el tercero permite desactivar el contador con removeEventListener.',
          isVisual: true,
          domFixture: `
            <div class="dom-card-preview" id="ra5-panel-listeners">
              <div class="dom-title-box">
                <h4 class="dom-title-text">Laboratorio de Manejadores W3C</h4>
                <span class="dom-badge badge-brand" id="ra5-badge-clics">0 clics</span>
              </div>
              <div class="dom-controls-row">
                <button type="button" class="dom-btn-preview dom-btn-primary" id="ra5-btn-multi">Probar Múltiples Listeners</button>
                <button type="button" class="dom-btn-preview" id="ra5-btn-once">Confirmar Solo 1 Vez ({ once })</button>
                <button type="button" class="dom-btn-preview" id="ra5-btn-desactivar">Desactivar Contador</button>
              </div>
              <div class="dom-alert-box" id="ra5-feedback-listeners">
                Pulsa "▶ Ejecutar" para registrar los manejadores y después interactúa con los botones.
              </div>
            </div>
          `,
          initialCode: `// Modelo W3C DOM Nivel 2: addEventListener, { once: true } y removeEventListener
const btnMulti = document.getElementById("ra5-btn-multi");
const btnOnce = document.getElementById("ra5-btn-once");
const btnDesactivar = document.getElementById("ra5-btn-desactivar");
const badgeClics = document.getElementById("ra5-badge-clics");
const feedback = document.getElementById("ra5-feedback-listeners");

let totalClics = 0;

// Función nombrada para poder desactivarla después con removeEventListener
function incrementarContador() {
  totalClics++;
  badgeClics.textContent = \`\${totalClics} clic\${totalClics === 1 ? "" : "s"}\`;
}

// 1. Dos listeners independientes sobre el MISMO botón y el MISMO evento "click"
btnMulti.addEventListener("click", incrementarContador);
btnMulti.addEventListener("click", () => {
  feedback.className = "dom-alert-box alert-success";
  feedback.textContent = \`✓ Listener #2 ejecutado en paralelo. Total actual: \${totalClics}.\`;
});

// 2. Listener de un único disparo con { once: true }
btnOnce.addEventListener("click", () => {
  btnOnce.textContent = "✓ Ya confirmado (listener autodestruido)";
  btnOnce.disabled = true;
  feedback.className = "dom-alert-box alert-success";
  feedback.textContent = "✓ Acción única completada: el navegador eliminó el listener automáticamente.";
}, { once: true });

// 3. Eliminación selectiva del primer listener manteniendo el segundo intacto
btnDesactivar.addEventListener("click", () => {
  btnMulti.removeEventListener("click", incrementarContador);
  badgeClics.className = "dom-badge badge-danger";
  feedback.className = "dom-alert-box";
  feedback.textContent = "⚠ Listener 'incrementarContador' eliminado con removeEventListener().";
});

feedback.textContent = "✓ Listeners W3C activos. Haz clic en los botones del lienzo para probarlos.";
console.log("✓ 3 manejadores registrados (incluyendo 2 listeners en paralelo y { once: true }).");`
        }
      ]
    },

    {
      id: 'apartado-eventos-fases-propagacion',
      title: '5.2 El Objeto Event, Fases de Propagación y Delegación',
      criteriaRef: 'Criterios b), c), d)',
      description: 'Anatomía del objeto Event, recorrido completo Captura → Destino → Burbujeo, diferencia entre event.target y event.currentTarget, control mediante stopPropagation() y preventDefault(), y delegación de eventos.',
      theoryHtml: `
        <p>Cuando se produce una interacción sobre un elemento anidado (por ejemplo, un <code>&lt;button&gt;</code> dentro de un <code>&lt;div&gt;</code> dentro del <code>&lt;body&gt;</code>), el evento no se limita a ese botón: viaja a través del árbol completo en <strong>tres fases estandarizadas por el W3C</strong>.</p>

        <h4>A. Las 3 Fases del Flujo de Eventos</h4>
        <div style="background: var(--bg-surface-2); border: var(--border-subtle); border-radius: var(--radius-md); padding: 14px; margin: 12px 0; font-family: var(--font-code); font-size: 0.84rem;">
          <span style="color: var(--color-cyan); font-weight: 700;">1. FASE DE CAPTURA (eventPhase === 1)</span>: Desciende desde <code>window → document → body → contenedor</code><br>
          &nbsp;&nbsp;&nbsp;&nbsp;↓<br>
          <span style="color: var(--color-brand); font-weight: 700;">2. FASE DE DESTINO / TARGET (eventPhase === 2)</span>: Alcanza el elemento exacto pulsado (<code>event.target</code>)<br>
          &nbsp;&nbsp;&nbsp;&nbsp;↓<br>
          <span style="color: var(--color-success); font-weight: 700;">3. FASE DE BURBUJEO / BUBBLING (eventPhase === 3)</span>: Asciende de vuelta <code>contenedor → body → document → window</code>
        </div>

        <h4>B. Propiedades y Métodos Esenciales del Objeto <code>Event</code></h4>
        <table style="width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 0.88rem;">
          <thead>
            <tr style="background: var(--bg-surface-2); text-align: left;">
              <th style="padding: 8px; border: var(--border-subtle);">Miembro</th>
              <th style="padding: 8px; border: var(--border-subtle);">Función Técnica</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle);"><code>event.target</code></td>
              <td style="padding: 8px; border: var(--border-subtle);">Elemento más profundo donde se originó el evento (el origen real del clic).</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle);"><code>event.currentTarget</code></td>
              <td style="padding: 8px; border: var(--border-subtle);">Elemento al que está asociado el <code>addEventListener</code> que se está ejecutando ahora.</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle);"><code>event.preventDefault()</code></td>
              <td style="padding: 8px; border: var(--border-subtle);">Cancela el <strong>comportamiento nativo del navegador</strong> (evitar recarga en <code>submit</code> o navegación en <code>&lt;a&gt;</code>), pero <em>NO detiene el burbujeo</em>.</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle);"><code>event.stopPropagation()</code></td>
              <td style="padding: 8px; border: var(--border-subtle);">Corta el viaje del evento impidiendo que siga propagándose a los ancestros (o descendientes en captura), pero <em>NO cancela la acción nativa</em>.</td>
            </tr>
          </tbody>
        </table>

        <h4>C. Delegación de Eventos para Interfaces Escalables</h4>
        <p>Aprovechando la fase de burbujeo, en vez de asignar un listener a cada elemento repetido, se coloca <strong>un único listener en el contenedor padre</strong> y se identifica el botón pulsado con <code>event.target.closest('.selector')</code>. Reduce el uso de memoria y funciona automáticamente con elementos añadidos dinámicamente.</p>
      `,
      callout: {
        type: 'fp-exam',
        title: 'Trampa Clásica: preventDefault() vs stopPropagation()',
        text: 'Muchos alumnos confunden ambos métodos. Si pulsas un enlace <code>&lt;a href="https://..."&gt;</code> y solo llamas a <code>event.stopPropagation()</code>, el navegador <strong>seguirá navegando a la URL</strong> porque la acción por defecto no fue cancelada. Para bloquear la navegación o el envío de un formulario necesitas <code>event.preventDefault()</code>.'
      },
      examples: [
        {
          id: 'ex-ra5-propagacion-radar',
          title: 'Ejemplo Visual: Radar de Burbujeo, stopPropagation() y preventDefault()',
          description: 'Ejecuta el script y pulsa el botón interno para observar cómo el clic burbujea hacia la caja padre. Activa la casilla "Detener propagación" o pulsa el enlace bloqueado para comprobar la diferencia entre stopPropagation() y preventDefault().',
          isVisual: true,
          domFixture: `
            <div class="dom-card-preview" id="ra5-zona-padre">
              <div class="dom-title-box">
                <h4 class="dom-title-text">Contenedor Padre (#ra5-zona-padre)</h4>
                <label style="font-size: 0.82rem; display: inline-flex; align-items: center; gap: 6px; cursor: pointer;">
                  <input type="checkbox" id="ra5-chk-stop"> Activar stopPropagation()
                </label>
              </div>
              <div class="dom-card-preview" id="ra5-zona-hija" style="background: var(--bg-surface-card); margin-bottom: 10px;">
                <div class="dom-controls-row" style="margin-top: 0;">
                  <button type="button" class="dom-btn-preview dom-btn-primary" id="ra5-btn-origen">Botón Origen (#ra5-btn-origen)</button>
                  <a href="https://developer.mozilla.org" id="ra5-enlace-demo" class="dom-btn-preview" style="text-decoration: none;">Enlace con preventDefault()</a>
                </div>
              </div>
              <div class="dom-alert-box" id="ra5-log-propagacion">
                Orden de ejecución: esperando interacción...
              </div>
            </div>
          `,
          initialCode: `// Radar interactivo de fases de propagación y bloqueo de comportamiento nativo
const zonaPadre = document.getElementById("ra5-zona-padre");
const zonaHija = document.getElementById("ra5-zona-hija");
const btnOrigen = document.getElementById("ra5-btn-origen");
const enlaceDemo = document.getElementById("ra5-enlace-demo");
const chkStop = document.getElementById("ra5-chk-stop");
const logBox = document.getElementById("ra5-log-propagacion");

let traza = [];

btnOrigen.addEventListener("click", (event) => {
  traza = [\`1) TARGET: #\${event.currentTarget.id}\`];
  if (chkStop.checked) {
    event.stopPropagation(); // Corta el burbujeo hacia zonaHija y zonaPadre
    logBox.className = "dom-alert-box";
    logBox.textContent = traza.join(" → ") + " [⛔ Propagación detenida]";
  }
});

zonaHija.addEventListener("click", (event) => {
  if (event.target.id === "ra5-btn-origen") {
    traza.push(\`2) BUBBLE: #\${event.currentTarget.id}\`);
  }
});

zonaPadre.addEventListener("click", (event) => {
  if (event.target.id === "ra5-btn-origen") {
    traza.push(\`3) BUBBLE: #\${event.currentTarget.id}\`);
    logBox.className = "dom-alert-box alert-success";
    logBox.textContent = "Recorrido completo: " + traza.join(" → ");
  }
});

// Bloqueo de navegación nativa del enlace sin impedir su inspección
enlaceDemo.addEventListener("click", (event) => {
  event.preventDefault();
  logBox.className = "dom-alert-box alert-success";
  logBox.textContent = \`✓ preventDefault() ejecutado: bloqueada la navegación a \${event.currentTarget.href}\`;
});

logBox.textContent = "✓ Radar listo. Pulsa el 'Botón Origen' o prueba el 'Enlace con preventDefault()'.";
console.log("✓ Listeners de propagación y preventDefault() inicializados.");`
        }
      ]
    },

    {
      id: 'apartado-eventos-tipos-taxonomia',
      title: '5.3 Tipos de Eventos: Ratón, Teclado, Foco y Ciclo de Vida',
      criteriaRef: 'Criterios c), d)',
      description: 'Clasificación profesional de los eventos del navegador: eventos de puntero/ratón, captura de teclado (event.key vs event.code), eventos de foco (focus/blur vs focusin/focusout) y carga del documento (DOMContentLoaded vs load).',
      theoryHtml: `
        <p>JavaScript proporciona eventos especializados para cada tipo de periférico y estado del navegador. Elegir el evento adecuado garantiza interfaces accesibles, rápidas y sin errores de compatibilidad.</p>

        <h4>A. Taxonomía de los Principales Eventos en Entorno Cliente</h4>
        <table style="width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 0.88rem;">
          <thead>
            <tr style="background: var(--bg-surface-2); text-align: left;">
              <th style="padding: 8px; border: var(--border-subtle);">Categoría</th>
              <th style="padding: 8px; border: var(--border-subtle);">Eventos Clave</th>
              <th style="padding: 8px; border: var(--border-subtle);">Propiedades Destacadas</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle); font-weight: 700; color: var(--color-brand);">Ratón / Puntero</td>
              <td style="padding: 8px; border: var(--border-subtle);"><code>click</code>, <code>dblclick</code>, <code>contextmenu</code>, <code>mouseenter</code>, <code>mouseleave</code>, <code>mousemove</code></td>
              <td style="padding: 8px; border: var(--border-subtle);"><code>clientX</code>, <code>clientY</code>, <code>button</code></td>
            </tr>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle); font-weight: 700; color: var(--color-cyan);">Teclado</td>
              <td style="padding: 8px; border: var(--border-subtle);"><code>keydown</code>, <code>keyup</code> <em>(evitar el obsoleto <code>keypress</code>)</em></td>
              <td style="padding: 8px; border: var(--border-subtle);"><code>event.key</code> (carácter), <code>event.code</code> (tecla física), <code>ctrlKey</code>, <code>shiftKey</code>, <code>altKey</code></td>
            </tr>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle); font-weight: 700; color: var(--color-success);">Foco</td>
              <td style="padding: 8px; border: var(--border-subtle);"><code>focus</code> / <code>blur</code> (no burbujean), <code>focusin</code> / <code>focusout</code> (sí burbujean)</td>
              <td style="padding: 8px; border: var(--border-subtle);"><code>event.relatedTarget</code> (elemento que pierde/recibe el foco)</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle); font-weight: 700; color: var(--color-warning);">Documento / Ventana</td>
              <td style="padding: 8px; border: var(--border-subtle);"><code>DOMContentLoaded</code>, <code>load</code>, <code>resize</code>, <code>scroll</code></td>
              <td style="padding: 8px; border: var(--border-subtle);"><code>window.innerWidth</code>, <code>window.scrollY</code></td>
            </tr>
          </tbody>
        </table>

        <h4>B. Diferencias Críticas para Examen y Desarrollo Real</h4>
        <ul>
          <li><strong><code>event.key</code> vs <code>event.code</code></strong>: <code>event.key</code> devuelve el carácter real producido según el idioma del teclado (ej: <code>"ñ"</code>, <code>"Enter"</code>, <code>"Escape"</code>). <code>event.code</code> identifica la tecla física independientemente del idioma (ej: <code>"KeyA"</code>, <code>"Space"</code>, ideal para controles de videojuegos WASD).</li>
          <li><strong><code>mouseenter</code> vs <code>mouseover</code></strong>: <code>mouseenter</code> solo se dispara al entrar en el propio elemento y <strong>no burbujea</strong>; <code>mouseover</code> se dispara repetidamente al pasar sobre cada elemento hijo.</li>
          <li><strong><code>DOMContentLoaded</code> vs <code>window.load</code></strong>: <code>DOMContentLoaded</code> se ejecuta en cuanto el HTML ha sido parseado y el árbol DOM está listo (sin esperar a imágenes pesadas o CSS). <code>load</code> espera a que todos los recursos externos terminen de descargarse.</li>
        </ul>
      `,
      callout: {
        type: 'pro-tip',
        title: 'Foco y Delegación de Eventos',
        text: 'Los eventos <code>focus</code> y <code>blur</code> <strong>no burbujean</strong>. Si necesitas delegar la detección de foco en un formulario completo desde el elemento <code>&lt;form&gt;</code>, utiliza siempre <code>focusin</code> y <code>focusout</code>.'
      },
      examples: [
        {
          id: 'ex-ra5-inspector-teclado-raton',
          title: 'Ejemplo Visual: Inspector en Vivo de Teclado, Foco y Coordenadas',
          description: 'Ejecuta el script, haz clic dentro del campo de texto y pulsa teclas (prueba combinaciones con Shift o Ctrl, o la tecla Escape), y mueve el cursor sobre el pad de coordenadas.',
          isVisual: true,
          domFixture: `
            <div class="dom-card-preview" id="ra5-inspector-eventos">
              <div class="dom-title-box">
                <h4 class="dom-title-text">Monitor de Periféricos (Teclado, Foco y Ratón)</h4>
                <span class="dom-badge" id="ra5-badge-estado-foco">SIN FOCO</span>
              </div>
              <div class="dom-controls-row" style="margin-bottom: 10px;">
                <input type="text" id="ra5-input-teclas" class="dom-input-preview" placeholder="Haz clic aquí y pulsa teclas (Esc limpia)..." style="flex: 1; min-width: 220px;">
                <span class="dom-badge badge-brand" id="ra5-badge-key">key: -</span>
                <span class="dom-badge" id="ra5-badge-code">code: -</span>
              </div>
              <div id="ra5-pad-raton" style="background: var(--bg-surface-2); border: var(--border-medium); padding: 14px; text-align: center; font-size: 0.84rem; color: var(--text-secondary); cursor: crosshair;">
                Mueve el ratón sobre este panel para leer coordenadas (offsetX, offsetY)
              </div>
            </div>
          `,
          initialCode: `// Captura combinada de eventos de teclado (keydown), foco (focus/blur) y ratón (mousemove)
const tarjeta = document.getElementById("ra5-inspector-eventos");
const inputTeclas = document.getElementById("ra5-input-teclas");
const badgeFoco = document.getElementById("ra5-badge-estado-foco");
const badgeKey = document.getElementById("ra5-badge-key");
const badgeCode = document.getElementById("ra5-badge-code");
const padRaton = document.getElementById("ra5-pad-raton");

// 1. Eventos de Foco (focus y blur)
inputTeclas.addEventListener("focus", () => {
  tarjeta.classList.add("active-theme");
  badgeFoco.className = "dom-badge badge-success";
  badgeFoco.textContent = "ENFOCADO";
});

inputTeclas.addEventListener("blur", () => {
  tarjeta.classList.remove("active-theme");
  badgeFoco.className = "dom-badge";
  badgeFoco.textContent = "SIN FOCO";
});

// 2. Eventos de Teclado (keydown: event.key, event.code y modificadores)
inputTeclas.addEventListener("keydown", (event) => {
  const mods = [];
  if (event.ctrlKey) mods.push("Ctrl");
  if (event.shiftKey) mods.push("Shift");
  if (event.altKey) mods.push("Alt");

  const prefijo = mods.length ? mods.join("+") + "+" : "";
  badgeKey.textContent = \`key: \${prefijo}\${event.key}\`;
  badgeCode.textContent = \`code: \${event.code}\`;

  if (event.key === "Escape") {
    inputTeclas.value = "";
    badgeKey.textContent = "key: Escape (limpiado)";
  }
});

// 3. Eventos de Ratón (mousemove y mouseleave)
padRaton.addEventListener("mousemove", (event) => {
  padRaton.textContent = \`Cursor en panel → X: \${event.offsetX}px | Y: \${event.offsetY}px\`;
});

padRaton.addEventListener("mouseleave", () => {
  padRaton.textContent = "Cursor fuera del panel (evento mouseleave disparado)";
});

console.log("✓ Inspector de teclado, foco y ratón activo. Interactúa con el lienzo superior.");`
        }
      ]
    },

    {
      id: 'apartado-formularios-acceso-control',
      title: '5.4 Acceso y Control de Formularios desde JavaScript',
      criteriaRef: 'Criterio e)',
      description: 'Colección document.forms, acceso estructurado a controles mediante form.elements, lectura diferenciada de inputs, checkboxes, radio buttons y selects, y serialización moderna con la API FormData.',
      theoryHtml: `
        <p>Los formularios HTML constituyen el principal canal de entrada de datos del usuario hacia la aplicación web. JavaScript proporciona APIs dedicadas que simplifican enormemente su lectura, modificación y empaquetado.</p>

        <h4>A. Acceso a Formularios y a sus Controles (<code>form.elements</code>)</h4>
        <ul>
          <li><strong><code>document.forms</code></strong>: Colección con todos los elementos <code>&lt;form&gt;</code> del documento (accesibles por índice o por atributo <code>name</code>/<code>id</code>).</li>
          <li><strong><code>form.elements</code></strong>: Colección ordenada con todos los controles del formulario (<code>input</code>, <code>select</code>, <code>textarea</code>, <code>button</code>). Permite acceder directamente por atributo <code>name</code>: <code>form.elements.correo.value</code>.</li>
        </ul>

        <h4>B. Lectura Correcta Según el Tipo de Control HTML</h4>
        <table style="width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 0.88rem;">
          <thead>
            <tr style="background: var(--bg-surface-2); text-align: left;">
              <th style="padding: 8px; border: var(--border-subtle);">Control HTML</th>
              <th style="padding: 8px; border: var(--border-subtle);">Propiedad de Lectura</th>
              <th style="padding: 8px; border: var(--border-subtle);">Observación Importante</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle);"><code>input[type="text/email/password"]</code>, <code>textarea</code></td>
              <td style="padding: 8px; border: var(--border-subtle);"><code>campo.value</code></td>
              <td style="padding: 8px; border: var(--border-subtle);">Devuelve siempre una cadena (<code>string</code>). Conviene aplicar <code>.trim()</code>.</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle);"><code>input[type="number"]</code></td>
              <td style="padding: 8px; border: var(--border-subtle);"><code>campo.valueAsNumber</code></td>
              <td style="padding: 8px; border: var(--border-subtle);"><code>campo.value</code> es texto; <code>valueAsNumber</code> entrega directamente un <code>number</code> (o <code>NaN</code> si está vacío).</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle);"><code>input[type="checkbox"]</code></td>
              <td style="padding: 8px; border: var(--border-subtle);"><code>campo.checked</code></td>
              <td style="padding: 8px; border: var(--border-subtle);">Booleano (<code>true</code>/<code>false</code>). <strong>Error clásico:</strong> leer <code>.value</code> devuelve <code>"on"</code> aunque esté desmarcado.</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle);"><code>input[type="radio"]</code> (grupo)</td>
              <td style="padding: 8px; border: var(--border-subtle);"><code>form.elements.turno.value</code></td>
              <td style="padding: 8px; border: var(--border-subtle);">O mediante selector <code>form.querySelector('input[name="turno"]:checked')?.value</code>.</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle);"><code>&lt;select&gt;</code></td>
              <td style="padding: 8px; border: var(--border-subtle);"><code>select.value</code> / <code>select.options[select.selectedIndex]</code></td>
              <td style="padding: 8px; border: var(--border-subtle);">Permite leer tanto el atributo <code>value</code> como el texto visible <code>.text</code> de la opción elegida.</td>
            </tr>
          </tbody>
        </table>

        <h4>C. La API Moderna <code>FormData</code></h4>
        <p>En lugar de consultar uno a uno diez inputs distintos, <code>new FormData(form)</code> recopila automáticamente todos los campos habilitados que posean atributo <code>name</code>:</p>
        <div style="background: var(--bg-surface-2); border: var(--border-subtle); border-radius: var(--radius-md); padding: 12px; margin: 10px 0; font-family: var(--font-code); font-size: 0.85rem;">
          const datos = new FormData(formulario);<br>
          const objetoDatos = Object.fromEntries(datos.entries());<br>
          // Nota: ¡Recuerda que cualquier campo SIN atributo name es ignorado por FormData!
        </div>
      `,
      callout: {
        type: 'fp-exam',
        title: 'Trampa Clásica con Checkboxes y FormData',
        text: 'Dos fallos muy frecuentes en pruebas prácticas: 1) Leer <code>checkbox.value</code> en lugar de <code>checkbox.checked</code>. 2) Olvidar el atributo <code>name</code> en los controles HTML: sin atributo <code>name</code>, <code>new FormData(form)</code> ignora completamente ese campo.'
      },
      examples: [
        {
          id: 'ex-ra5-acceso-formdata',
          title: 'Ejemplo Visual: Lectura de Controles con form.elements y FormData',
          description: 'Modifica los valores del formulario de matrícula en el lienzo y pulsa "▶ Ejecutar" (o el botón "Extraer Datos") para inspeccionar cómo se leen textos, selects, radios, checkboxes y FormData.',
          isVisual: true,
          domFixture: `
            <div class="dom-card-preview" id="ra5-panel-formdata">
              <div class="dom-title-box">
                <h4 class="dom-title-text">Ficha de Matrícula DAW</h4>
                <span class="dom-badge badge-brand">API FormData</span>
              </div>
              <form id="ra5-form-matricula">
                <div class="dom-controls-row" style="margin-top: 4px;">
                  <input type="text" name="alumno" class="dom-input-preview" value="Lucía Navarro" placeholder="Nombre completo" style="flex: 1; min-width: 160px;">
                  <select name="modulo" class="dom-input-preview">
                    <option value="DWEC" selected>0612 · DWEC</option>
                    <option value="DWES">0613 · DWES</option>
                    <option value="DIW">0614 · DIW</option>
                  </select>
                </div>
                <div class="dom-controls-row" style="font-size: 0.84rem;">
                  <label><input type="radio" name="turno" value="mañana" checked> Mañana</label>
                  <label><input type="radio" name="turno" value="tarde"> Tarde</label>
                  <label style="margin-left: 10px;"><input type="checkbox" name="solicitaBeca" checked> Solicita Beca</label>
                  <button type="submit" class="dom-btn-preview dom-btn-primary" style="margin-left: auto;">Extraer Datos</button>
                </div>
              </form>
              <div class="dom-alert-box" id="ra5-salida-formdata">
                Pulsa "▶ Ejecutar" o "Extraer Datos" para serializar el formulario.
              </div>
            </div>
          `,
          initialCode: `// Lectura profesional de controles con form.elements y new FormData()
const formulario = document.getElementById("ra5-form-matricula");
const salida = document.getElementById("ra5-salida-formdata");

function leerFormulario() {
  // 1. Acceso directo vía form.elements (por atributo name)
  const nombre = formulario.elements.alumno.value.trim();
  const modulo = formulario.elements.modulo.value;
  const turno = formulario.elements.turno.value;
  const tieneBeca = formulario.elements.solicitaBeca.checked; // ¡Booleano .checked!

  // 2. Serialización rápida con FormData
  const fd = new FormData(formulario);
  const objetoSerializado = Object.fromEntries(fd.entries());

  salida.className = "dom-alert-box alert-success";
  salida.textContent = \`✓ Alumno: \${nombre} | Módulo: \${modulo} | Turno: \${turno} | Beca: \${tieneBeca ? "Sí" : "No"}\`;

  console.log("=== Lectura vía form.elements ===", { nombre, modulo, turno, tieneBeca });
  console.log("=== Serialización vía FormData ===", objetoSerializado);
}

// Interceptamos submit para leer sin recargar la página
formulario.addEventListener("submit", (event) => {
  event.preventDefault();
  leerFormulario();
});

// Ejecución inmediata de demostración
leerFormulario();`
        }
      ]
    },

    {
      id: 'apartado-formularios-eventos-dinamicos',
      title: '5.5 Eventos de Formulario y Comportamiento Reactivo',
      criteriaRef: 'Criterios d), e), f)',
      description: 'Ciclo de eventos propios de los formularios (input, change, submit, reset) y modificación dinámica de apariencia y comportamiento: contadores en vivo, campos condicionales y activación de botones.',
      theoryHtml: `
        <p>Un formulario moderno no espera a que el usuario pulse "Enviar" para reaccionar: guía al usuario en tiempo real modificando su apariencia, habilitando o deshabilitando secciones y ofreciendo retroalimentación inmediata.</p>

        <h4>A. Eventos Específicos del Ciclo de Vida de un Formulario</h4>
        <ul>
          <li><strong><code>input</code></strong>: Se dispara <strong>inmediatamente en cada cambio</strong> de valor (al teclear, pegar texto, mover un slider <code>range</code> o borrar). Es el evento ideal para contadores de caracteres, búsquedas en vivo y validaciones instantáneas.</li>
          <li><strong><code>change</code></strong>: En campos de texto y <code>&lt;textarea&gt;</code>, solo se dispara cuando el valor cambió <strong>y el campo pierde el foco</strong>. En <code>&lt;select&gt;</code>, <code>checkbox</code> y <code>radio</code>, se dispara al instante de seleccionar otra opción.</li>
          <li><strong><code>submit</code></strong>: Se dispara en el elemento <code>&lt;form&gt;</code> (no en el botón) cuando el usuario pulsa un botón <code>type="submit"</code> o presiona <code>Enter</code> en un campo. Siempre debemos invocar <code>event.preventDefault()</code> si vamos a validar o enviar los datos desde JavaScript.</li>
          <li><strong><code>reset</code></strong>: Se dispara al pulsar un botón <code>type="reset"</code> o invocar <code>form.reset()</code>, útil para limpiar mensajes de error y estilos visuales.</li>
        </ul>

        <h4>B. Modificación Dinámica de Apariencia y Comportamiento</h4>
        <p>Combinando eventos de formulario con propiedades DOM podemos construir interfaces reactivas:</p>
        <ul>
          <li>Habilitar o bloquear controles mediante la propiedad booleana <code>control.disabled = true | false</code>.</li>
          <li>Mostrar u ocultar campos condicionales en función de la opción seleccionada en un <code>&lt;select&gt;</code> o <code>checkbox</code>.</li>
          <li>Conmutar clases semánticas (<code>badge-success</code>, <code>badge-danger</code>) para alertar de límites de longitud o estados válidos.</li>
        </ul>
      `,
      callout: {
        type: 'architecture',
        title: '¿Por qué escuchar "submit" en el <form> y no "click" en el botón?',
        text: 'El usuario puede enviar un formulario pulsando la tecla <strong>Enter</strong> dentro de cualquier campo de texto sin hacer clic con el ratón en el botón. Si escuchas <code>click</code> en el botón, perderás ese envío; si escuchas <code>submit</code> en el <code>&lt;form&gt;</code>, capturas ambas vías de envío de forma accesible.'
      },
      examples: [
        {
          id: 'ex-ra5-formulario-reactivo',
          title: 'Ejemplo Visual: Formulario Reactivo con Contador en Vivo y Campo Condicional',
          description: 'Ejecuta el código y prueba a escribir en el cuadro de descripción o cambiar el tipo de incidencia en el desplegable: observa cómo el contador, el campo condicional y el botón de envío reaccionan al instante.',
          isVisual: true,
          domFixture: `
            <div class="dom-card-preview" id="ra5-panel-reactivo">
              <div class="dom-title-box">
                <h4 class="dom-title-text">Parte de Incidencia Técnica</h4>
                <span class="dom-badge badge-brand" id="ra5-contador-chars">0 / 60 caracteres</span>
              </div>
              <form id="ra5-form-incidencia">
                <div class="dom-controls-row" style="margin-top: 4px;">
                  <select id="ra5-select-tipo" class="dom-input-preview">
                    <option value="software">Software / Aplicaciones</option>
                    <option value="hardware">Hardware (requiere Nº de Equipo)</option>
                  </select>
                  <input type="text" id="ra5-input-equipo" class="dom-input-preview" placeholder="Nº inventario (ej: PC-14)" style="display: none; flex: 1;">
                </div>
                <textarea id="ra5-textarea-desc" class="dom-input-preview" rows="2" maxlength="60" placeholder="Describe el problema (mínimo 10 caracteres)..." style="width: 100%; margin-top: 8px; box-sizing: border-box;"></textarea>
                <div class="dom-controls-row">
                  <button type="submit" id="ra5-btn-enviar-parte" class="dom-btn-preview dom-btn-primary" disabled>Enviar Parte</button>
                  <button type="reset" class="dom-btn-preview">Limpiar</button>
                </div>
              </form>
              <div class="dom-alert-box" id="ra5-estado-parte">
                Escribe al menos 10 caracteres para habilitar el envío.
              </div>
            </div>
          `,
          initialCode: `// Eventos input, change, submit y reset en un formulario reactivo
const form = document.getElementById("ra5-form-incidencia");
const selectTipo = document.getElementById("ra5-select-tipo");
const inputEquipo = document.getElementById("ra5-input-equipo");
const textareaDesc = document.getElementById("ra5-textarea-desc");
const contador = document.getElementById("ra5-contador-chars");
const btnEnviar = document.getElementById("ra5-btn-enviar-parte");
const estadoParte = document.getElementById("ra5-estado-parte");

const MAX_CHARS = 60;
const MIN_CHARS = 10;

// 1. Evento "change" en <select>: muestra u oculta campo condicional
selectTipo.addEventListener("change", () => {
  const esHardware = selectTipo.value === "hardware";
  inputEquipo.style.display = esHardware ? "inline-block" : "none";
  if (!esHardware) inputEquipo.value = "";
});

// 2. Evento "input" en <textarea>: contador en tiempo real y activación de botón
textareaDesc.addEventListener("input", () => {
  const longitud = textareaDesc.value.trim().length;
  contador.textContent = \`\${longitud} / \${MAX_CHARS} caracteres\`;

  if (longitud >= MIN_CHARS) {
    btnEnviar.disabled = false;
    contador.className = "dom-badge badge-success";
  } else {
    btnEnviar.disabled = true;
    contador.className = "dom-badge badge-danger";
  }
});

// 3. Evento "submit" en el <form>
form.addEventListener("submit", (event) => {
  event.preventDefault();
  estadoParte.className = "dom-alert-box alert-success";
  estadoParte.textContent = \`✓ Parte registrado (\${selectTipo.value.toUpperCase()}): "\${textareaDesc.value.trim()}"\`;
});

// 4. Evento "reset": restaura indicadores visuales y estados
form.addEventListener("reset", () => {
  inputEquipo.style.display = "none";
  contador.textContent = \`0 / \${MAX_CHARS} caracteres\`;
  contador.className = "dom-badge badge-brand";
  btnEnviar.disabled = true;
  estadoParte.className = "dom-alert-box";
  estadoParte.textContent = "Formulario reiniciado. Escribe al menos 10 caracteres.";
});

console.log("✓ Formulario reactivo conectado (eventos input, change, submit y reset).");`
        }
      ]
    },

    {
      id: 'apartado-validacion-constraint-api',
      title: '5.6 Validación de Formularios y Constraint Validation API',
      criteriaRef: 'Criterios e), f)',
      description: 'Validación declarativa HTML5, control personalizado con novalidate, inspección granular mediante ValidityState (campo.validity), métodos checkValidity(), reportValidity() y reglas personalizadas con setCustomValidity().',
      theoryHtml: `
        <p>Validar en cliente mejora radicalmente la experiencia de usuario al detectar errores antes de enviar peticiones innecesarias al servidor (aunque la validación en servidor sigue siendo obligatoria por seguridad).</p>

        <h4>A. Validación Declarativa HTML5 + <code>novalidate</code></h4>
        <p>HTML5 permite declarar restricciones directamente en el marcado (<code>required</code>, <code>type="email"</code>, <code>minlength</code>, <code>maxlength</code>, <code>min</code>, <code>max</code>, <code>pattern</code>). Si añadimos el atributo booleano <strong><code>novalidate</code></strong> a la etiqueta <code>&lt;form&gt;</code>, desactivamos los globos emergentes nativos del navegador para renderizar <strong>nuestros propios mensajes de error accesibles</strong> manteniendo activa la API de validación en JavaScript.</p>

        <h4>B. El Objeto <code>campo.validity</code> (<code>ValidityState</code>)</h4>
        <p>Cada control de formulario expone la propiedad <code>campo.validity</code> con banderas booleanas precisas que indican exactamente por qué falla un dato:</p>
        <table style="width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 0.88rem;">
          <thead>
            <tr style="background: var(--bg-surface-2); text-align: left;">
              <th style="padding: 8px; border: var(--border-subtle);">Propiedad de <code>validity</code></th>
              <th style="padding: 8px; border: var(--border-subtle);">Cuándo vale <code>true</code></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle);"><code>valueMissing</code></td>
              <td style="padding: 8px; border: var(--border-subtle);">El campo tiene <code>required</code> y está vacío.</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle);"><code>typeMismatch</code></td>
              <td style="padding: 8px; border: var(--border-subtle);">No cumple el formato del <code>type</code> (ej: <code>email</code> o <code>url</code> inválido).</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle);"><code>tooShort</code> / <code>tooLong</code></td>
              <td style="padding: 8px; border: var(--border-subtle);">Incumple <code>minlength</code> o <code>maxlength</code>.</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle);"><code>rangeUnderflow</code> / <code>rangeOverflow</code></td>
              <td style="padding: 8px; border: var(--border-subtle);">Un valor numérico es menor que <code>min</code> o mayor que <code>max</code>.</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle);"><code>patternMismatch</code></td>
              <td style="padding: 8px; border: var(--border-subtle);">No coincide con la expresión regular del atributo <code>pattern</code>.</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle);"><code>customError</code></td>
              <td style="padding: 8px; border: var(--border-subtle);">Se ha establecido un mensaje no vacío mediante <code>setCustomValidity()</code>.</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle); font-weight: 700; color: var(--color-success);"><code>valid</code></td>
              <td style="padding: 8px; border: var(--border-subtle);"><code>true</code> solo si <strong>todas</strong> las comprobaciones anteriores son correctas.</td>
            </tr>
          </tbody>
        </table>

        <h4>C. Métodos Clave de la Constraint Validation API</h4>
        <ul>
          <li><strong><code>form.checkValidity()</code> / <code>input.checkValidity()</code></strong>: Devuelve <code>true</code> si es válido o <code>false</code> si hay algún fallo (sin mostrar globos nativos).</li>
          <li><strong><code>form.reportValidity()</code></strong>: Comprueba la validez y además dispara la notificación visual nativa del navegador sobre el primer campo erróneo.</li>
          <li><strong><code>input.setCustomValidity("Mensaje")</code></strong>: Inyecta una regla de negocio personalizada (por ejemplo, comprobar que dos contraseñas coinciden). <strong>¡Regla crítica!</strong> Cuando el error se corrija, debes llamar a <code>input.setCustomValidity("")</code> (cadena vacía) para que vuelva a considerarse válido.</li>
        </ul>
      `,
      callout: {
        type: 'fp-exam',
        title: 'Trampa Crítica de setCustomValidity()',
        text: 'Si estableces <code>campo.setCustomValidity("Las contraseñas no coinciden")</code> y olvidas limpiarlo después con <code>campo.setCustomValidity("")</code> cuando el usuario corrige el texto, el campo quedará marcado como inválido (<code>customError: true</code>) <strong>para siempre</strong>, bloqueando el envío del formulario.'
      },
      examples: [
        {
          id: 'ex-ra5-constraint-validation',
          title: 'Ejemplo Visual: Validación de Registro con Constraint Validation API',
          description: 'Ejecuta el script y prueba a enviar el formulario con un email inválido, una clave corta o contraseñas distintas para ver cómo la API detecta cada propiedad de ValidityState y aplica setCustomValidity().',
          isVisual: true,
          domFixture: `
            <div class="dom-card-preview" id="ra5-panel-validacion">
              <div class="dom-title-box">
                <h4 class="dom-title-text">Alta de Cuenta (Constraint Validation API)</h4>
                <span class="dom-badge badge-brand" id="ra5-badge-validez">SIN VALIDAR</span>
              </div>
              <form id="ra5-form-registro" novalidate>
                <div class="dom-controls-row" style="margin-top: 4px;">
                  <input type="email" id="ra5-reg-email" class="dom-input-preview" required placeholder="Correo (ej: ana@daw.es)" style="flex: 1; min-width: 170px;">
                  <input type="password" id="ra5-reg-pass" class="dom-input-preview" required minlength="6" placeholder="Clave (mín. 6)" style="width: 140px;">
                  <input type="password" id="ra5-reg-pass2" class="dom-input-preview" required placeholder="Repetir clave" style="width: 140px;">
                  <button type="submit" class="dom-btn-preview dom-btn-primary">Validar Alta</button>
                </div>
              </form>
              <div class="dom-alert-box" id="ra5-msg-validacion">
                Pulsa "▶ Ejecutar" y luego "Validar Alta" probando datos válidos y erróneos.
              </div>
            </div>
          `,
          initialCode: `// Validación personalizada con novalidate, ValidityState y setCustomValidity()
const form = document.getElementById("ra5-form-registro");
const email = document.getElementById("ra5-reg-email");
const pass1 = document.getElementById("ra5-reg-pass");
const pass2 = document.getElementById("ra5-reg-pass2");
const badge = document.getElementById("ra5-badge-validez");
const msgBox = document.getElementById("ra5-msg-validacion");

function comprobarCoincidenciaClaves() {
  if (pass2.value && pass1.value !== pass2.value) {
    pass2.setCustomValidity("Las dos contraseñas deben coincidir exactamente.");
  } else {
    // Imprescindible: cadena vacía limpia el estado customError
    pass2.setCustomValidity("");
  }
}

pass1.addEventListener("input", comprobarCoincidenciaClaves);
pass2.addEventListener("input", comprobarCoincidenciaClaves);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  comprobarCoincidenciaClaves();

  if (form.checkValidity()) {
    badge.className = "dom-badge badge-success";
    badge.textContent = "✓ VÁLIDO";
    msgBox.className = "dom-alert-box alert-success";
    msgBox.textContent = \`✓ Formulario validado correctamente para \${email.value}.\`;
    return;
  }

  // Inspeccionamos el motivo exacto mediante ValidityState
  let motivo = "Revisa los campos obligatorios.";
  if (email.validity.valueMissing) motivo = "El correo electrónico es obligatorio.";
  else if (email.validity.typeMismatch) motivo = "El formato del correo electrónico no es válido.";
  else if (pass1.validity.valueMissing || pass1.validity.tooShort) motivo = "La contraseña debe tener al menos 6 caracteres.";
  else if (pass2.validity.customError) motivo = pass2.validationMessage;

  badge.className = "dom-badge badge-danger";
  badge.textContent = "✕ INVÁLIDO";
  msgBox.className = "dom-alert-box";
  msgBox.textContent = \`⚠ Error de validación: \${motivo}\`;
});

msgBox.textContent = "✓ Validador activo. Prueba a enviar vacío, con mal email o claves distintas.";
console.log("✓ Constraint Validation API lista sobre #ra5-form-registro.");`
        }
      ]
    },

    {
      id: 'apartado-expresiones-regulares',
      title: '5.7 Expresiones Regulares (RegExp) para Validación Avanzada',
      criteriaRef: 'Criterio g)',
      description: 'Sintaxis de patrones RegExp: anclas (^, $), clases de caracteres, cuantificadores, banderas (i, g, m), métodos test()/match()/replace() y patrones esenciales de validación en aplicaciones españolas.',
      theoryHtml: `
        <p>Las <strong>Expresiones Regulares (<code>RegExp</code>)</strong> son patrones formales que permiten validar, buscar o transformar cadenas de texto complejas (DNI, códigos postales, matrículas, contraseñas robustas) en una sola línea de código.</p>

        <h4>A. Bloques Fundamentales de una Expresión Regular</h4>
        <table style="width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 0.88rem;">
          <thead>
            <tr style="background: var(--bg-surface-2); text-align: left;">
              <th style="padding: 8px; border: var(--border-subtle);">Símbolo / Token</th>
              <th style="padding: 8px; border: var(--border-subtle);">Significado</th>
              <th style="padding: 8px; border: var(--border-subtle);">Ejemplo</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle);"><code>^</code> y <code>$</code></td>
              <td style="padding: 8px; border: var(--border-subtle);">Inicio y fin exacto de cadena (<strong>imprescindibles al validar</strong>).</td>
              <td style="padding: 8px; border: var(--border-subtle);"><code>/^\\d{5}$/</code> (exactamente 5 dígitos)</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle);"><code>\\d</code>, <code>\\w</code>, <code>\\s</code></td>
              <td style="padding: 8px; border: var(--border-subtle);">Dígito (<code>0-9</code>), alfanumérico (<code>A-Za-z0-9_</code>), espacio en blanco.</td>
              <td style="padding: 8px; border: var(--border-subtle);"><code>\\d{4}</code> → 4 cifras</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle);"><code>[A-Z]</code>, <code>[^0-9]</code></td>
              <td style="padding: 8px; border: var(--border-subtle);">Conjunto de caracteres permitidos o negados (<code>^</code> dentro de corchetes).</td>
              <td style="padding: 8px; border: var(--border-subtle);"><code>[XYZ]</code> → X, Y o Z</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle);"><code>+</code>, <code>*</code>, <code>?</code>, <code>{n,m}</code></td>
              <td style="padding: 8px; border: var(--border-subtle);">Cuantificadores: 1 o más, 0 o más, opcional (0 o 1), rango exacto.</td>
              <td style="padding: 8px; border: var(--border-subtle);"><code>[a-z]{3,12}</code></td>
            </tr>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle);"><code>(?:...)</code> y <code>|</code></td>
              <td style="padding: 8px; border: var(--border-subtle);">Agrupación sin captura y operador lógico OR (alternancia).</td>
              <td style="padding: 8px; border: var(--border-subtle);"><code>^(?:6|7|9)\\d{8}$</code></td>
            </tr>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle);">Banderas: <code>i</code>, <code>g</code>, <code>m</code></td>
              <td style="padding: 8px; border: var(--border-subtle);"><code>i</code> (insensible a mayúsculas), <code>g</code> (búsqueda global), <code>m</code> (multilínea).</td>
              <td style="padding: 8px; border: var(--border-subtle);"><code>/daw/i.test("DAW") // true</code></td>
            </tr>
          </tbody>
        </table>

        <h4>B. Catálogo de Patrones Reales en FP DAW</h4>
        <ul>
          <li><strong>DNI Español (formato)</strong>: <code>/^[0-9]{8}[A-HJ-NP-TV-Z]$/</code> (8 cifras y letra válida en mayúscula).</li>
          <li><strong>Código Postal Español (01000 a 52999)</strong>: <code>/^(?:0[1-9]|[1-4]\\d|5[0-2])\\d{3}$/</code>.</li>
          <li><strong>Teléfono Español (9 dígitos empezando por 6, 7, 8 o 9)</strong>: <code>/^[6-9]\\d{8}$/</code>.</li>
          <li><strong>Contraseña Fuerte (mín. 8 chars, 1 mayúscula, 1 minúscula y 1 número)</strong>: <code>/^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d).{8,}$/</code>.</li>
        </ul>
      `,
      callout: {
        type: 'fp-exam',
        title: 'Dos Errores Clásicos con RegExp en JavaScript',
        text: '1) <strong>Olvidar las anclas <code>^</code> y <code>$</code></strong>: <code>/\\d{5}/.test("abc12345xyz")</code> devuelve <code>true</code> porque encuentra 5 dígitos dentro del texto. Con anclas <code>/^\\d{5}$/</code> exige coincidencia total.<br>2) <strong>Usar la bandera <code>/g</code> con <code>.test()</code></strong>: una regex global mantiene estado en <code>regex.lastIndex</code> y puede alternar <code>true</code> y <code>false</code> en llamadas consecutivas. Para validar campos con <code>.test()</code>, <strong>no uses la bandera <code>g</code></strong>.'
      },
      examples: [
        {
          id: 'ex-ra5-laboratorio-regex',
          title: 'Ejemplo Visual: Validador Interactivo de DNI, Código Postal y Teléfono',
          description: 'Ejecuta el script y prueba distintos valores en los tres campos del lienzo (por ejemplo: 12345678Z, 30201, 612345678) para ver la evaluación inmediata con RegExp.prototype.test().',
          isVisual: true,
          domFixture: `
            <div class="dom-card-preview" id="ra5-panel-regex">
              <div class="dom-title-box">
                <h4 class="dom-title-text">Laboratorio RegExp en Tiempo Real</h4>
                <span class="dom-badge badge-brand">RegExp.test()</span>
              </div>
              <div class="dom-list-container">
                <div class="dom-list-item">
                  <label for="ra5-rx-dni" style="font-weight: 600; min-width: 90px;">DNI:</label>
                  <input type="text" id="ra5-rx-dni" class="dom-input-preview" value="12345678Z" placeholder="8 dígitos + letra" style="flex: 1; margin: 0 10px;">
                  <span class="dom-badge" id="ra5-rx-dni-badge">PENDIENTE</span>
                </div>
                <div class="dom-list-item">
                  <label for="ra5-rx-cp" style="font-weight: 600; min-width: 90px;">Cód. Postal:</label>
                  <input type="text" id="ra5-rx-cp" class="dom-input-preview" value="30201" placeholder="01000 - 52999" style="flex: 1; margin: 0 10px;">
                  <span class="dom-badge" id="ra5-rx-cp-badge">PENDIENTE</span>
                </div>
                <div class="dom-list-item">
                  <label for="ra5-rx-tel" style="font-weight: 600; min-width: 90px;">Teléfono:</label>
                  <input type="text" id="ra5-rx-tel" class="dom-input-preview" value="600123456" placeholder="9 dígitos (6-9...)" style="flex: 1; margin: 0 10px;">
                  <span class="dom-badge" id="ra5-rx-tel-badge">PENDIENTE</span>
                </div>
              </div>
            </div>
          `,
          initialCode: `// Validación en vivo mediante Expresiones Regulares (ancladas con ^ y $, sin bandera g)
const PATRONES = {
  dni: /^\\d{8}[A-HJ-NP-TV-Z]$/,
  cp: /^(?:0[1-9]|[1-4]\\d|5[0-2])\\d{3}$/,
  tel: /^[6-9]\\d{8}$/
};

const campos = [
  { input: document.getElementById("ra5-rx-dni"), badge: document.getElementById("ra5-rx-dni-badge"), regex: PATRONES.dni, nombre: "DNI" },
  { input: document.getElementById("ra5-rx-cp"),  badge: document.getElementById("ra5-rx-cp-badge"),  regex: PATRONES.cp,  nombre: "CP" },
  { input: document.getElementById("ra5-rx-tel"), badge: document.getElementById("ra5-rx-tel-badge"), regex: PATRONES.tel, nombre: "Teléfono" }
];

function evaluarCampo({ input, badge, regex }) {
  const valor = input.value.trim();
  const esValido = regex.test(valor);

  badge.className = esValido ? "dom-badge badge-success" : "dom-badge badge-danger";
  badge.textContent = esValido ? "✓ VÁLIDO" : "✕ INVÁLIDO";
  return esValido;
}

// Vinculamos validación instantánea al evento "input" y evaluamos estado inicial
campos.forEach((cfg) => {
  cfg.input.addEventListener("input", () => evaluarCampo(cfg));
  const ok = evaluarCampo(cfg);
  console.log(\`[\${cfg.nombre}] "\${cfg.input.value}" → \${ok ? "VÁLIDO" : "INVÁLIDO"}\`);
});`
        }
      ]
    },

    {
      id: 'apartado-cookies-depuracion-documentacion',
      title: '5.8 Cookies en Formularios, Depuración y Documentación de Eventos',
      criteriaRef: 'Criterios f), h)',
      description: 'Lectura y escritura de cookies desde cliente (document.cookie) para recordar preferencias de formularios, buenas prácticas de seguridad (SameSite, encodeURIComponent), depuración de eventos en DevTools y documentación JSDoc.',
      theoryHtml: `
        <p>El currículo oficial del módulo incluye el uso de <strong>cookies</strong> junto a la interacción con formularios para recordar preferencias entre visitas (como recordar el nombre de usuario), así como las técnicas de prueba, depuración y documentación del código de eventos.</p>

        <h4>A. Lectura y Escritura de Cookies (<code>document.cookie</code>)</h4>
        <p>Una cookie es un pequeño fragmento de texto (máx. ~4 KB) asociado a un dominio que se envía automáticamente en las cabeceras HTTP. En JavaScript se gestiona a través de la propiedad especial <code>document.cookie</code>:</p>
        <div style="background: var(--bg-surface-2); border: var(--border-subtle); border-radius: var(--radius-md); padding: 12px; margin: 10px 0; font-family: var(--font-code); font-size: 0.84rem;">
          // 1. Escribir una cookie válida durante 7 días (max-age en segundos)<br>
          const valorSeguro = encodeURIComponent("usuario_daw");<br>
          document.cookie = \`ultimoUsuario=\${valorSeguro}; max-age=604800; path=/; SameSite=Lax\`;<br><br>
          // 2. Eliminar una cookie (asignar max-age=0)<br>
          document.cookie = "ultimoUsuario=; max-age=0; path=/; SameSite=Lax";
        </div>
        <ul>
          <li><strong>Codificación obligatoria</strong>: Utiliza siempre <code>encodeURIComponent()</code> al escribir y <code>decodeURIComponent()</code> al leer para evitar que caracteres como <code>;</code> o <code>=</code> rompan el formato.</li>
          <li><strong>Atributos de seguridad</strong>: <code>SameSite=Lax</code> o <code>Strict</code> protege frente a ataques CSRF; <code>Secure</code> restringe el envío a HTTPS; las cookies sensibles de sesión deben marcarse como <code>HttpOnly</code> desde el servidor para que JavaScript no pueda leerlas.</li>
        </ul>

        <h4>B. Pruebas, Depuración y Documentación Profesional (Criterio h)</h4>
        <ul>
          <li><strong>Pestaña <em>Event Listeners</em> en DevTools</strong>: Al inspeccionar un elemento HTML en Chrome/Firefox DevTools, la subpestaña <em>Event Listeners</em> lista todos los manejadores activos, su fase (captura/burbujeo) y la línea exacta del archivo JS.</li>
          <li><strong>Utilidad <code>monitorEvents(elemento, ['click', 'input'])</code></strong>: Comando de la consola de DevTools que imprime en tiempo real todos los eventos disparados sobre un nodo sin modificar el código fuente.</li>
          <li><strong>Documentación JSDoc</strong>: Documentar siempre la firma de las funciones manejadoras (<code>@param {SubmitEvent} event</code>) y validadores (<code>@returns {boolean}</code>) facilita el trabajo en equipo y el mantenimiento.</li>
        </ul>
      `,
      callout: {
        type: 'architecture',
        title: 'Seguridad en Formularios y Cookies',
        text: 'Nunca almacenes contraseñas ni tokens confidenciales en cookies accesibles desde <code>document.cookie</code> ni en <code>localStorage</code>. Reserva las cookies de cliente exclusivamente para preferencias no sensibles (idioma, tema visual o último correo recordado).'
      },
      examples: [
        {
          id: 'ex-ra5-cookies-preferencia',
          title: 'Ejemplo Visual: Recordar Usuario con Cookies y Auditoría JSDoc',
          description: 'Ejecuta el script para activar las funciones auxiliares de lectura/escritura de cookies. Introduce un nombre, marca "Recordar usuario" y pulsa Guardar o Borrar Preferencia para comprobar el funcionamiento.',
          isVisual: true,
          domFixture: `
            <div class="dom-card-preview" id="ra5-panel-cookies">
              <div class="dom-title-box">
                <h4 class="dom-title-text">Acceso con Preferencia Persistente</h4>
                <span class="dom-badge badge-brand" id="ra5-badge-cookie">Sin preferencia</span>
              </div>
              <form id="ra5-form-cookie">
                <div class="dom-controls-row" style="margin-top: 4px;">
                  <input type="text" id="ra5-cookie-usuario" class="dom-input-preview" placeholder="Nombre de usuario..." style="flex: 1; min-width: 160px;">
                  <label style="font-size: 0.84rem; display: inline-flex; align-items: center; gap: 5px;">
                    <input type="checkbox" id="ra5-cookie-recordar" checked> Recordar
                  </label>
                  <button type="submit" class="dom-btn-preview dom-btn-primary">Guardar</button>
                  <button type="button" id="ra5-btn-borrar-cookie" class="dom-btn-preview">Borrar</button>
                </div>
              </form>
              <div class="dom-alert-box" id="ra5-estado-cookie">
                Pulsa "▶ Ejecutar" para cargar las utilidades de cookies y probar la persistencia.
              </div>
            </div>
          `,
          initialCode: `/**
 * Guarda una cookie codificada de forma segura con atributo SameSite.
 * @param {string} nombre - Clave identificadora de la cookie.
 * @param {string} valor - Valor textual a almacenar.
 * @param {number} [segundos=3600] - Tiempo de vida (max-age).
 */
function guardarCookie(nombre, valor, segundos = 3600) {
  document.cookie = \`\${encodeURIComponent(nombre)}=\${encodeURIComponent(valor)}; max-age=\${segundos}; path=/; SameSite=Lax\`;
}

/**
 * Recupera el valor de una cookie por su clave o devuelve null si no existe.
 * @param {string} nombre - Clave de la cookie a consultar.
 * @returns {string|null}
 */
function leerCookie(nombre) {
  const claveBuscada = encodeURIComponent(nombre) + "=";
  const pares = document.cookie ? document.cookie.split("; ") : [];
  for (const par of pares) {
    if (par.startsWith(claveBuscada)) {
      return decodeURIComponent(par.slice(claveBuscada.length));
    }
  }
  return null;
}

const form = document.getElementById("ra5-form-cookie");
const inputUser = document.getElementById("ra5-cookie-usuario");
const chkRecordar = document.getElementById("ra5-cookie-recordar");
const btnBorrar = document.getElementById("ra5-btn-borrar-cookie");
const badge = document.getElementById("ra5-badge-cookie");
const estado = document.getElementById("ra5-estado-cookie");
const CLAVE = "daw_ra5_usuario";

function sincronizarVista(valorActual) {
  if (valorActual) {
    inputUser.value = valorActual;
    badge.className = "dom-badge badge-success";
    badge.textContent = \`Guardado: \${valorActual}\`;
  } else {
    badge.className = "dom-badge";
    badge.textContent = "Sin preferencia";
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const nombre = inputUser.value.trim();
  if (!nombre) {
    estado.className = "dom-alert-box";
    estado.textContent = "⚠ Introduce un nombre de usuario antes de guardar.";
    return;
  }

  if (chkRecordar.checked) {
    guardarCookie(CLAVE, nombre, 86400);
    const leida = leerCookie(CLAVE);
    sincronizarVista(leida || nombre);
    estado.className = "dom-alert-box alert-success";
    estado.textContent = leida
      ? \`✓ Cookie '\${CLAVE}' guardada y verificada (\${leida}).\`
      : \`✓ Sintaxis document.cookie ejecutada para '\${nombre}' (nota: el protocolo file:// puede limitar cookies en algunos navegadores).\`;
  } else {
    guardarCookie(CLAVE, "", 0);
    sincronizarVista(null);
    estado.className = "dom-alert-box";
    estado.textContent = "Casilla 'Recordar' desmarcada: no se persiste la cookie.";
  }
});

btnBorrar.addEventListener("click", () => {
  guardarCookie(CLAVE, "", 0);
  inputUser.value = "";
  sincronizarVista(null);
  estado.className = "dom-alert-box";
  estado.textContent = "✓ Cookie eliminada asignando max-age=0.";
});

// Carga inicial si ya existía una cookie guardada
const previo = leerCookie(CLAVE);
sincronizarVista(previo);
estado.textContent = previo
  ? \`✓ Preferencia recuperada automáticamente de document.cookie: "\${previo}".\`
  : "✓ Utilidades de cookies activas. Escribe un nombre y pulsa Guardar.";
console.log("Valor actual de la cookie:", previo);`
        }
      ]
    }
  ],

  // =========================================================================
  // TEST DE AUTOEVALUACIÓN TEÓRICO-PRÁCTICA (12 PREGUNTAS DE EXAMEN OFICIAL)
  // =========================================================================
  quizzes: [
    {
      id: 'quiz-ra5-1',
      topicTag: 'Apartado 5.1: Modelos de Eventos',
      difficulty: 'Básico',
      difficultyClass: 'diff-facil',
      question: '¿Cuál es la principal ventaja de addEventListener() frente a la asignación directa btn.onclick = fn?',
      options: [
        'btn.onclick no funciona en dispositivos móviles modernos.',
        'addEventListener() permite registrar múltiples manejadores independientes para el mismo evento sin sobrescribirse y configurar opciones como once o capture.',
        'addEventListener() no recibe el objeto Event como parámetro.',
        'btn.onclick solo puede utilizarse dentro de etiquetas <form>.'
      ],
      correctIndex: 1,
      explanation: 'Asignar una función a btn.onclick sobrescribe cualquier manejador previo en esa propiedad. Con addEventListener() puedes añadir tantos listeners como necesites sobre el mismo evento y controlar la fase de captura u opciones como { once: true }.'
    },
    {
      id: 'quiz-ra5-2',
      topicTag: 'Apartado 5.1: removeEventListener',
      difficulty: 'Examen FP',
      difficultyClass: 'diff-examen',
      question: 'Analiza el siguiente código. ¿Conseguirá eliminar el manejador del evento click?',
      codeSnippet: `const btn = document.getElementById("guardar");
btn.addEventListener("click", () => console.log("Guardado"));
btn.removeEventListener("click", () => console.log("Guardado"));`,
      options: [
        'Sí, porque el cuerpo de ambas funciones flecha es idéntico.',
        'No, porque cada función flecha crea una referencia distinta en memoria; para eliminarlo hay que pasar exactamente la misma referencia de función.',
        'Sí, porque removeEventListener borra todos los listeners de tipo click del botón.',
        'Lanza un SyntaxError porque removeEventListener no acepta funciones flecha.'
      ],
      correctIndex: 1,
      explanation: 'removeEventListener() compara funciones por referencia en memoria. Al escribir una nueva función flecha inline, JavaScript crea un objeto función diferente que no coincide con el registrado inicialmente.'
    },
    {
      id: 'quiz-ra5-3',
      topicTag: 'Apartado 5.2: Fases del Evento',
      difficulty: 'Intermedio',
      difficultyClass: 'diff-medio',
      question: 'Según el estándar W3C del modelo de eventos, ¿cuál es el orden exacto de las tres fases cuando el usuario hace clic sobre un botón anidado?',
      options: [
        'Bubbling (Burbujeo) → Target (Destino) → Capturing (Captura)',
        'Target (Destino) → Capturing (Captura) → Bubbling (Burbujeo)',
        'Capturing (Captura) → Target (Destino) → Bubbling (Burbujeo)',
        'Focus → Target → PreventDefault'
      ],
      correctIndex: 2,
      explanation: 'El evento siempre desciende primero desde window hasta el nodo destino (Captura), alcanza el elemento origen (Target) y finalmente asciende de nuevo hacia la raíz (Burbujeo).'
    },
    {
      id: 'quiz-ra5-4',
      topicTag: 'Apartado 5.2: preventDefault vs stopPropagation',
      difficulty: 'Examen FP',
      difficultyClass: 'diff-examen',
      question: 'Un formulario contiene un botón de envío. Queremos evitar que el navegador recargue la página al enviar el formulario. ¿Qué método debemos invocar dentro del listener del evento submit?',
      options: [
        'event.stopPropagation()',
        'event.preventDefault()',
        'event.cancelBubble = true',
        'form.stopSubmission()'
      ],
      correctIndex: 1,
      explanation: 'event.preventDefault() cancela el comportamiento predeterminado del navegador (enviar la petición HTTP y recargar la página). stopPropagation() únicamente detiene la propagación del evento por el árbol DOM, pero no impide el envío.'
    },
    {
      id: 'quiz-ra5-5',
      topicTag: 'Apartado 5.3: Teclado (key vs code)',
      difficulty: 'Intermedio',
      difficultyClass: 'diff-medio',
      question: 'En un evento keydown, ¿qué diferencia existe entre event.key y event.code?',
      options: [
        'event.key devuelve el carácter o valor lógico producido según la distribución del teclado, mientras que event.code identifica la tecla física independientemente del idioma.',
        'event.code devuelve el código ASCII numérico y event.key está obsoleto.',
        'Son sinónimos exactos en todos los navegadores.',
        'event.key solo funciona para letras y event.code solo para teclas de función F1-F12.'
      ],
      correctIndex: 0,
      explanation: 'event.key refleja el significado del carácter (ej: "a", "A", "ñ", "Enter") dependiendo del idioma y Shift; event.code representa la posición física de la tecla en el teclado (ej: "KeyA", "Space").'
    },
    {
      id: 'quiz-ra5-6',
      topicTag: 'Apartado 5.3: Eventos de Foco y Carga',
      difficulty: 'Intermedio',
      difficultyClass: 'diff-medio',
      question: '¿Qué evento de foco debemos utilizar si deseamos aplicar delegación de eventos directamente en un elemento <form> para detectar cuando cualquiera de sus inputs recibe foco?',
      options: [
        'focus, porque burbujea automáticamente hasta el elemento form.',
        'focusin, ya que a diferencia de focus sí se propaga en la fase de burbujeo.',
        'blur, porque se dispara al entrar en un input.',
        'DOMContentLoaded, porque captura todos los focos del formulario.'
      ],
      correctIndex: 1,
      explanation: 'Los eventos focus y blur no burbujean. Para delegar eventos de foco desde un ancestro como <form>, el estándar ofrece focusin y focusout, que sí burbujean.'
    },
    {
      id: 'quiz-ra5-7',
      topicTag: 'Apartado 5.4: Controles de Formulario',
      difficulty: 'Examen FP',
      difficultyClass: 'diff-examen',
      question: 'Dado <input type="checkbox" id="acepto" name="acepto">, ¿cómo se comprueba correctamente si el usuario ha marcado la casilla?',
      options: [
        'if (acepto.value === true)',
        'if (acepto.selected === true)',
        'if (acepto.checked)',
        'if (acepto.getAttribute("checked") === "on")'
      ],
      correctIndex: 2,
      explanation: 'La propiedad booleana checkbox.checked refleja en tiempo real si la casilla está marcada o no. La propiedad .value de un checkbox sin atributo value explícito devuelve siempre "on", esté marcada o desmarcada.'
    },
    {
      id: 'quiz-ra5-8',
      topicTag: 'Apartado 5.4: API FormData',
      difficulty: 'Básico',
      difficultyClass: 'diff-facil',
      question: 'Al utilizar new FormData(formulario), uno de los <input> del formulario no aparece en los datos recogidos a pesar de tener un id y un texto escrito. ¿Cuál es la causa más probable?',
      options: [
        'Al <input> le falta el atributo name (o se encuentra deshabilitado con disabled).',
        'FormData solo lee elementos <select> y <textarea>.',
        'El <input> necesita tener la clase CSS "form-data".',
        'FormData solo funciona si el formulario tiene method="GET".'
      ],
      correctIndex: 0,
      explanation: 'Tanto el envío nativo HTML como la API FormData únicamente incluyen los controles que disponen de atributo name y no están deshabilitados (disabled).'
    },
    {
      id: 'quiz-ra5-9',
      topicTag: 'Apartado 5.5: Eventos input vs change',
      difficulty: 'Básico',
      difficultyClass: 'diff-facil',
      question: 'Queremos mostrar un contador de caracteres que se actualice letra a letra mientras el usuario escribe en un <textarea>. ¿Qué evento debemos escuchar?',
      options: [
        'change',
        'submit',
        'input',
        'blur'
      ],
      correctIndex: 2,
      explanation: 'El evento input se dispara inmediatamente tras cada modificación del valor (tecleo, borrado o pegado). El evento change en campos de texto espera a que el control pierda el foco.'
    },
    {
      id: 'quiz-ra5-10',
      topicTag: 'Apartado 5.6: Constraint Validation API',
      difficulty: 'Examen FP',
      difficultyClass: 'diff-examen',
      question: 'Hemos validado una regla personalizada usando campo.setCustomValidity("Código duplicado"). Cuando el usuario corrige el código, ¿qué debemos hacer para que el campo vuelva a ser válido?',
      options: [
        'Llamar a campo.clearValidity().',
        'Llamar a campo.setCustomValidity("") pasándole una cadena vacía.',
        'Asignar campo.validity.valid = true manualmente.',
        'No hace falta hacer nada; se borra automáticamente al escribir.'
      ],
      correctIndex: 1,
      explanation: 'Un campo con un mensaje personalizado no vacío mantiene validity.customError = true indefinidamente. La única forma estándar de restablecer su validez es invocar setCustomValidity("").'
    },
    {
      id: 'quiz-ra5-11',
      topicTag: 'Apartado 5.7: Expresiones Regulares',
      difficulty: 'Examen FP',
      difficultyClass: 'diff-examen',
      question: '¿Qué devuelve la expresión /^\\d{5}$/.test("CP: 30201") en JavaScript y por qué?',
      options: [
        'true, porque la cadena contiene 5 dígitos seguidos.',
        'false, porque las anclas ^ y $ exigen que la cadena completa desde el principio hasta el final sean exactamente 5 dígitos sin texto adicional.',
        'true, porque \\d ignora letras y dos puntos.',
        'Lanza un SyntaxError por usar el carácter $.'
      ],
      correctIndex: 1,
      explanation: 'El ancla ^ marca el inicio de la cadena y $ el final. Como "CP: 30201" contiene prefijo antes de los 5 dígitos, /^\\d{5}$/ devuelve false, que es precisamente el comportamiento deseado al validar formularios.'
    },
    {
      id: 'quiz-ra5-12',
      topicTag: 'Apartado 5.8: Cookies en Cliente',
      difficulty: 'Intermedio',
      difficultyClass: 'diff-medio',
      question: '¿Cómo se elimina correctamente una cookie existente llamada "tema" desde JavaScript?',
      options: [
        'delete document.cookie.tema;',
        'document.cookie.remove("tema");',
        'Sobrescribiéndola con max-age=0 (o una fecha expires pasada) y el mismo path: document.cookie = "tema=; max-age=0; path=/";',
        'Asignando document.cookie = "";'
      ],
      correctIndex: 2,
      explanation: 'No existe un método remove() en document.cookie. Para borrar una cookie se vuelve a asignar con el mismo nombre y path estableciendo max-age=0 o una fecha expires en el pasado.'
    }
  ],

  // =========================================================================
  // RETOS DE PROGRAMACIÓN GUIADA (6 RETOS CON LIENZO VISUAL Y EVALUACIÓN DOM)
  // =========================================================================
  challenges: [
    {
      id: 'ra5-ch1-eventos-basicos',
      title: 'Reto 1: Manejadores W3C y Evento de Un Solo Disparo ({ once: true })',
      topicTag: 'Criterios a, b, d · addEventListener y Opciones',
      difficulty: 'Básico',
      instructions: `
        <p>Configura el comportamiento interactivo de un panel de votación utilizando exclusivamente <code>addEventListener</code>:</p>
        <ul>
          <li>Selecciona el botón <code>#btn-sumar-voto</code> y el contador <code>#contador-votos-reto</code>. Cada clic en el botón debe incrementar el número mostrado en <code>1</code> (empezando desde <code>0</code>).</li>
          <li>Selecciona el botón <code>#btn-cerrar-acta</code>, el badge <code>#estado-acta-reto</code> y el contador <code>#disparos-acta-reto</code>.</li>
          <li>Registra un listener de <code>click</code> en <code>#btn-cerrar-acta</code> usando la opción <code>{ once: true }</code> para que solo pueda ejecutarse <strong>una única vez</strong>:
            <ul>
              <li>Cambia el texto de <code>#estado-acta-reto</code> a <code>"CERRADA"</code> y añade la clase <code>badge-success</code>.</li>
              <li>Incrementa el valor numérico de <code>#disparos-acta-reto</code> en <code>1</code> (si se pulsa una segunda vez, debe permanecer en <code>1</code>).</li>
            </ul>
          </li>
        </ul>
      `,
      hint: 'Para el segundo botón usa <code>btnCerrar.addEventListener("click", () =&gt; { estadoActa.textContent = "CERRADA"; estadoActa.classList.add("badge-success"); disparos.textContent = Number(disparos.textContent) + 1; }, { once: true });</code>.',
      domFixture: `
        <div class="dom-card-preview" id="panel-reto-ra5-1">
          <div class="dom-title-box">
            <h4 class="dom-title-text">Urna Digital de Delegado DAW</h4>
            <span class="dom-badge badge-brand" id="estado-acta-reto">ABIERTA</span>
          </div>
          <div style="font-size: 0.86rem; color: var(--text-secondary); margin-bottom: 8px;">
            Votos contabilizados: <strong id="contador-votos-reto">0</strong> | Cierres ejecutados: <strong id="disparos-acta-reto">0</strong>
          </div>
          <div class="dom-controls-row">
            <button type="button" class="dom-btn-preview dom-btn-primary" id="btn-sumar-voto">+ Registrar Voto</button>
            <button type="button" class="dom-btn-preview" id="btn-cerrar-acta">Cerrar Acta (1 vez)</button>
          </div>
        </div>
      `,
      starterCode: `// Reto 1: addEventListener y opción { once: true }
const btnSumar = document.getElementById("btn-sumar-voto");
const contadorVotos = document.getElementById("contador-votos-reto");
const btnCerrar = document.getElementById("btn-cerrar-acta");
const estadoActa = document.getElementById("estado-acta-reto");
const disparosActa = document.getElementById("disparos-acta-reto");

// Escribe tu solución aquí:

`,
      type: 'dom',
      tests: [
        {
          name: 'Pulsar 3 veces #btn-sumar-voto actualiza #contador-votos-reto a "3"',
          testFn: `(canvas) => {
            const btn = canvas.querySelector("#btn-sumar-voto");
            const contador = canvas.querySelector("#contador-votos-reto");
            if (!btn || !contador) return false;
            btn.click();
            btn.click();
            btn.click();
            return contador.textContent.trim() === "3";
          }`,
          error: 'Tras 3 clics en #btn-sumar-voto, el texto de #contador-votos-reto debe ser "3".'
        },
        {
          name: 'El primer clic en #btn-cerrar-acta marca #estado-acta-reto como "CERRADA" con clase badge-success',
          testFn: `(canvas) => {
            const btn = canvas.querySelector("#btn-cerrar-acta");
            const estado = canvas.querySelector("#estado-acta-reto");
            const disparos = canvas.querySelector("#disparos-acta-reto");
            if (!btn || !estado || !disparos) return false;
            btn.click();
            return estado.textContent.trim() === "CERRADA" && estado.classList.contains("badge-success") && disparos.textContent.trim() === "1";
          }`,
          error: 'Al pulsar #btn-cerrar-acta debe cambiar el texto a "CERRADA", añadir "badge-success" e incrementar #disparos-acta-reto a "1".'
        },
        {
          name: 'Un segundo clic en #btn-cerrar-acta NO vuelve a ejecutarse gracias a { once: true }',
          testFn: `(canvas) => {
            const btn = canvas.querySelector("#btn-cerrar-acta");
            const disparos = canvas.querySelector("#disparos-acta-reto");
            if (!btn || !disparos) return false;
            btn.click();
            return disparos.textContent.trim() === "1";
          }`,
          error: 'El listener de #btn-cerrar-acta se ejecutó más de una vez. Usa la opción { once: true }.'
        }
      ]
    },

    {
      id: 'ra5-ch2-propagacion-prevent',
      title: 'Reto 2: Control de Burbujeo (stopPropagation) y Enlaces (preventDefault)',
      topicTag: 'Criterios b, c, d · Objeto Event y Propagación',
      difficulty: 'Intermedio',
      instructions: `
        <p>Demuestra el control preciso sobre la propagación y las acciones por defecto del navegador:</p>
        <ul>
          <li>Registra un listener de <code>click</code> en el contenedor padre <code>#caja-padre-reto</code> que incremente en <code>1</code> el contador <code>#clicks-padre-reto</code>.</li>
          <li>Registra un listener de <code>click</code> en el botón interno <code>#btn-hijo-aislado</code> que llame a <code>event.stopPropagation()</code> y cambie el texto de <code>#estado-propagacion-reto</code> a <code>"HIJO AISLADO"</code> (evitando que el contador del padre aumente).</li>
          <li>Registra un listener de <code>click</code> en el enlace <code>#enlace-externo-reto</code> que llame a <code>event.preventDefault()</code> y <code>event.stopPropagation()</code>, y actualice <code>#estado-propagacion-reto</code> a <code>"ENLACE BLOQUEADO"</code>.</li>
        </ul>
      `,
      hint: 'Recuerda recibir el parámetro <code>event</code> en el callback: <code>btnHijo.addEventListener("click", (event) =&gt; { event.stopPropagation(); ... });</code>.',
      domFixture: `
        <div class="dom-card-preview" id="caja-padre-reto">
          <div class="dom-title-box">
            <h4 class="dom-title-text">Zona Padre (#caja-padre-reto)</h4>
            <span class="dom-badge badge-brand">Clics padre: <span id="clicks-padre-reto">0</span></span>
          </div>
          <div class="dom-controls-row">
            <button type="button" class="dom-btn-preview dom-btn-primary" id="btn-hijo-aislado">Botón Hijo Aislado</button>
            <a href="https://example.com" id="enlace-externo-reto" class="dom-btn-preview" style="text-decoration: none;">Enlace Bloqueado</a>
          </div>
          <div class="dom-alert-box" id="estado-propagacion-reto">Esperando evento...</div>
        </div>
      `,
      starterCode: `// Reto 2: stopPropagation() y preventDefault()
const cajaPadre = document.getElementById("caja-padre-reto");
const clicksPadre = document.getElementById("clicks-padre-reto");
const btnHijo = document.getElementById("btn-hijo-aislado");
const enlace = document.getElementById("enlace-externo-reto");
const estado = document.getElementById("estado-propagacion-reto");

// Escribe tu solución aquí:

`,
      type: 'dom',
      tests: [
        {
          name: 'Hacer clic directamente en #caja-padre-reto incrementa #clicks-padre-reto a "1"',
          testFn: `(canvas) => {
            const padre = canvas.querySelector("#caja-padre-reto");
            const contador = canvas.querySelector("#clicks-padre-reto");
            if (!padre || !contador) return false;
            padre.click();
            return contador.textContent.trim() === "1";
          }`,
          error: 'Un clic directo en #caja-padre-reto debe incrementar #clicks-padre-reto.'
        },
        {
          name: 'Hacer clic en #btn-hijo-aislado actualiza el estado a "HIJO AISLADO" sin incrementar al padre',
          testFn: `(canvas) => {
            const btn = canvas.querySelector("#btn-hijo-aislado");
            const contador = canvas.querySelector("#clicks-padre-reto");
            const estado = canvas.querySelector("#estado-propagacion-reto");
            if (!btn || !contador || !estado) return false;
            btn.click();
            return estado.textContent.trim() === "HIJO AISLADO" && contador.textContent.trim() === "1";
          }`,
          error: 'El clic en #btn-hijo-aislado no debe propagarse a #caja-padre-reto (usa event.stopPropagation()).'
        },
        {
          name: 'El enlace #enlace-externo-reto cancela su navegación por defecto (preventDefault) y no propaga al padre',
          testFn: `(canvas) => {
            const enlace = canvas.querySelector("#enlace-externo-reto");
            const contador = canvas.querySelector("#clicks-padre-reto");
            const estado = canvas.querySelector("#estado-propagacion-reto");
            if (!enlace || !contador || !estado) return false;
            const ev = new MouseEvent("click", { bubbles: true, cancelable: true });
            enlace.dispatchEvent(ev);
            return ev.defaultPrevented === true && estado.textContent.trim() === "ENLACE BLOQUEADO" && contador.textContent.trim() === "1";
          }`,
          error: 'Debes llamar a event.preventDefault() y event.stopPropagation() en el enlace y actualizar #estado-propagacion-reto a "ENLACE BLOQUEADO".'
        }
      ]
    },

    {
      id: 'ra5-ch3-teclado-foco',
      title: 'Reto 3: Captura de Teclado (keydown) y Estados de Foco (focus / blur)',
      topicTag: 'Criterios c, d · Eventos de Teclado y Foco',
      difficulty: 'Intermedio',
      instructions: `
        <p>Implementa la respuesta visual y de teclado para un campo de comandos rápidos:</p>
        <ul>
          <li>Cuando <code>#input-comando-reto</code> reciba el foco (<code>focus</code>), añade la clase <code>active-theme</code> a <code>#panel-comando-reto</code> y cambia el texto de <code>#badge-foco-reto</code> a <code>"ACTIVO"</code>.</li>
          <li>Cuando <code>#input-comando-reto</code> pierda el foco (<code>blur</code>), retira <code>active-theme</code> y cambia <code>#badge-foco-reto</code> a <code>"INACTIVO"</code>.</li>
          <li>Escucha el evento <code>keydown</code> en <code>#input-comando-reto</code>:
            <ul>
              <li>Muestra <code>event.key</code> en <code>#ultima-tecla-reto</code>.</li>
              <li>Si <code>event.key === "Enter"</code>, llama a <code>event.preventDefault()</code> y cambia el texto de <code>#salida-comando-reto</code> a <code>"EJECUTADO: " + input.value</code>.</li>
              <li>Si <code>event.key === "Escape"</code>, vacía <code>input.value = ""</code> y cambia <code>#salida-comando-reto</code> a <code>"CANCELADO"</code>.</li>
            </ul>
          </li>
        </ul>
      `,
      hint: 'Registra tres listeners en <code>input</code>: <code>focus</code>, <code>blur</code> y <code>keydown</code>. Dentro de <code>keydown</code> comprueba <code>event.key === "Enter"</code> y <code>event.key === "Escape"</code>.',
      domFixture: `
        <div class="dom-card-preview" id="panel-comando-reto">
          <div class="dom-title-box">
            <h4 class="dom-title-text">Consola de Comandos Rápidos</h4>
            <div style="display: flex; gap: 6px;">
              <span class="dom-badge" id="ultima-tecla-reto">-</span>
              <span class="dom-badge" id="badge-foco-reto">INACTIVO</span>
            </div>
          </div>
          <input type="text" id="input-comando-reto" class="dom-input-preview" placeholder="Escribe un comando y pulsa Enter o Escape..." style="width: 100%; box-sizing: border-box;">
          <div class="dom-alert-box" id="salida-comando-reto">Esperando comando...</div>
        </div>
      `,
      starterCode: `// Reto 3: Eventos focus, blur y keydown
const panel = document.getElementById("panel-comando-reto");
const input = document.getElementById("input-comando-reto");
const badgeFoco = document.getElementById("badge-foco-reto");
const ultimaTecla = document.getElementById("ultima-tecla-reto");
const salida = document.getElementById("salida-comando-reto");

// Escribe tu solución aquí:

`,
      type: 'dom',
      tests: [
        {
          name: 'Los eventos focus y blur alternan la clase active-theme y el texto de #badge-foco-reto',
          testFn: `(canvas) => {
            const panel = canvas.querySelector("#panel-comando-reto");
            const input = canvas.querySelector("#input-comando-reto");
            const badge = canvas.querySelector("#badge-foco-reto");
            if (!panel || !input || !badge) return false;
            input.dispatchEvent(new Event("focus"));
            const okFocus = panel.classList.contains("active-theme") && badge.textContent.trim() === "ACTIVO";
            input.dispatchEvent(new Event("blur"));
            const okBlur = !panel.classList.contains("active-theme") && badge.textContent.trim() === "INACTIVO";
            return okFocus && okBlur;
          }`,
          error: 'En focus debe añadir "active-theme" y mostrar "ACTIVO"; en blur debe retirarla y mostrar "INACTIVO".'
        },
        {
          name: 'Pulsar Enter con valor "deploy" cancela el evento, muestra "Enter" en #ultima-tecla-reto y "EJECUTADO: deploy"',
          testFn: `(canvas) => {
            const input = canvas.querySelector("#input-comando-reto");
            const tecla = canvas.querySelector("#ultima-tecla-reto");
            const salida = canvas.querySelector("#salida-comando-reto");
            if (!input || !tecla || !salida) return false;
            input.value = "deploy";
            const ev = new KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true });
            input.dispatchEvent(ev);
            return ev.defaultPrevented && tecla.textContent.trim() === "Enter" && salida.textContent.trim() === "EJECUTADO: deploy";
          }`,
          error: 'Con key === "Enter" debes llamar a preventDefault(), mostrar "Enter" en #ultima-tecla-reto y "EJECUTADO: deploy" en #salida-comando-reto.'
        },
        {
          name: 'Pulsar Escape limpia el input y muestra "CANCELADO" en #salida-comando-reto',
          testFn: `(canvas) => {
            const input = canvas.querySelector("#input-comando-reto");
            const salida = canvas.querySelector("#salida-comando-reto");
            if (!input || !salida) return false;
            input.value = "borrador";
            input.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
            return input.value === "" && salida.textContent.trim() === "CANCELADO";
          }`,
          error: 'Con key === "Escape" debes vaciar input.value y escribir "CANCELADO" en #salida-comando-reto.'
        }
      ]
    },

    {
      id: 'ra5-ch4-acceso-formulario',
      title: 'Reto 4: Lectura de Formulario con Evento submit y form.elements',
      topicTag: 'Criterios d, e · Gestión de Formularios desde JS',
      difficulty: 'Intermedio',
      instructions: `
        <p>Procesa el envío del formulario de inscripción <code>#form-inscripcion-reto</code> sin recargar la página:</p>
        <ul>
          <li>Escucha el evento <code>submit</code> en <code>#form-inscripcion-reto</code> y ejecuta <code>event.preventDefault()</code>.</li>
          <li>Extrae el nombre del alumno (<code>form.elements.nombre.value.trim()</code>), el curso elegido (<code>form.elements.curso.value</code>) y si solicita modalidad online (<code>form.elements.online.checked</code>).</li>
          <li>Escribe el resumen en <code>#resumen-inscripcion-reto</code> con el formato exacto:
            <br><code>"&lt;nombre&gt; | &lt;curso&gt; | &lt;Online o Presencial&gt;"</code>
            <br><em>(Ejemplo: <code>"Marta Gil | 2º DAW | Online"</code>)</em>.
          </li>
          <li>Añade la clase <code>alert-success</code> a <code>#resumen-inscripcion-reto</code>.</li>
        </ul>
      `,
      hint: 'Usa <code>const modalidad = form.elements.online.checked ? "Online" : "Presencial";</code> y recuerda usar <code>event.preventDefault()</code> dentro del evento <code>submit</code>.',
      domFixture: `
        <div class="dom-card-preview" id="panel-reto-form-4">
          <div class="dom-title-box">
            <h4 class="dom-title-text">Inscripción a Jornadas Técnicas</h4>
          </div>
          <form id="form-inscripcion-reto">
            <div class="dom-controls-row" style="margin-top: 4px;">
              <input type="text" name="nombre" class="dom-input-preview" value="Marta Gil" style="flex: 1;">
              <select name="curso" class="dom-input-preview">
                <option value="1º DAW">1º DAW</option>
                <option value="2º DAW" selected>2º DAW</option>
              </select>
              <label style="font-size: 0.84rem;"><input type="checkbox" name="online" checked> Online</label>
              <button type="submit" class="dom-btn-preview dom-btn-primary">Inscribir</button>
            </div>
          </form>
          <div class="dom-alert-box" id="resumen-inscripcion-reto">Sin inscripciones procesadas.</div>
        </div>
      `,
      starterCode: `// Reto 4: Captura de submit y lectura de controles del formulario
const form = document.getElementById("form-inscripcion-reto");
const resumen = document.getElementById("resumen-inscripcion-reto");

// Escribe tu solución aquí:

`,
      type: 'dom',
      tests: [
        {
          name: 'Al enviar con checkbox marcado, cancela el envío nativo y genera "Marta Gil | 2º DAW | Online"',
          testFn: `(canvas) => {
            const form = canvas.querySelector("#form-inscripcion-reto");
            const resumen = canvas.querySelector("#resumen-inscripcion-reto");
            if (!form || !resumen) return false;
            const ev = new Event("submit", { bubbles: true, cancelable: true });
            form.dispatchEvent(ev);
            return ev.defaultPrevented &&
                   resumen.textContent.trim() === "Marta Gil | 2º DAW | Online" &&
                   resumen.classList.contains("alert-success");
          }`,
          error: 'Debes llamar a preventDefault(), añadir "alert-success" y escribir exactamente "Marta Gil | 2º DAW | Online".'
        },
        {
          name: 'Si se cambia el nombre, curso y se desmarca el checkbox, muestra "Luis Pérez | 1º DAW | Presencial"',
          testFn: `(canvas) => {
            const form = canvas.querySelector("#form-inscripcion-reto");
            const resumen = canvas.querySelector("#resumen-inscripcion-reto");
            if (!form || !resumen) return false;
            form.elements.nombre.value = "  Luis Pérez  ";
            form.elements.curso.value = "1º DAW";
            form.elements.online.checked = false;
            const ev = new Event("submit", { bubbles: true, cancelable: true });
            form.dispatchEvent(ev);
            return resumen.textContent.trim() === "Luis Pérez | 1º DAW | Presencial";
          }`,
          error: 'Al cambiar los valores y desmarcar el checkbox (online.checked = false), debe mostrar "Luis Pérez | 1º DAW | Presencial".'
        }
      ]
    },

    {
      id: 'ra5-ch5-validacion-constraint',
      title: 'Reto 5: Validación con Constraint Validation API y setCustomValidity',
      topicTag: 'Criterios e, f · Validación Síncrona y Reglas Personalizadas',
      difficulty: 'Examen FP',
      instructions: `
        <p>Valida el formulario de cambio de contraseña <code>#form-clave-reto</code> (que tiene <code>novalidate</code>) utilizando la <strong>Constraint Validation API</strong>:</p>
        <ul>
          <li>Intercepta el evento <code>submit</code> del formulario y llama a <code>event.preventDefault()</code>.</li>
          <li>Comprueba si <code>#clave-nueva</code> y <code>#clave-confirmar</code> tienen el mismo valor:
            <ul>
              <li>Si son diferentes, llama a <code>claveConfirmar.setCustomValidity("Las contraseñas no coinciden")</code>.</li>
              <li>Si coinciden, limpia el error llamando a <code>claveConfirmar.setCustomValidity("")</code>.</li>
            </ul>
          </li>
          <li>Comprueba la validez global con <code>form.checkValidity()</code>:
            <ul>
              <li>Si es <code>true</code>: escribe <code>"VALIDO"</code> en <code>#resultado-clave-reto</code> y añade la clase <code>alert-success</code>.</li>
              <li>Si es <code>false</code>: retira la clase <code>alert-success</code> y escribe <code>"INVALIDO"</code> en <code>#resultado-clave-reto</code>.</li>
            </ul>
          </li>
        </ul>
      `,
      hint: 'Recuerda siempre ejecutar <code>claveConfirmar.setCustomValidity("")</code> en la rama <code>else</code> antes de evaluar <code>form.checkValidity()</code>.',
      domFixture: `
        <div class="dom-card-preview" id="panel-reto-claves">
          <div class="dom-title-box">
            <h4 class="dom-title-text">Cambio de Contraseña</h4>
          </div>
          <form id="form-clave-reto" novalidate>
            <div class="dom-controls-row" style="margin-top: 4px;">
              <input type="password" id="clave-nueva" class="dom-input-preview" required minlength="6" placeholder="Nueva clave (mín. 6)">
              <input type="password" id="clave-confirmar" class="dom-input-preview" required placeholder="Confirmar clave">
              <button type="submit" class="dom-btn-preview dom-btn-primary">Actualizar</button>
            </div>
          </form>
          <div class="dom-alert-box" id="resultado-clave-reto">Pendiente de validar.</div>
        </div>
      `,
      starterCode: `// Reto 5: Constraint Validation API (setCustomValidity + checkValidity)
const form = document.getElementById("form-clave-reto");
const claveNueva = document.getElementById("clave-nueva");
const claveConfirmar = document.getElementById("clave-confirmar");
const resultado = document.getElementById("resultado-clave-reto");

// Escribe tu solución aquí:

`,
      type: 'dom',
      tests: [
        {
          name: 'Rechaza contraseñas distintas activando validity.customError y mostrando "INVALIDO"',
          testFn: `(canvas) => {
            const form = canvas.querySelector("#form-clave-reto");
            const c1 = canvas.querySelector("#clave-nueva");
            const c2 = canvas.querySelector("#clave-confirmar");
            const res = canvas.querySelector("#resultado-clave-reto");
            if (!form || !c1 || !c2 || !res) return false;
            c1.value = "secreto123";
            c2.value = "otraClave";
            const ev = new Event("submit", { bubbles: true, cancelable: true });
            form.dispatchEvent(ev);
            return ev.defaultPrevented && c2.validity.customError === true && res.textContent.trim() === "INVALIDO" && !res.classList.contains("alert-success");
          }`,
          error: 'Con claves distintas debes llamar a setCustomValidity(...), marcar validity.customError en true y mostrar "INVALIDO".'
        },
        {
          name: 'Al corregir las contraseñas para que coincidan (>= 6 chars), limpia setCustomValidity("") y muestra "VALIDO"',
          testFn: `(canvas) => {
            const form = canvas.querySelector("#form-clave-reto");
            const c1 = canvas.querySelector("#clave-nueva");
            const c2 = canvas.querySelector("#clave-confirmar");
            const res = canvas.querySelector("#resultado-clave-reto");
            if (!form || !c1 || !c2 || !res) return false;
            c1.value = "secreto123";
            c2.value = "secreto123";
            form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
            return c2.validity.customError === false && form.checkValidity() === true && res.textContent.trim() === "VALIDO" && res.classList.contains("alert-success");
          }`,
          error: 'Al coincidir ambas contraseñas debes limpiar el error con setCustomValidity(""), pasar checkValidity() y mostrar "VALIDO" con clase alert-success.'
        },
        {
          name: 'Rechaza contraseñas que coinciden pero están vacías (required)',
          testFn: `(canvas) => {
            const form = canvas.querySelector("#form-clave-reto");
            const c1 = canvas.querySelector("#clave-nueva");
            const c2 = canvas.querySelector("#clave-confirmar");
            const res = canvas.querySelector("#resultado-clave-reto");
            if (!form || !c1 || !c2 || !res) return false;
            c1.value = "";
            c2.value = "";
            form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
            return res.textContent.trim() === "INVALIDO" && !res.classList.contains("alert-success");
          }`,
          error: 'Si los campos están vacíos, form.checkValidity() debe detectar valueMissing y mostrar "INVALIDO".'
        }
      ]
    },

    {
      id: 'ra5-ch6-expresiones-regulares',
      title: 'Reto 6: Validador de DNI y Código Postal con Expresiones Regulares',
      topicTag: 'Criterios f, g, h · Expresiones Regulares (RegExp)',
      difficulty: 'Examen FP',
      instructions: `
        <p>Implementa la validación de un formulario fiscal utilizando <strong>Expresiones Regulares ancladas (<code>^...$</code>)</strong>:</p>
        <ul>
          <li>Intercepta el evento <code>submit</code> de <code>#form-fiscal-reto</code> llamando a <code>event.preventDefault()</code>.</li>
          <li>Valida <code>#input-dni-reto</code> comprobando que tiene exactamente <strong>8 dígitos numéricos seguidos de 1 letra mayúscula</strong> (<code>/^\\d{8}[A-Z]$/</code>).</li>
          <li>Valida <code>#input-cp-reto</code> comprobando que tiene exactamente <strong>5 dígitos numéricos</strong> (<code>/^\\d{5}$/</code>).</li>
          <li>Actualiza los badges individuales <code>#badge-dni-reto</code> y <code>#badge-cp-reto</code> con el texto <code>"OK"</code> (y clase <code>badge-success</code>) o <code>"ERROR"</code> (y clase <code>badge-danger</code>).</li>
          <li>Si ambos campos son válidos, muestra <code>"DATOS CORRECTOS"</code> en <code>#estado-fiscal-reto</code> y añade <code>alert-success</code>; si falla alguno, muestra <code>"REVISA LOS FORMATOS"</code> y retira <code>alert-success</code>.</li>
        </ul>
      `,
      hint: 'Define <code>const regexDni = /^\\d{8}[A-Z]$/;</code> y <code>const regexCp = /^\\d{5}$/;</code>. Usa <code>.test(valor.trim())</code> para cada uno.',
      domFixture: `
        <div class="dom-card-preview" id="panel-reto-fiscal">
          <div class="dom-title-box">
            <h4 class="dom-title-text">Validación Fiscal (RegExp)</h4>
          </div>
          <form id="form-fiscal-reto" novalidate>
            <div class="dom-controls-row" style="margin-top: 4px;">
              <input type="text" id="input-dni-reto" class="dom-input-preview" placeholder="DNI (ej: 12345678Z)" style="width: 150px;">
              <span class="dom-badge" id="badge-dni-reto">-</span>
              <input type="text" id="input-cp-reto" class="dom-input-preview" placeholder="CP (ej: 30201)" style="width: 120px;">
              <span class="dom-badge" id="badge-cp-reto">-</span>
              <button type="submit" class="dom-btn-preview dom-btn-primary">Verificar</button>
            </div>
          </form>
          <div class="dom-alert-box" id="estado-fiscal-reto">Introduce DNI y Código Postal.</div>
        </div>
      `,
      starterCode: `// Reto 6: Validación con Expresiones Regulares (DNI y Código Postal)
const form = document.getElementById("form-fiscal-reto");
const inputDni = document.getElementById("input-dni-reto");
const inputCp = document.getElementById("input-cp-reto");
const badgeDni = document.getElementById("badge-dni-reto");
const badgeCp = document.getElementById("badge-cp-reto");
const estado = document.getElementById("estado-fiscal-reto");

// Escribe tu solución aquí:

`,
      type: 'dom',
      tests: [
        {
          name: 'Acepta DNI "12345678Z" y CP "30201" marcando ambos como "OK" y mostrando "DATOS CORRECTOS"',
          testFn: `(canvas) => {
            const form = canvas.querySelector("#form-fiscal-reto");
            const dni = canvas.querySelector("#input-dni-reto");
            const cp = canvas.querySelector("#input-cp-reto");
            const bDni = canvas.querySelector("#badge-dni-reto");
            const bCp = canvas.querySelector("#badge-cp-reto");
            const est = canvas.querySelector("#estado-fiscal-reto");
            if (!form || !dni || !cp || !bDni || !bCp || !est) return false;
            dni.value = "12345678Z";
            cp.value = "30201";
            const ev = new Event("submit", { bubbles: true, cancelable: true });
            form.dispatchEvent(ev);
            return ev.defaultPrevented &&
                   bDni.textContent.trim() === "OK" && bDni.classList.contains("badge-success") &&
                   bCp.textContent.trim() === "OK" && bCp.classList.contains("badge-success") &&
                   est.textContent.trim() === "DATOS CORRECTOS" && est.classList.contains("alert-success");
          }`,
          error: 'Para DNI "12345678Z" y CP "30201", los badges deben ser "OK" (badge-success) y el estado "DATOS CORRECTOS" (alert-success).'
        },
        {
          name: 'Rechaza formatos parciales o mal anclados como "DNI 12345678Z" y "3020" marcándolos como "ERROR"',
          testFn: `(canvas) => {
            const form = canvas.querySelector("#form-fiscal-reto");
            const dni = canvas.querySelector("#input-dni-reto");
            const cp = canvas.querySelector("#input-cp-reto");
            const bDni = canvas.querySelector("#badge-dni-reto");
            const bCp = canvas.querySelector("#badge-cp-reto");
            const est = canvas.querySelector("#estado-fiscal-reto");
            if (!form || !dni || !cp || !bDni || !bCp || !est) return false;
            dni.value = "DNI 12345678Z";
            cp.value = "3020";
            form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
            return bDni.textContent.trim() === "ERROR" && bDni.classList.contains("badge-danger") &&
                   bCp.textContent.trim() === "ERROR" && bCp.classList.contains("badge-danger") &&
                   est.textContent.trim() === "REVISA LOS FORMATOS" && !est.classList.contains("alert-success");
          }`,
          error: 'Debes usar anclas ^ y $ para rechazar prefijos extra y longitudes incorrectas, marcando "ERROR" (badge-danger) y "REVISA LOS FORMATOS".'
        }
      ]
    }
  ]
};
