/**
 * CONTENIDO DIDÁCTICO INTEGRAL: INTRODUCCIÓN A REACT CON VITE Y BACKEND NODE.JS
 * Módulo Profesional: Desarrollo Web en Entorno Cliente (0612) - FP DAW
 *
 * Recorrido progresivo en 9 apartados (Fundamentos previos + 8 pasos de la App de Notas):
 *  0. Primeros pasos: ¿Qué son React, Node.js, npm, Vite y un componente? (Instalación)
 *  1. Arranque con Vite, JSX y primer componente de la App de Notas
 *  2. Componentes reutilizables, Props, listas con map() y key
 *  3. Estado local con useState, eventos e inmutabilidad
 *  4. Formularios controlados, estado derivado (filtros) y useRef
 *  5. useEffect (ciclo de vida y localStorage), useMemo y reglas de los Hooks
 *  6. Consumo de una API pública JSON (JSONPlaceholder) con useEffect y fetch
 *  7. Creación de un Backend en Node.js que consume la API pública externa
 *  8. Refactorización de React (Vite) para consultar a nuestro Backend Node.js
 */

export const REACT_CONTENT = {
  id: 'react',
  title: 'Introducción a React con Vite y Backend Node.js',
  duration: '12 Horas lectivas',
  officialCode: 'REACT · Vite + Hooks + Node',

  // =========================================================================
  // 9 APARTADOS PROGRESIVOS (FUNDAMENTOS PREVIOS + 8 PASOS DE LA APP DE NOTAS)
  // =========================================================================
  topics: [
    {
      id: 'react-0-fundamentos-instalacion',
      title: '0. Primeros Pasos: ¿Qué son React, npm, Vite y un Componente?',
      criteriaRef: 'Fundamentos Previos · Instalación',
      description: 'Antes de escribir código, resolvemos todas las dudas iniciales desde cero: qué es React, qué son Node.js y npm, para qué sirve Vite, cómo instalar todo en tu equipo y qué es exactamente un componente de React.',
      theoryHtml: `
        <p>Antes de construir nuestra Aplicación de Notas, es fundamental entender con claridad qué piezas intervienen en el desarrollo frontend moderno y cómo encajan entre sí. No daremos nada por supuesto.</p>

        <h4>A. ¿Qué es React?</h4>
        <p><strong>React</strong> es una <strong>librería de JavaScript</strong> (creada y mantenida por Meta) especializada en construir <strong>interfaces de usuario interactivas</strong>. Hasta ahora, en RA6 construías interfaces de forma <em>imperativa</em> (diciendo al navegador paso a paso: crea un <code>div</code>, añádele esta clase, busca aquel botón, borra este nodo). Con React trabajas de forma <strong>declarativa</strong>:</p>
        <ul>
          <li>Tú solo describes <strong>cómo debe verse la pantalla según tus datos</strong> (por ejemplo: <em>"dibuja una tarjeta por cada nota que exista en mi array"</em>).</li>
          <li>Cuando los datos cambian (añades o borras una nota), <strong>React actualiza el DOM automáticamente</strong> comparando una copia ligera en memoria llamada <em>Virtual DOM</em> y tocando solo lo imprescindible.</li>
        </ul>

        <h4>B. ¿Qué es Node.js y qué es <code>npm</code>?</h4>
        <ul>
          <li><strong>Node.js</strong>: Es un entorno que permite ejecutar JavaScript <strong>fuera del navegador</strong> (directamente en tu ordenador o en un servidor). Aunque React se ejecutará finalmente en el navegador del usuario, necesitamos Node.js en nuestro equipo para ejecutar herramientas de desarrollo como Vite (y más adelante para crear nuestro propio servidor Backend).</li>
          <li><strong><code>npm</code> (Node Package Manager)</strong>: Es el <strong>gestor de paquetes oficial de Node.js</strong> (viene incluido automáticamente al instalar Node.js). Funciona como una "tienda de librerías" desde la terminal: te permite descargar React, Vite o Express con un comando, gestionar sus versiones en el archivo <code>package.json</code> y ejecutar tareas del proyecto (como <code>npm run dev</code>).</li>
        </ul>

        <h4>C. ¿Qué es Vite y por qué lo necesitamos?</h4>
        <p>El navegador solo entiende HTML, CSS y JavaScript estándar: <strong>no entiende archivos <code>.jsx</code> de React ni sabe empaquetar decenas de módulos para producción</strong>. Aquí entra <strong>Vite</strong>:</p>
        <ul>
          <li><strong>En desarrollo (<code>npm run dev</code>)</strong>: Levanta un servidor local instantáneo (normalmente en <code>http://localhost:5173</code>), traduce tu código JSX al vuelo para el navegador y actualiza la pantalla en milisegundos cada vez que guardas un archivo (<em>Hot Module Replacement</em> o HMR).</li>
          <li><strong>En producción (<code>npm run build</code>)</strong>: Compila, agrupa y minifica todo tu proyecto en una carpeta <code>dist/</code> con archivos HTML, CSS y JS puros listos para subir a cualquier servidor web.</li>
        </ul>

        <table style="width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 0.88rem;">
          <thead>
            <tr style="background: var(--bg-surface-2); text-align: left;">
              <th style="padding: 8px; border: var(--border-subtle);">Herramienta</th>
              <th style="padding: 8px; border: var(--border-subtle);">¿Qué es?</th>
              <th style="padding: 8px; border: var(--border-subtle);">¿Para qué la usamos?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle); font-weight: 700; color: var(--color-success);">Node.js</td>
              <td style="padding: 8px; border: var(--border-subtle);">Entorno de ejecución JS</td>
              <td style="padding: 8px; border: var(--border-subtle);">Ejecutar herramientas de desarrollo (Vite) y nuestro servidor Backend.</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle); font-weight: 700; color: var(--color-danger);">npm</td>
              <td style="padding: 8px; border: var(--border-subtle);">Gestor de paquetes</td>
              <td style="padding: 8px; border: var(--border-subtle);">Instalar librerías (<code>react</code>, <code>vite</code>, <code>express</code>) y lanzar scripts.</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle); font-weight: 700; color: var(--color-cyan);">Vite</td>
              <td style="padding: 8px; border: var(--border-subtle);">Empaquetador y servidor dev</td>
              <td style="padding: 8px; border: var(--border-subtle);">Traducir JSX, recargar el navegador al instante y compilar para producción.</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle); font-weight: 700; color: var(--color-brand);">React</td>
              <td style="padding: 8px; border: var(--border-subtle);">Librería de UI</td>
              <td style="padding: 8px; border: var(--border-subtle);">Construir la interfaz con componentes reutilizables y estado reactivo.</td>
            </tr>
          </tbody>
        </table>

        <h4>D. ¿Cómo instalo <code>npm</code> y React en mi ordenador?</h4>
        <ol>
          <li><strong>Instalar Node.js (incluye <code>npm</code>)</strong>: Descarga el instalador oficial de la versión <strong>LTS (Long Term Support)</strong> desde <code>https://nodejs.org</code> y sigue el asistente (Siguiente → Siguiente → Finalizar). No hace falta instalar <code>npm</code> aparte: ya viene dentro de Node.js.</li>
          <li><strong>Verificar la instalación</strong>: Abre una terminal (PowerShell, CMD o la terminal integrada de VS Code) y ejecuta <code>node -v</code> y <code>npm -v</code>. Si ambos muestran un número de versión (ej: <code>v20.x.x</code> y <code>10.x.x</code>), ¡ya está listo!</li>
          <li><strong>Instalar React en un proyecto</strong>: ¡Importante! <strong>React no es un programa que se instale en Windows/Mac con un archivo <code>.exe</code></strong>. React es una librería que se instala <em>dentro de cada carpeta de proyecto</em> mediante <code>npm</code> al crear la plantilla con Vite (<code>npm create vite@latest</code> + <code>npm install</code>), guardándose dentro de la carpeta <code>node_modules/</code> del proyecto.</li>
        </ol>

        <h4>E. ¿Qué es un Componente de React?</h4>
        <p>Un <strong>componente</strong> es la unidad básica de construcción de cualquier aplicación React. Piensa en ellos como <strong>piezas de LEGO</strong>: una página completa se construye encajando piezas pequeñas e independientes (una cabecera <code>&lt;Header /&gt;</code>, un formulario <code>&lt;FormularioNota /&gt;</code>, cada tarjeta <code>&lt;NotaItem /&gt;</code>).</p>
        <p>A nivel de código, <strong>un componente de React es simplemente una función de JavaScript</strong> que cumple dos reglas:</p>
        <ol>
          <li>Su nombre empieza siempre por <strong>Mayúscula</strong> (ej: <code>function Saludo()</code>).</li>
          <li>Devuelve un fragmento visual escrito en <strong>JSX</strong> (sintaxis muy parecida a HTML dentro de JavaScript).</li>
        </ol>
        <p>Una vez definida esa función, puedes usarla dentro de otro componente exactamente como si hubieras inventado tu propia etiqueta HTML: <code>&lt;Saludo /&gt;</code>.</p>
      `,
      callout: {
        type: 'fp-exam',
        title: 'Aclaración Clave para Principiantes',
        text: 'Recuerda siempre esta distinción: <strong>Node.js y npm se instalan una sola vez en tu ordenador</strong>. En cambio, <strong>React y Vite se instalan dentro de cada proyecto</strong> en su carpeta <code>node_modules/</code> (listados en <code>package.json</code>). Por eso, si descargas un proyecto React de GitHub, lo primero que haces es ejecutar <code>npm install</code> para recrear <code>node_modules/</code>.'
      },
      examples: [
        {
          id: 'ex-react-0-instalacion-y-componente',
          title: 'Guía Práctica · Comandos de Verificación y tu Primer Componente React',
          description: 'Comandos exactos para comprobar Node.js/npm en tu terminal y ejemplo mínimo que muestra qué es un componente funcional de React y cómo se reutiliza como una etiqueta propia.',
          runnable: false,
          badgeLabel: '💻 Instalación + Concepto Componente',
          initialCode: `// ============================================================
// 1. VERIFICAR INSTALACIÓN EN LA TERMINAL (PowerShell / VS Code)
// ============================================================
// Tras instalar Node.js LTS desde https://nodejs.org :
//
//   node -v    --> Comprueba la versión de Node.js (ej: v20.18.0)
//   npm -v     --> Comprueba la versión de npm (viene con Node.js)
//
// Crear un nuevo proyecto que instala React + Vite automáticamente:
//
//   npm create vite@latest app-notas -- --template react
//   cd app-notas
//   npm install     --> Descarga React y Vite en la carpeta node_modules/
//   npm run dev     --> Arranca el servidor local en http://localhost:5173

// ============================================================
// 2. ¿QUÉ ES UN COMPONENTE DE REACT? (Ejemplo mínimo en JSX)
// ============================================================

// Un componente es una función JS en Mayúscula que devuelve JSX:
function TarjetaBienvenida() {
  return (
    <div className="tarjeta">
      <h2>¡Hola desde mi primer componente!</h2>
      <p>Puedo reutilizar esta pieza tantas veces como quiera.</p>
    </div>
  );
}

// Otro componente (App) puede "encajar" TarjetaBienvenida como si fuera una etiqueta HTML:
export default function App() {
  return (
    <main>
      <h1>Mi Primera App en React</h1>
      <TarjetaBienvenida />
      <TarjetaBienvenida />
    </main>
  );
}`
        }
      ]
    },

    {
      id: 'react-1-vite-jsx-componentes',
      title: '1. Proyecto React con Vite, JSX y Primer Componente',
      criteriaRef: 'Paso 1 · App de Notas',
      description: 'Qué es React, por qué usamos Vite como empaquetador moderno, estructura de carpetas del proyecto, reglas de sintaxis JSX y creación de la base de nuestra aplicación de notas.',
      theoryHtml: `
        <p><strong>React</strong> es una librería de JavaScript creada por Meta para construir interfaces de usuario mediante <strong>componentes reutilizables</strong> y un enfoque <strong>declarativo</strong>: en lugar de manipular el DOM paso a paso (<code>createElement</code>, <code>appendChild</code>), describimos cómo debe verse la interfaz en función del estado actual (<code>UI = f(estado)</code>) y React actualiza únicamente los cambios necesarios.</p>

        <h4>A. ¿Por qué usar Vite como Empaquetador?</h4>
        <p>Los navegadores no entienden JSX de forma nativa. <strong>Vite</strong> es el empaquetador y servidor de desarrollo estándar actual para React porque aprovecha los <strong>ES Modules nativos</strong> del navegador en desarrollo (arranque en milisegundos y <em>Hot Module Replacement</em> instantáneo) y compila un paquete optimizado para producción.</p>

        <div style="background: var(--bg-surface-2); border: var(--border-subtle); border-radius: var(--radius-md); padding: 14px; margin: 12px 0; font-family: var(--font-code); font-size: 0.85rem; line-height: 1.6;">
          <span style="color: var(--color-cyan); font-weight: 700;"># 1. Crear el proyecto React con la plantilla oficial de Vite</span><br>
          npm create vite@latest app-notas -- --template react<br><br>
          <span style="color: var(--color-cyan); font-weight: 700;"># 2. Entrar en la carpeta, instalar dependencias y arrancar el servidor</span><br>
          cd app-notas<br>
          npm install<br>
          npm run dev &nbsp;&nbsp;<span style="color: var(--text-muted);"># Abre http://localhost:5173</span>
        </div>

        <h4>B. Estructura de Carpetas Generada por Vite</h4>
        <div style="background: var(--bg-surface-2); border: var(--border-subtle); border-radius: var(--radius-md); padding: 14px; margin: 12px 0; font-family: var(--font-code); font-size: 0.84rem; line-height: 1.6;">
          <span style="color: var(--color-brand); font-weight: 700;">app-notas/</span><br>
          ├── index.html &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style="color: var(--text-muted);"># Página única con &lt;div id="root"&gt;&lt;/div&gt;</span><br>
          ├── package.json &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style="color: var(--text-muted);"># Dependencias (react, react-dom, vite) y scripts</span><br>
          ├── vite.config.js &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style="color: var(--text-muted);"># Configuración del empaquetador y proxy</span><br>
          └── <span style="color: var(--color-cyan); font-weight: 700;">src/</span><br>
              ├── main.jsx &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style="color: var(--text-muted);"># Punto de entrada: monta &lt;App /&gt; en #root</span><br>
              ├── App.jsx &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style="color: var(--text-muted);"># Componente raíz de nuestra App de Notas</span><br>
              └── App.css &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style="color: var(--text-muted);"># Estilos de la aplicación</span>
        </div>

        <h4>C. Las 4 Reglas de Oro de JSX</h4>
        <ol>
          <li><strong>Un único elemento raíz</strong>: Un componente debe devolver un solo nodo contenedor o un Fragmento vacío <code>&lt;&gt;...&lt;/&gt;</code>.</li>
          <li><strong>Todas las etiquetas se cierran</strong>: Incluso las vacías (<code>&lt;input /&gt;</code>, <code>&lt;br /&gt;</code>, <code>&lt;img /&gt;</code>).</li>
          <li><strong>Atributos en camelCase</strong>: Como <code>class</code> y <code>for</code> son palabras reservadas en JS, en JSX se escriben <code>className</code> y <code>htmlFor</code>.</li>
          <li><strong>JavaScript entre llaves <code>{ ... }</code></strong>: Cualquier expresión JS válida (variables, llamadas a funciones, ternarios) se evalúa dentro de llaves.</li>
        </ol>
      `,
      callout: {
        type: 'pro-tip',
        title: 'Convención Obligatoria en React',
        text: 'Los nombres de todos los componentes React deben empezar siempre por <strong>Mayúscula (PascalCase)</strong>, por ejemplo <code>function App()</code> o <code>function NotaItem()</code>. Si empieza por minúscula, React lo interpretará como una etiqueta HTML estándar.'
      },
      examples: [
        {
          id: 'ex-react-1-vite-app',
          title: 'Paso 1 · src/main.jsx y src/App.jsx (Base de la App de Notas en Vite)',
          description: 'Punto de entrada generado por Vite y primer componente funcional App que renderiza la cabecera y una nota inicial usando expresiones JSX.',
          runnable: false,
          badgeLabel: '⚛️ Vite + React (.jsx)',
          initialCode: `// ========================
// Archivo: src/main.jsx
// ========================
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);

// ========================
// Archivo: src/App.jsx (Paso 1)
// ========================
export default function App() {
  const tituloApp = "Gestor de Notas DAW";
  const fechaHoy = new Date().toLocaleDateString("es-ES");

  return (
    <main className="app-notas">
      <header className="cabecera">
        <h1>{tituloApp}</h1>
        <span>Sesión: {fechaHoy}</span>
      </header>

      <section className="lista-notas">
        <article className="nota-card">
          <p>Configurar mi primer proyecto React con Vite</p>
          <small>Estado: Pendiente</small>
        </article>
      </section>
    </main>
  );
}`
        }
      ]
    },

    {
      id: 'react-2-props-listas-keys',
      title: '2. Componentes Reutilizables, Props y Renderizado de Listas (map y key)',
      criteriaRef: 'Paso 2 · App de Notas',
      description: 'Descomposición en componentes hijos, comunicación descendente mediante props, renderizado condicional y recorrido de arrays con .map() y la prop especial key.',
      theoryHtml: `
        <p>En lugar de escribir toda la aplicación en un único archivo gigante <code>App.jsx</code>, dividimos la interfaz en piezas pequeñas con una única responsabilidad. En nuestra App de Notas, cada tarjeta individual se convierte en el componente <code>&lt;NotaItem /&gt;</code>.</p>

        <h4>A. Comunicación Padre → Hijo mediante <code>props</code></h4>
        <ul>
          <li>Las <strong>props</strong> son parámetros que el componente padre pasa al hijo en forma de atributos JSX: <code>&lt;NotaItem texto="Estudiar Hooks" completada={false} /&gt;</code>.</li>
          <li>Se reciben desestructuradas en la firma del componente: <code>function NotaItem({ texto, completada })</code>.</li>
          <li><strong>Regla de inmutabilidad</strong>: Las props son de <strong>solo lectura</strong>. Un componente hijo nunca debe modificar las props que recibe.</li>
        </ul>

        <h4>B. Renderizado de Listas con <code>.map()</code> y la Prop <code>key</code></h4>
        <p>En React, para transformar un array de datos en elementos visuales utilizamos el método inmutable <code>Array.prototype.map()</code>:</p>
        <div style="background: var(--bg-surface-2); border: var(--border-subtle); border-radius: var(--radius-md); padding: 12px; margin: 10px 0; font-family: var(--font-code); font-size: 0.84rem;">
          {notas.map((nota) =&gt; (<br>
          &nbsp;&nbsp;&lt;NotaItem key={nota.id} nota={nota} /&gt;<br>
          ))}
        </div>
        <p>La prop especial <strong><code>key</code></strong> identifica de forma única a cada elemento entre renderizados para que el algoritmo de reconciliación de React sepa qué elemento se añadió, cambió o eliminó. <strong>Usa siempre un ID estable (<code>nota.id</code>)</strong> y evita el índice del array cuando la lista pueda reordenarse o filtrarse.</p>

        <h4>C. Renderizado Condicional</h4>
        <ul>
          <li><strong>Operador ternario (<code>condicion ? A : B</code>)</strong>: Ideal cuando hay dos vistas alternativas (por ejemplo, mostrar las notas o un mensaje de estado vacío).</li>
          <li><strong>Cortocircuito lógico (<code>condicion &amp;&amp; &lt;Elemento /&gt;</code>)</strong>: Útil para mostrar un elemento opcional (ej: un badge solo si la nota está completada).</li>
        </ul>
      `,
      callout: {
        type: 'fp-exam',
        title: 'Pregunta Frecuente sobre la Prop key',
        text: '¿Por qué es un anti-patrón usar el índice del bucle (<code>key={index}</code>) en una lista donde se pueden eliminar o filtrar notas? Porque al borrar el primer elemento, todos los elementos siguientes cambian de índice y React puede reutilizar erróneamente el estado interno de un componente distinto.'
      },
      examples: [
        {
          id: 'ex-react-2-props-listas',
          title: 'Paso 2 · src/components/NotaItem.jsx y src/App.jsx (Props, Listas y key)',
          description: 'Separamos la tarjeta en un componente reutilizable NotaItem y renderizamos un array inicial de notas en App.jsx con manejo de estado vacío.',
          runnable: false,
          badgeLabel: '⚛️ Vite + React (.jsx)',
          initialCode: `// ========================================
// Archivo: src/components/NotaItem.jsx
// ========================================
export function NotaItem({ nota }) {
  return (
    <article className={nota.completada ? "nota-card completada" : "nota-card"}>
      <p>{nota.texto}</p>
      <span className="badge">
        {nota.completada ? "✓ Completada" : "⏳ Pendiente"}
      </span>
    </article>
  );
}

// ========================================
// Archivo: src/App.jsx (Paso 2)
// ========================================
import { NotaItem } from './components/NotaItem.jsx';

const NOTAS_INICIALES = [
  { id: 1, texto: "Instalar proyecto React con Vite", completada: true },
  { id: 2, texto: "Crear componente reutilizable NotaItem", completada: true },
  { id: 3, texto: "Aprender el hook useState", completada: false }
];

export default function App() {
  return (
    <main className="app-notas">
      <h1>Gestor de Notas DAW ({NOTAS_INICIALES.length})</h1>

      {NOTAS_INICIALES.length === 0 ? (
        <p className="estado-vacio">No hay notas registradas todavía.</p>
      ) : (
        <section className="lista-notas">
          {NOTAS_INICIALES.map((nota) => (
            <NotaItem key={nota.id} nota={nota} />
          ))}
        </section>
      )}
    </main>
  );
}`
        }
      ]
    },

    {
      id: 'react-3-usestate-eventos-inmutabilidad',
      title: '3. Estado Local con useState, Eventos e Inmutabilidad',
      criteriaRef: 'Paso 3 · App de Notas',
      description: 'Introducción al hook useState para dar memoria reactiva a los componentes, manejo de eventos (onClick), actualización inmutable de arrays y comunicación Hijo → Padre mediante callbacks.',
      theoryHtml: `
        <p>Hasta ahora nuestra lista de notas era una constante estática. Si intentásemos modificar una variable normal <code>let notas = [...]</code> dentro de un evento, React <strong>no se enteraría</strong> y la pantalla no cambiaría. Para que un cambio de datos dispare un nuevo renderizado necesitamos el hook <strong><code>useState</code></strong>.</p>

        <h4>A. Anatomía del Hook <code>useState</code></h4>
        <div style="background: var(--bg-surface-2); border: var(--border-subtle); border-radius: var(--radius-md); padding: 12px; margin: 10px 0; font-family: var(--font-code); font-size: 0.85rem;">
          const [notas, setNotas] = useState(NOTAS_INICIALES);<br>
          // &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;▲ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;▲<br>
          // &nbsp;&nbsp;valor actual &nbsp;función actualizadora (dispara el re-render)
        </div>

        <h4>B. Inmutabilidad Obligatoria en Arrays y Objetos</h4>
        <p>React detecta cambios comparando referencias en memoria (<code>Object.is</code>). Si mutas el array existente con <code>.push()</code> o <code>.splice()</code>, la referencia sigue siendo la misma y la UI no se actualizará de forma fiable. Crea siempre una <strong>nueva copia</strong>:</p>
        <table style="width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 0.88rem;">
          <thead>
            <tr style="background: var(--bg-surface-2); text-align: left;">
              <th style="padding: 8px; border: var(--border-subtle);">Operación</th>
              <th style="padding: 8px; border: var(--border-subtle);">❌ Mutable (Prohibido)</th>
              <th style="padding: 8px; border: var(--border-subtle);">✓ Inmutable (Correcto en React)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle); font-weight: 700;">Añadir nota</td>
              <td style="padding: 8px; border: var(--border-subtle);"><code>notas.push(nueva)</code></td>
              <td style="padding: 8px; border: var(--border-subtle);"><code>setNotas(prev =&gt; [nueva, ...prev])</code></td>
            </tr>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle); font-weight: 700;">Eliminar nota</td>
              <td style="padding: 8px; border: var(--border-subtle);"><code>notas.splice(i, 1)</code></td>
              <td style="padding: 8px; border: var(--border-subtle);"><code>setNotas(prev =&gt; prev.filter(n =&gt; n.id !== id))</code></td>
            </tr>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle); font-weight: 700;">Modificar nota</td>
              <td style="padding: 8px; border: var(--border-subtle);"><code>nota.completada = true</code></td>
              <td style="padding: 8px; border: var(--border-subtle);"><code>setNotas(prev =&gt; prev.map(n =&gt; n.id === id ? { ...n, completada: !n.completada } : n))</code></td>
            </tr>
          </tbody>
        </table>

        <h4>C. Comunicación Hijo → Padre (Callbacks por Props)</h4>
        <p>Como el estado <code>notas</code> vive en <code>App.jsx</code>, el padre pasa funciones manejadoras (<code>onToggle</code> y <code>onEliminar</code>) como props al hijo <code>NotaItem</code>. Cuando el usuario pulsa un botón en el hijo, este invoca la función pasándole el <code>nota.id</code>.</p>
      `,
      callout: {
        type: 'architecture',
        title: 'Actualización Funcional: setNotas(prev => ...)',
        text: 'Siempre que el nuevo estado dependa del estado anterior (añadir, borrar o alternar una nota), utiliza la forma funcional <code>setNotas((prevNotas) =&gt; ...)</code>. Así garantizas trabajar siempre con el valor más reciente aunque haya varias actualizaciones rápidas seguidas.'
      },
      examples: [
        {
          id: 'ex-react-3-usestate-app',
          title: 'Paso 3 · App.jsx y NotaItem.jsx con useState (Completar y Eliminar Notas)',
          description: 'Ahora las notas viven en useState. El componente hijo recibe los callbacks onToggle y onEliminar para avisar al padre de las acciones del usuario.',
          runnable: false,
          badgeLabel: '⚛️ Vite + React (.jsx)',
          initialCode: `// ========================================
// Archivo: src/components/NotaItem.jsx (Paso 3)
// ========================================
export function NotaItem({ nota, onToggle, onEliminar }) {
  return (
    <article className={nota.completada ? "nota-card completada" : "nota-card"}>
      <label className="nota-check">
        <input
          type="checkbox"
          checked={nota.completada}
          onChange={() => onToggle(nota.id)}
        />
        <span>{nota.texto}</span>
      </label>

      <button
        type="button"
        className="btn-eliminar"
        onClick={() => onEliminar(nota.id)}
      >
        Eliminar
      </button>
    </article>
  );
}

// ========================================
// Archivo: src/App.jsx (Paso 3)
// ========================================
import { useState } from 'react';
import { NotaItem } from './components/NotaItem.jsx';

const NOTAS_INICIALES = [
  { id: 1, texto: "Repasar desestructuración y spread", completada: true },
  { id: 2, texto: "Dominar el hook useState en React", completada: false },
  { id: 3, texto: "Conectar la App de Notas a una API JSON", completada: false }
];

export default function App() {
  const [notas, setNotas] = useState(NOTAS_INICIALES);

  const alternarNota = (id) => {
    setNotas((prev) =>
      prev.map((nota) =>
        nota.id === id ? { ...nota, completada: !nota.completada } : nota
      )
    );
  };

  const eliminarNota = (id) => {
    setNotas((prev) => prev.filter((nota) => nota.id !== id));
  };

  return (
    <main className="app-notas">
      <h1>Gestor de Notas DAW ({notas.length})</h1>

      {notas.length === 0 ? (
        <p className="estado-vacio">¡Todas las notas han sido limpiadas!</p>
      ) : (
        <section className="lista-notas">
          {notas.map((nota) => (
            <NotaItem
              key={nota.id}
              nota={nota}
              onToggle={alternarNota}
              onEliminar={eliminarNota}
            />
          ))}
        </section>
      )}
    </main>
  );
}`
        },
        {
          id: 'ex-react-3-simulador-inmutable',
          title: 'Práctica en Vivo: Actualizaciones Inmutables de Estado (Lógica de useState)',
          description: 'Pulsa "▶ Ejecutar" para comprobar en la consola virtual cómo las operaciones map(), filter() y spread producen nuevas referencias sin mutar el array original.',
          runnable: true,
          initialCode: `// Simulación en JS puro de la lógica inmutable usada dentro de setNotas()
const estadoOriginal = [
  { id: 1, texto: "Configurar Vite", completada: true },
  { id: 2, texto: "Implementar useState", completada: false }
];

// 1. Añadir nota sin mutar estadoOriginal
const nuevaNota = { id: 3, texto: "Añadir formulario controlado", completada: false };
const trasAgregar = [nuevaNota, ...estadoOriginal];

// 2. Alternar estado completada de la nota #2 (inmutable)
const trasToggle = trasAgregar.map(n =>
  n.id === 2 ? { ...n, completada: !n.completada } : n
);

// 3. Eliminar la nota #1
const trasEliminar = trasToggle.filter(n => n.id !== 1);

console.log("¿Estado original intacto? (debe ser 2):", estadoOriginal.length);
console.log("¿Son referencias distintas en memoria?:", estadoOriginal !== trasEliminar);
console.table(trasEliminar);`
        }
      ]
    },

    {
      id: 'react-4-formularios-useref-filtros',
      title: '4. Formularios Controlados, Estado Derivado y el Hook useRef',
      criteriaRef: 'Paso 4 · App de Notas',
      description: 'Creación de nuevas notas mediante inputs controlados, validación en onSubmit, uso de useRef para gestionar el foco del DOM sin re-renderizar y filtrado derivado en tiempo real.',
      theoryHtml: `
        <p>En el Paso 4 damos a nuestra App de Notas la capacidad de <strong>crear notas nuevas</strong> y <strong>buscar/filtrar</strong> en tiempo real. Para ello introducimos tres patrones esenciales de React:</p>

        <h4>A. Formularios Controlados (Controlled Components)</h4>
        <p>Un input controlado mantiene una <strong>única fuente de verdad</strong> en el estado de React:</p>
        <ul>
          <li>Su atributo <code>value</code> está enlazado al estado: <code>value={texto}</code>.</li>
          <li>Su evento <code>onChange</code> actualiza ese estado en cada pulsación: <code>onChange={(e) =&gt; setTexto(e.target.value)}</code>.</li>
          <li>Al enviar (<code>onSubmit</code>), llamamos a <code>e.preventDefault()</code>, validamos <code>texto.trim()</code>, notificamos al padre y reseteamos <code>setTexto("")</code>.</li>
        </ul>

        <h4>B. El Hook <code>useRef</code></h4>
        <p><code>useRef(valorInicial)</code> devuelve un objeto persistente <code>{ current: valorInicial }</code> que <strong>conserva su valor entre renderizados pero NO provoca un nuevo render al modificarse</strong>. Sus dos usos principales son:</p>
        <ol>
          <li><strong>Acceder a un nodo real del DOM</strong>: Por ejemplo, devolver automáticamente el foco al campo de texto tras añadir una nota con <code>inputRef.current.focus()</code>.</li>
          <li><strong>Almacenar valores mutables internos</strong>: Como IDs de temporizadores (<code>setInterval</code>) o contadores auxiliares que no afectan a la vista.</li>
        </ol>

        <h4>C. Estado Derivado (No Dupliques el Estado)</h4>
        <p>Cuando necesites mostrar solo las notas pendientes o las que coincidan con un texto de búsqueda, <strong>nunca crees un segundo <code>useState(notasFiltradas)</code></strong>. Guarda solo <code>busqueda</code> y <code>filtro</code> en estado, y calcula <code>notasVisibles</code> directamente durante el renderizado.</p>
      `,
      callout: {
        type: 'pro-tip',
        title: 'Principio de Estado Mínimo en React',
        text: 'Antes de añadir un nuevo <code>useState</code>, pregúntate: <em>"¿Puedo calcular este valor a partir de las props o de un estado que ya existe?"</em>. Si la respuesta es sí (como el número de notas pendientes o las notas filtradas), calcúlalo como una variable normal derivada y evitarás desincronizaciones.'
      },
      examples: [
        {
          id: 'ex-react-4-formulario-useref',
          title: 'Paso 4 · src/components/FormularioNota.jsx y src/App.jsx (Formulario + useRef + Filtros)',
          description: 'Creamos un componente FormularioNota controlado que usa useRef para devolver el foco al input automáticamente, e integramos buscador y filtros en App.jsx.',
          runnable: false,
          badgeLabel: '⚛️ Vite + React (.jsx)',
          initialCode: `// ========================================
// Archivo: src/components/FormularioNota.jsx
// ========================================
import { useState, useRef } from 'react';

export function FormularioNota({ onAgregar }) {
  const [texto, setTexto] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef(null); // Referencia directa al <input> real

  const manejarEnvio = (event) => {
    event.preventDefault();
    const limpio = texto.trim();

    if (limpio.length < 3) {
      setError("La nota debe tener al menos 3 caracteres.");
      inputRef.current?.focus();
      return;
    }

    onAgregar(limpio);
    setTexto("");
    setError("");
    // Devolvemos el foco al input para escribir la siguiente nota sin usar el ratón
    inputRef.current?.focus();
  };

  return (
    <form className="form-nota" onSubmit={manejarEnvio}>
      <div className="form-fila">
        <input
          ref={inputRef}
          type="text"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Escribe una nueva nota..."
        />
        <button type="submit">Añadir Nota</button>
      </div>
      {error && <p className="mensaje-error">{error}</p>}
    </form>
  );
}

// ========================================
// Archivo: src/App.jsx (Paso 4)
// ========================================
import { useState } from 'react';
import { FormularioNota } from './components/FormularioNota.jsx';
import { NotaItem } from './components/NotaItem.jsx';

export default function App() {
  const [notas, setNotas] = useState([
    { id: 1, texto: "Crear FormularioNota controlado", completada: true },
    { id: 2, texto: "Probar filtros por estado y texto", completada: false }
  ]);
  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] = useState("todas"); // "todas" | "pendientes" | "completadas"

  const agregarNota = (texto) => {
    const nueva = { id: Date.now(), texto, completada: false };
    setNotas((prev) => [nueva, ...prev]);
  };

  const alternarNota = (id) => {
    setNotas((prev) =>
      prev.map((n) => (n.id === id ? { ...n, completada: !n.completada } : n))
    );
  };

  const eliminarNota = (id) => {
    setNotas((prev) => prev.filter((n) => n.id !== id));
  };

  // Estado derivado: no se guarda en useState, se calcula a partir de notas + busqueda + filtro
  const notasVisibles = notas.filter((nota) => {
    const coincideTexto = nota.texto.toLowerCase().includes(busqueda.trim().toLowerCase());
    if (filtro === "pendientes") return coincideTexto && !nota.completada;
    if (filtro === "completadas") return coincideTexto && nota.completada;
    return coincideTexto;
  });

  return (
    <main className="app-notas">
      <h1>Gestor de Notas DAW</h1>
      <FormularioNota onAgregar={agregarNota} />

      <div className="barra-filtros">
        <input
          type="search"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Buscar notas..."
        />
        <select value={filtro} onChange={(e) => setFiltro(e.target.value)}>
          <option value="todas">Todas</option>
          <option value="pendientes">Pendientes</option>
          <option value="completadas">Completadas</option>
        </select>
      </div>

      <section className="lista-notas">
        {notasVisibles.map((nota) => (
          <NotaItem
            key={nota.id}
            nota={nota}
            onToggle={alternarNota}
            onEliminar={eliminarNota}
          />
        ))}
      </section>
    </main>
  );
}`
        }
      ]
    },

    {
      id: 'react-5-useeffect-localstorage-usememo',
      title: '5. Efectos Secundarios (useEffect), Persistencia y useMemo',
      criteriaRef: 'Paso 5 · App de Notas',
      description: 'Las dos reglas de los Hooks, cómo sincronizar el estado con sistemas externos mediante useEffect y su array de dependencias, persistencia en localStorage y optimización de cálculos con useMemo.',
      theoryHtml: `
        <p>Los componentes React deben ser funciones puras durante el renderizado. Cuando necesitamos interactuar con el mundo exterior (guardar en <code>localStorage</code>, cambiar <code>document.title</code>, suscribirnos a un evento global o consultar una API), utilizamos el hook <strong><code>useEffect</code></strong>.</p>

        <h4>A. Las 2 Reglas Obligatorias de Todos los Hooks</h4>
        <ol>
          <li><strong>Solo en el nivel superior</strong>: Nunca llames a <code>useState</code>, <code>useEffect</code> o <code>useMemo</code> dentro de un <code>if</code>, un bucle <code>for</code> o una función anidada. React identifica cada hook por su orden exacto de ejecución.</li>
          <li><strong>Solo en componentes React o Custom Hooks</strong>: No pueden invocarse dentro de funciones JavaScript corrientes.</li>
        </ol>

        <h4>B. El Array de Dependencias de <code>useEffect(fn, deps)</code></h4>
        <table style="width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 0.88rem;">
          <thead>
            <tr style="background: var(--bg-surface-2); text-align: left;">
              <th style="padding: 8px; border: var(--border-subtle);">Sintaxis</th>
              <th style="padding: 8px; border: var(--border-subtle);">Cuándo se ejecuta</th>
              <th style="padding: 8px; border: var(--border-subtle);">Caso de Uso Típico</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle);"><code>useEffect(fn, [])</code></td>
              <td style="padding: 8px; border: var(--border-subtle);"><strong>Solo una vez</strong> al montarse el componente.</td>
              <td style="padding: 8px; border: var(--border-subtle);">Carga inicial de datos de una API externa.</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle);"><code>useEffect(fn, [notas])</code></td>
              <td style="padding: 8px; border: var(--border-subtle);">Al montarse y <strong>cada vez que cambie <code>notas</code></strong>.</td>
              <td style="padding: 8px; border: var(--border-subtle);">Guardar automáticamente en <code>localStorage</code> o actualizar <code>document.title</code>.</td>
            </tr>
            <tr>
              <td style="padding: 8px; border: var(--border-subtle);"><code>useEffect(fn)</code> <em>(sin array)</em></td>
              <td style="padding: 8px; border: var(--border-subtle);">Después de <strong>todos</strong> los renderizados.</td>
              <td style="padding: 8px; border: var(--border-subtle);">Poco habitual; cuidado con crear bucles infinitos si actualiza estado.</td>
            </tr>
          </tbody>
        </table>

        <h4>C. Optimización con <code>useMemo</code> y <code>useCallback</code></h4>
        <ul>
          <li><strong><code>useMemo(() =&gt; calculo, [deps])</code></strong>: Memoriza el <em>resultado</em> de un cálculo costoso (por ejemplo, filtrar miles de notas o calcular estadísticas) y solo lo recalcula cuando cambian sus dependencias.</li>
          <li><strong><code>useCallback(fn, [deps])</code></strong>: Memoriza la <em>referencia de una función</em> entre renderizados (útil cuando pasas callbacks a componentes hijos envueltos en <code>React.memo</code>).</li>
        </ul>
      `,
      callout: {
        type: 'fp-exam',
        title: 'Bucle Infinito Típico con useEffect',
        text: 'Si dentro de un <code>useEffect</code> modificas un estado (ej: <code>setContador(contador + 1)</code>) y olvidas el array de dependencias o incluyes ese mismo estado sin condición de parada, provocarás un <strong>bucle infinito de renderizados</strong> que bloqueará la pestaña del navegador.'
      },
      examples: [
        {
          id: 'ex-react-5-localstorage-usememo',
          title: 'Paso 5 · src/App.jsx con useEffect (localStorage + document.title) y useMemo',
          description: 'Inicialización perezosa de useState leyendo localStorage, guardado automático al cambiar las notas y cálculo memorizado de estadísticas.',
          runnable: false,
          badgeLabel: '⚛️ Vite + React (.jsx)',
          initialCode: `// ========================================
// Archivo: src/App.jsx (Paso 5)
// ========================================
import { useState, useEffect, useMemo } from 'react';
import { FormularioNota } from './components/FormularioNota.jsx';
import { NotaItem } from './components/NotaItem.jsx';

const STORAGE_KEY = "daw_app_notas_v1";

export default function App() {
  // Inicialización perezosa (lazy init): solo lee localStorage en el primer render
  const [notas, setNotas] = useState(() => {
    try {
      const guardadas = localStorage.getItem(STORAGE_KEY);
      return guardadas ? JSON.parse(guardadas) : [];
    } catch {
      return [];
    }
  });

  // 1. Efecto de persistencia: se ejecuta cada vez que cambia el array 'notas'
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notas));
  }, [notas]);

  // 2. Estadísticas memorizadas con useMemo (solo recalcula si cambia 'notas')
  const resumen = useMemo(() => {
    const total = notas.length;
    const completadas = notas.filter((n) => n.completada).length;
    const pendientes = total - completadas;
    return { total, completadas, pendientes };
  }, [notas]);

  // 3. Efecto sincronizado con la pestaña del navegador (document.title)
  useEffect(() => {
    document.title = \`Notas (\${resumen.pendientes} pendientes)\`;
  }, [resumen.pendientes]);

  const agregarNota = (texto) => {
    setNotas((prev) => [{ id: Date.now(), texto, completada: false }, ...prev]);
  };

  const alternarNota = (id) => {
    setNotas((prev) =>
      prev.map((n) => (n.id === id ? { ...n, completada: !n.completada } : n))
    );
  };

  const eliminarNota = (id) => {
    setNotas((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <main className="app-notas">
      <h1>Gestor de Notas DAW</h1>
      <p className="resumen">
        Total: {resumen.total} · Completadas: {resumen.completadas} · Pendientes: {resumen.pendientes}
      </p>

      <FormularioNota onAgregar={agregarNota} />

      <section className="lista-notas">
        {notas.map((nota) => (
          <NotaItem
            key={nota.id}
            nota={nota}
            onToggle={alternarNota}
            onEliminar={eliminarNota}
          />
        ))}
      </section>
    </main>
  );
}`
        }
      ]
    },

    {
      id: 'react-6-useeffect-api-publica-json',
      title: '6. Acceso a una API Pública JSON con useEffect y fetch',
      criteriaRef: 'Paso 6 · App de Notas + API',
      description: 'Cómo consumir una API REST pública en formato JSON (JSONPlaceholder) desde React con useEffect y async/await, gestionando estados de carga (Loading), errores HTTP, lista vacía y cancelación con AbortController.',
      theoryHtml: `
        <p>En aplicaciones reales, los datos no nacen escritos a mano en el frontend, sino que se solicitan a una <strong>API REST en formato JSON</strong>. Para este apartado consumiremos el recurso público y gratuito de tareas/notas <strong>JSONPlaceholder</strong>:</p>

        <div style="background: var(--bg-surface-2); border: var(--border-subtle); border-radius: var(--radius-md); padding: 12px; margin: 10px 0; font-family: var(--font-code); font-size: 0.85rem;">
          GET <span style="color: var(--color-brand); font-weight: 700;">https://jsonplaceholder.typicode.com/todos?_limit=8</span><br>
          <span style="color: var(--text-muted);">// Devuelve JSON: [ { "userId": 1, "id": 1, "title": "delectus aut autem", "completed": false }, ... ]</span>
        </div>

        <h4>A. Patrón Profesional de <code>fetch</code> dentro de <code>useEffect</code></h4>
        <ol>
          <li><strong>Nunca marques el callback de <code>useEffect</code> como <code>async</code> directamente</strong> (<code>useEffect(async () =&gt; ...)</code> devuelve una Promesa en lugar de una función de limpieza). Define una función <code>async function cargarNotas()</code> dentro del efecto e invócala.</li>
          <li><strong>Verifica siempre <code>response.ok</code></strong>: La API <code>fetch</code> solo rechaza la promesa ante fallos de red; un código HTTP <code>404</code> o <code>500</code> se resuelve con <code>response.ok === false</code>.</li>
          <li><strong>Maneja los 4 estados de interfaz (Resiliencia Visual)</strong>: <em>Cargando (Loading)</em>, <em>Error</em>, <em>Vacío (Empty)</em> y <em>Datos cargados</em>.</li>
          <li><strong>Limpieza con <code>AbortController</code></strong>: En el <code>return () =&gt; controller.abort()</code> del efecto cancelamos la petición si el componente se desmonta antes de que responda el servidor (muy importante también con el doble montaje de <code>&lt;StrictMode&gt;</code> en Vite).</li>
        </ol>

        <div style="background: var(--bg-surface-2); border: var(--border-subtle); border-radius: var(--radius-md); padding: 14px; margin: 12px 0; font-family: var(--font-code); font-size: 0.84rem;">
          <span style="color: var(--color-brand); font-weight: 700;">[ React (Vite :5173) ]</span> ── fetch() directo ──► <span style="color: var(--color-cyan); font-weight: 700;">[ API Pública JSONPlaceholder ]</span>
        </div>
      `,
      callout: {
        type: 'fp-exam',
        title: '¿Por qué useEffect se ejecuta dos veces en desarrollo con Vite?',
        text: 'En modo desarrollo, <code>&lt;StrictMode&gt;</code> en <code>src/main.jsx</code> monta, desmonta y vuelve a montar los componentes deliberadamente para ayudarte a detectar efectos sin función de limpieza. Usar <code>AbortController</code> en el <code>return</code> de <code>useEffect</code> cancela la primera petición limpiamente y evita condiciones de carrera.'
      },
      examples: [
        {
          id: 'ex-react-6-useeffect-api',
          title: 'Paso 6 · src/App.jsx consumiendo la API pública JSONPlaceholder con useEffect',
          description: 'Nuestra App de Notas carga automáticamente 8 notas desde la API pública JSON al montarse, adaptando los campos JSON (title → texto, completed → completada) y gestionando Loading y Error.',
          runnable: false,
          badgeLabel: '⚛️ Vite + React (.jsx)',
          initialCode: `// ========================================
// Archivo: src/App.jsx (Paso 6 · Acceso directo a API Pública JSON)
// ========================================
import { useState, useEffect } from 'react';
import { FormularioNota } from './components/FormularioNota.jsx';
import { NotaItem } from './components/NotaItem.jsx';

const API_PUBLICA_URL = "https://jsonplaceholder.typicode.com/todos?_limit=8";

export default function App() {
  const [notas, setNotas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function cargarNotasDesdeApi() {
      try {
        setCargando(true);
        setError(null);

        const respuesta = await fetch(API_PUBLICA_URL, {
          signal: controller.signal
        });

        if (!respuesta.ok) {
          throw new Error(\`Error HTTP \${respuesta.status} al consultar la API pública\`);
        }

        const datosJson = await respuesta.json();

        // Adaptamos la estructura externa (title/completed) a nuestro modelo de dominio
        const notasAdaptadas = datosJson.map((item) => ({
          id: item.id,
          texto: item.title,
          completada: item.completed
        }));

        setNotas(notasAdaptadas);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "No se pudieron cargar las notas.");
        }
      } finally {
        setCargando(false);
      }
    }

    cargarNotasDesdeApi();

    // Función de limpieza (cleanup): cancela la petición si el componente se desmonta
    return () => controller.abort();
  }, []); // Array vacío []: se ejecuta solo al montar el componente

  const agregarNota = (texto) => {
    setNotas((prev) => [{ id: Date.now(), texto, completada: false }, ...prev]);
  };

  const alternarNota = (id) => {
    setNotas((prev) =>
      prev.map((n) => (n.id === id ? { ...n, completada: !n.completada } : n))
    );
  };

  const eliminarNota = (id) => {
    setNotas((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <main className="app-notas">
      <h1>Gestor de Notas DAW · API Pública JSON</h1>
      <FormularioNota onAgregar={agregarNota} />

      {cargando && <p className="estado-carga">⏳ Cargando notas desde JSONPlaceholder...</p>}
      {error && <p className="mensaje-error">⚠ {error}</p>}

      {!cargando && !error && (
        <section className="lista-notas">
          {notas.map((nota) => (
            <NotaItem
              key={nota.id}
              nota={nota}
              onToggle={alternarNota}
              onEliminar={eliminarNota}
            />
          ))}
        </section>
      )}
    </main>
  );
}`
        },
        {
          id: 'ex-react-6-fetch-live',
          title: 'Prueba en Vivo: Petición fetch() a JSONPlaceholder y Adaptación del JSON',
          description: 'Pulsa "▶ Ejecutar" para realizar una petición real a la misma API pública JSON desde tu navegador y ver cómo se transforma el JSON recibido al formato de nuestra App de Notas.',
          runnable: true,
          initialCode: `// Ejecuta una petición fetch real a la API pública JSON utilizada en el Paso 6
const API_URL = "https://jsonplaceholder.typicode.com/todos?_limit=5";

async function probarApiPublica() {
  console.log("Conectando con:", API_URL);
  try {
    const respuesta = await fetch(API_URL);
    if (!respuesta.ok) {
      throw new Error("Respuesta HTTP no válida: " + respuesta.status);
    }
    const todosJson = await respuesta.json();

    // Misma adaptación que realiza nuestro componente React en useEffect
    const notasAdaptadas = todosJson.map((item) => ({
      id: item.id,
      texto: item.title,
      completada: item.completed
    }));

    console.log("✓ Notas recibidas y adaptadas:", notasAdaptadas.length);
    console.table(notasAdaptadas);
  } catch (err) {
    console.warn("No se pudo conectar (¿sin internet?):", err.message);
  }
}

return probarApiPublica();`
        }
      ]
    },

    {
      id: 'react-7-backend-node-proxy',
      title: '7. Backend con Node.js Consumiendo la Misma API Pública',
      criteriaRef: 'Paso 7 · Servidor Node.js',
      description: 'Por qué interponer un servidor Node.js entre React y una API externa (seguridad, CORS, transformación y caché), configuración de un proyecto Node con Express y creación del endpoint GET /api/notas.',
      theoryHtml: `
        <p>En el apartado anterior, React llamaba directamente a una API pública externa. En proyectos reales de producción, esa comunicación suele pasar por <strong>nuestro propio servidor Backend (Node.js)</strong> formando una arquitectura de tres capas (<em>BFF / Backend Proxy</em>):</p>

        <div style="background: var(--bg-surface-2); border: var(--border-subtle); border-radius: var(--radius-md); padding: 14px; margin: 12px 0; font-family: var(--font-code); font-size: 0.84rem; line-height: 1.7;">
          <span style="color: var(--color-brand); font-weight: 700;">[ 1. React + Vite (:5173) ]</span><br>
          &nbsp;&nbsp;&nbsp;&nbsp;│ Petición HTTP: GET http://localhost:3001/api/notas<br>
          &nbsp;&nbsp;&nbsp;&nbsp;▼<br>
          <span style="color: var(--color-success); font-weight: 700;">[ 2. Backend Node.js + Express (:3001) ]</span> ← Oculta API Keys, valida, transforma y controla CORS<br>
          &nbsp;&nbsp;&nbsp;&nbsp;│ Petición servidor-a-servidor: fetch("https://jsonplaceholder.typicode.com/todos?_limit=8")<br>
          &nbsp;&nbsp;&nbsp;&nbsp;▼<br>
          <span style="color: var(--color-cyan); font-weight: 700;">[ 3. API Pública Externa (JSONPlaceholder) ]</span>
        </div>

        <h4>A. Ventajas Arquitectónicas del Backend Intermedio</h4>
        <ul>
          <li><strong>Seguridad de credenciales</strong>: Si la API externa requiriera una <code>API_KEY</code> secreta, nunca se expone en el navegador; vive protegida en el servidor Node.js.</li>
          <li><strong>Control de CORS</strong>: Las peticiones servidor-a-servidor desde Node.js no están limitadas por la política CORS del navegador.</li>
          <li><strong>Adaptación de contrato (DTO)</strong>: El servidor Node limpia, traduce y normaliza los campos JSON (<code>title → texto</code>, <code>completed → completada</code>) antes de enviarlos a React.</li>
          <li><strong>Resiliencia y caché</strong>: Permite cachear respuestas, limitar peticiones o guardar notas propias en base de datos.</li>
        </ul>

        <h4>B. Creación del Proyecto Backend en Node.js (Node 18+ con <code>fetch</code> nativo)</h4>
        <div style="background: var(--bg-surface-2); border: var(--border-subtle); border-radius: var(--radius-md); padding: 14px; margin: 12px 0; font-family: var(--font-code); font-size: 0.85rem; line-height: 1.6;">
          mkdir backend-notas<br>
          cd backend-notas<br>
          npm init -y<br>
          npm install express cors<br>
          <span style="color: var(--text-muted);"># Añade "type": "module" en package.json y arranca el servidor con:</span><br>
          node server.js &nbsp;&nbsp;<span style="color: var(--text-muted);"># Servidor escuchando en http://localhost:3001</span>
        </div>
      `,
      callout: {
        type: 'pro-tip',
        title: 'Node.js 18+ Incluye fetch() de Forma Nativa',
        text: 'Desde Node.js 18 ya no es necesario instalar librerías antiguas como <code>node-fetch</code> o <code>axios</code> para hacer peticiones HTTP desde el backend: la función global <code>fetch()</code> funciona exactamente igual que en el navegador.'
      },
      examples: [
        {
          id: 'ex-react-7-node-backend',
          title: 'Paso 7 · backend-notas/package.json y backend-notas/server.js (Servidor Node.js)',
          description: 'Servidor Node.js con Express y CORS que expone GET /api/notas, consulta la API pública JSONPlaceholder desde el servidor y devuelve los datos ya transformados en formato JSON limpio.',
          runnable: false,
          badgeLabel: '🟢 Backend Node.js',
          initialCode: `// ========================================
// Archivo: backend-notas/package.json
// ========================================
/*
{
  "name": "backend-notas",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "start": "node server.js",
    "dev": "node --watch server.js"
  },
  "dependencies": {
    "cors": "^2.8.5",
    "express": "^4.21.0"
  }
}
*/

// ========================================
// Archivo: backend-notas/server.js
// ========================================
import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3001;
const API_EXTERNA_BASE = "https://jsonplaceholder.typicode.com/todos";

// Permitimos peticiones desde el servidor de desarrollo de Vite (puerto 5173)
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

/**
 * Endpoint REST propio: GET /api/notas?limite=8
 * El backend Node consulta la API pública externa y transforma la respuesta para React.
 */
app.get("/api/notas", async (req, res) => {
  const limite = Math.min(Number(req.query.limite) || 8, 20);

  try {
    const respuestaExterna = await fetch(\`\${API_EXTERNA_BASE}?_limit=\${limite}\`);

    if (!respuestaExterna.ok) {
      return res.status(502).json({
        error: "La API externa no respondió correctamente",
        codigoExterno: respuestaExterna.status
      });
    }

    const todosExternos = await respuestaExterna.json();

    // Transformación de datos en el backend (contrato limpio para el frontend)
    const notasProcesadas = todosExternos.map((item) => ({
      id: item.id,
      texto: item.title,
      completada: Boolean(item.completed),
      origen: "backend-node"
    }));

    return res.json({
      origen: "Backend Node.js (Express)",
      consultadoEn: new Date().toISOString(),
      total: notasProcesadas.length,
      notas: notasProcesadas
    });
  } catch (err) {
    console.error("[Backend Node] Error al consultar JSONPlaceholder:", err);
    return res.status(500).json({
      error: "Error interno del servidor Node al contactar con la API pública"
    });
  }
});

app.listen(PORT, () => {
  console.log(\`🟢 Backend Node.js escuchando en http://localhost:\${PORT}\`);
  console.log(\`📡 Endpoint disponible: http://localhost:\${PORT}/api/notas\`);
});`
        }
      ]
    },

    {
      id: 'react-8-conectar-react-al-backend-node',
      title: '8. Conectando React (Vite) al Backend Node.js (Proxy y Servicio)',
      criteriaRef: 'Paso 8 · Integración Full-Stack',
      description: 'Modificación de la App de Notas en React para dejar de llamar a la API pública y realizar las peticiones a nuestro backend Node.js, configurando el proxy de Vite y desacoplando la capa de red en un servicio.',
      theoryHtml: `
        <p>Ahora modificamos el ejemplo del Paso 6 para que <strong>React nunca hable directamente con JSONPlaceholder</strong>, sino que realice las peticiones a nuestro backend Node.js (<code>/api/notas</code>), que actuará como intermediario oficial.</p>

        <h4>A. Configuración del Proxy en <code>vite.config.js</code></h4>
        <p>Vite permite redirigir automáticamente cualquier petición que empiece por <code>/api</code> hacia nuestro servidor Node en <code>http://localhost:3001</code>. Así nuestro código React simplemente solicita <code>fetch("/api/notas")</code> de forma limpia, sin hardcodear puertos ni sufrir problemas de CORS:</p>

        <div style="background: var(--bg-surface-2); border: var(--border-subtle); border-radius: var(--radius-md); padding: 12px; margin: 10px 0; font-family: var(--font-code); font-size: 0.84rem;">
          React llama a: <code>fetch("/api/notas?limite=8")</code><br>
          Vite Proxy redirige automáticamente a: <code>http://localhost:3001/api/notas?limite=8</code><br>
          Node.js consulta: <code>https://jsonplaceholder.typicode.com/todos?_limit=8</code>
        </div>

        <h4>B. Separación de Responsabilidades (SoC) en el Frontend</h4>
        <p>Para mantener <code>App.jsx</code> limpio y desacoplado de los detalles HTTP, extraemos las peticiones a un archivo dedicado <code>src/services/notasService.js</code>. Observa qué cambia respecto al Paso 6:</p>
        <ul>
          <li>Ya no hay URL de JSONPlaceholder en el frontend; ahora consultamos <code>/api/notas</code>.</li>
          <li>Ya no hace falta renombrar <code>title → texto</code> en React, porque <strong>el backend Node.js ya entrega las notas en nuestro contrato exacto</strong> (<code>{ id, texto, completada, origen }</code>) junto con metadatos del servidor (<code>consultadoEn</code>).</li>
          <li>Añadimos un botón de <strong>"Recargar desde Backend"</strong> que vuelve a solicitar los datos a Node.js.</li>
        </ul>

        <h4>C. Cómo Probar la Arquitectura Completa en Local (2 Terminales)</h4>
        <ol>
          <li><strong>Terminal 1 (Backend Node.js)</strong>: Dentro de <code>backend-notas/</code> ejecuta <code>npm run dev</code> → escucha en <code>http://localhost:3001</code>.</li>
          <li><strong>Terminal 2 (Frontend React + Vite)</strong>: Dentro de <code>app-notas/</code> ejecuta <code>npm run dev</code> → abre <code>http://localhost:5173</code>.</li>
        </ol>
      `,
      callout: {
        type: 'architecture',
        title: 'Comparativa Paso 6 vs Paso 8',
        text: 'Fíjate en la limpieza del cambio: <strong>los componentes visuales (<code>FormularioNota</code> y <code>NotaItem</code>) no han necesitado cambiar ni una sola línea</strong>. Solo hemos sustituido el origen de datos en la capa de servicio para apuntar al backend Node.js.'
      },
      examples: [
        {
          id: 'ex-react-8-vite-proxy-service',
          title: 'Paso 8A · vite.config.js (Proxy al Backend Node) y src/services/notasService.js',
          description: 'Configuramos el proxy de Vite para enrutar /api hacia localhost:3001 y encapsulamos la petición fetch al backend Node en un módulo de servicio reutilizable.',
          runnable: false,
          badgeLabel: '⚙️ Vite Config + Servicio',
          initialCode: `// ========================================
// Archivo: app-notas/vite.config.js
// ========================================
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      // Cualquier petición a /api/... se reenvía a nuestro servidor Node.js
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true
      }
    }
  }
});

// ========================================
// Archivo: app-notas/src/services/notasService.js
// ========================================
const API_BASE = import.meta.env.VITE_API_URL || "";

/**
 * Solicita las notas a nuestro propio Backend en Node.js
 * (que a su vez consulta la API pública JSONPlaceholder).
 */
export async function obtenerNotasDesdeBackend(limite = 8, signal) {
  const respuesta = await fetch(\`\${API_BASE}/api/notas?limite=\${limite}\`, {
    signal
  });

  if (!respuesta.ok) {
    const detalle = await respuesta.json().catch(() => ({}));
    throw new Error(
      detalle.error || \`Error HTTP \${respuesta.status} al contactar con el backend Node\`
    );
  }

  // Devuelve { origen, consultadoEn, total, notas }
  return respuesta.json();
}`
        },
        {
          id: 'ex-react-8-app-final-node',
          title: 'Paso 8B · src/App.jsx (Versión Final Conectada al Backend Node.js)',
          description: 'Modificación final del componente App del Paso 6: ahora consume obtenerNotasDesdeBackend() dentro de useEffect, muestra el origen y la hora de consulta devueltos por Node.js y permite recargar.',
          runnable: false,
          badgeLabel: '⚛️ React → 🟢 Node.js',
          initialCode: `// ========================================
// Archivo: app-notas/src/App.jsx (Paso 8 · Conectado al Backend Node.js)
// ========================================
import { useState, useEffect } from 'react';
import { FormularioNota } from './components/FormularioNota.jsx';
import { NotaItem } from './components/NotaItem.jsx';
import { obtenerNotasDesdeBackend } from './services/notasService.js';

export default function App() {
  const [notas, setNotas] = useState([]);
  const [metaBackend, setMetaBackend] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [recargaId, setRecargaId] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function cargarNotas() {
      try {
        setCargando(true);
        setError(null);

        // ¡Ya no llamamos a JSONPlaceholder! Llamamos a nuestro Backend Node.js
        const payload = await obtenerNotasDesdeBackend(8, controller.signal);

        setNotas(payload.notas);
        setMetaBackend({
          origen: payload.origen,
          consultadoEn: new Date(payload.consultadoEn).toLocaleTimeString("es-ES")
        });
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(
            err.message + " (Comprueba que el servidor Node está activo en el puerto 3001)."
          );
        }
      } finally {
        setCargando(false);
      }
    }

    cargarNotas();
    return () => controller.abort();
  }, [recargaId]); // Se ejecuta al montar y al pulsar "Recargar desde Node"

  const agregarNota = (texto) => {
    setNotas((prev) => [
      { id: Date.now(), texto, completada: false, origen: "local" },
      ...prev
    ]);
  };

  const alternarNota = (id) => {
    setNotas((prev) =>
      prev.map((n) => (n.id === id ? { ...n, completada: !n.completada } : n))
    );
  };

  const eliminarNota = (id) => {
    setNotas((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <main className="app-notas">
      <header className="cabecera">
        <h1>Gestor de Notas DAW · Full-Stack (React + Node)</h1>
        <button
          type="button"
          onClick={() => setRecargaId((n) => n + 1)}
          disabled={cargando}
        >
          🔄 Recargar desde Backend Node
        </button>
      </header>

      {metaBackend && (
        <p className="badge-servidor">
          📡 Fuente: <strong>{metaBackend.origen}</strong> · Última consulta: {metaBackend.consultadoEn}
        </p>
      )}

      <FormularioNota onAgregar={agregarNota} />

      {cargando && <p className="estado-carga">⏳ Consultando al servidor Node.js (/api/notas)...</p>}
      {error && <p className="mensaje-error">⚠ {error}</p>}

      {!cargando && !error && (
        <section className="lista-notas">
          {notas.map((nota) => (
            <NotaItem
              key={nota.id}
              nota={nota}
              onToggle={alternarNota}
              onEliminar={eliminarNota}
            />
          ))}
        </section>
      )}
    </main>
  );
}`
        }
      ]
    }
  ],

  // =========================================================================
  // TEST DE AUTOEVALUACIÓN TEÓRICO-PRÁCTICA (14 PREGUNTAS)
  // =========================================================================
  quizzes: [
    {
      id: 'quiz-react-0a',
      topicTag: 'Apartado 0: Node.js, npm y Vite',
      difficulty: 'Básico',
      difficultyClass: 'diff-facil',
      question: 'Para empezar a trabajar con React y Vite en tu ordenador, ¿qué debes instalar primero y cómo se instala React?',
      options: [
        'Se descarga un instalador React.exe desde el navegador y no hace falta Node.js.',
        'Se instala Node.js LTS en el equipo (que incluye npm) y después React y Vite se instalan por proyecto dentro de node_modules mediante npm.',
        'npm solo existe en sistemas Linux; en Windows hay que copiar los archivos de React manualmente.',
        'Vite sustituye completamente a Node.js y a npm.'
      ],
      correctIndex: 1,
      explanation: 'Node.js LTS incluye automáticamente el gestor de paquetes npm. Una vez instalado en el equipo, React y Vite se instalan en cada carpeta de proyecto con "npm create vite@latest" y "npm install".'
    },
    {
      id: 'quiz-react-0b',
      topicTag: 'Apartado 0: ¿Qué es un Componente?',
      difficulty: 'Básico',
      difficultyClass: 'diff-facil',
      question: 'En React moderno, ¿qué es técnicamente un componente y qué regla de nomenclatura debe cumplir obligatoriamente?',
      options: [
        'Es un archivo CSS que siempre empieza en minúscula.',
        'Es una función de JavaScript cuyo nombre empieza por Mayúscula (PascalCase) y que devuelve marcado JSX.',
        'Es una etiqueta HTML reservada que solo puede usarse una vez en toda la página.',
        'Es un servidor Node.js que se ejecuta en segundo plano.'
      ],
      correctIndex: 1,
      explanation: 'Un componente de React es una función JS que devuelve JSX y se reutiliza como una etiqueta propia (ej: <NotaItem />). Su nombre debe comenzar por mayúscula para que React lo diferencie de las etiquetas HTML nativas.'
    },
    {
      id: 'quiz-react-1',
      topicTag: 'Apartado 1: Vite y JSX',
      difficulty: 'Básico',
      difficultyClass: 'diff-facil',
      question: '¿Qué comando oficial utilizamos para crear un nuevo proyecto de React con el empaquetador Vite?',
      options: [
        'npm install react-vite-global',
        'npm create vite@latest app-notas -- --template react',
        'node start vite --react',
        'git clone react-vite-app'
      ],
      correctIndex: 1,
      explanation: 'El asistente oficial de Vite se lanza con "npm create vite@latest <nombre> -- --template react", generando index.html, vite.config.js y src/main.jsx listos para ejecutar con npm run dev.'
    },
    {
      id: 'quiz-react-2',
      topicTag: 'Apartado 1: Reglas de JSX',
      difficulty: 'Básico',
      difficultyClass: 'diff-facil',
      question: '¿Cómo se asigna una clase CSS a un elemento HTML dentro de JSX en React?',
      options: [
        'Con el atributo class="nota-card" igual que en HTML puro.',
        'Con el atributo className="nota-card", ya que "class" es una palabra reservada de JavaScript.',
        'Con el atributo cssClass="nota-card".',
        'En JSX no se pueden usar clases CSS.'
      ],
      correctIndex: 1,
      explanation: 'JSX se compila a llamadas de JavaScript. Como "class" es una palabra reservada del lenguaje (clases ES6), React utiliza "className" (y "htmlFor" en lugar de "for").'
    },
    {
      id: 'quiz-react-3',
      topicTag: 'Apartado 2: Listas y Prop key',
      difficulty: 'Examen FP',
      difficultyClass: 'diff-examen',
      question: 'Al renderizar una lista dinámica de notas con notas.map(...), ¿cuál es el valor más adecuado para la prop key?',
      codeSnippet: `{notas.map((nota, index) => (
  <NotaItem key={/* ¿qué poner aquí? */} nota={nota} />
))}`,
      options: [
        'Math.random() para que siempre sea distinta en cada render.',
        'El índice del array (index) siempre, incluso si se borran o filtran elementos.',
        'Un identificador único y estable del dato, como nota.id.',
        'La prop key es opcional y no afecta al rendimiento ni al estado.'
      ],
      correctIndex: 2,
      explanation: 'Una key estable (como nota.id) permite a React identificar exactamente qué nota cambió o se eliminó. Math.random() destruiría y recrearía el DOM en cada render, y el índice falla al insertar/borrar elementos.'
    },
    {
      id: 'quiz-react-4',
      topicTag: 'Apartado 3: useState e Inmutabilidad',
      difficulty: 'Examen FP',
      difficultyClass: 'diff-examen',
      question: 'Queremos añadir una nueva nota al estado gestionado con const [notas, setNotas] = useState([]). ¿Cuál es la forma correcta?',
      options: [
        'notas.push(nuevaNota); setNotas(notas);',
        'setNotas((prev) => [nuevaNota, ...prev]);',
        'notas[notas.length] = nuevaNota;',
        'useState([nuevaNota, ...notas]);'
      ],
      correctIndex: 1,
      explanation: 'Mutar el array con push() mantiene la misma referencia en memoria y React puede ignorar el re-renderizado. Crear un array nuevo con spread dentro de la forma funcional setNotas(prev => [nuevaNota, ...prev]) es el estándar inmutable.'
    },
    {
      id: 'quiz-react-5',
      topicTag: 'Apartado 3: Props y Eventos',
      difficulty: 'Intermedio',
      difficultyClass: 'diff-medio',
      question: 'En nuestra App de Notas, el estado "notas" vive en App.jsx y el botón "Eliminar" está dentro del hijo NotaItem.jsx. ¿Cómo debe comunicar el hijo que se pulsó eliminar?',
      options: [
        'Modificando directamente la prop notas.splice() dentro de NotaItem.',
        'Recibiendo una función callback por props (ej: onEliminar) desde App.jsx e invocándola con onEliminar(nota.id).',
        'Usando document.getElementById() para borrar el nodo del DOM manualmente.',
        'Declarando otro useState duplicado en NotaItem.'
      ],
      correctIndex: 1,
      explanation: 'React sigue un flujo de datos unidireccional: los datos bajan por props y los eventos suben invocando funciones callback pasadas desde el componente padre (Lifting State Up).'
    },
    {
      id: 'quiz-react-6',
      topicTag: 'Apartado 4: Formularios Controlados',
      difficulty: 'Básico',
      difficultyClass: 'diff-facil',
      question: '¿Qué caracteriza a un <input> controlado en React?',
      options: [
        'Tiene el atributo readonly activado.',
        'Su valor (value) procede de un estado useState y se actualiza mediante el manejador onChange.',
        'Solo se lee una vez al final mediante document.querySelector.',
        'No necesita e.preventDefault() en el evento onSubmit.'
      ],
      correctIndex: 1,
      explanation: 'En un componente controlado, el estado de React es la única fuente de verdad: value={texto} muestra el estado y onChange={(e) => setTexto(e.target.value)} lo actualiza en cada pulsación.'
    },
    {
      id: 'quiz-react-7',
      topicTag: 'Apartado 4: Hook useRef',
      difficulty: 'Intermedio',
      difficultyClass: 'diff-medio',
      question: '¿Qué ocurre cuando modificamos la propiedad .current de una referencia creada con useRef()?',
      options: [
        'React dispara inmediatamente un re-renderizado completo del componente.',
        'El valor persiste entre renderizados sin provocar un nuevo renderizado del componente.',
        'Se borra automáticamente en cuanto cambia cualquier useState.',
        'Solo puede almacenar cadenas de texto, nunca referencias a nodos del DOM.'
      ],
      correctIndex: 1,
      explanation: 'A diferencia de useState, mutar ref.current no provoca un re-render. Por eso es ideal para guardar referencias a elementos DOM (como inputRef.current.focus()) o IDs de temporizadores.'
    },
    {
      id: 'quiz-react-8',
      topicTag: 'Apartado 5: Dependencias de useEffect',
      difficulty: 'Examen FP',
      difficultyClass: 'diff-examen',
      question: '¿Cuándo se ejecuta el efecto declarado con useEffect(() => { cargarDatos(); }, []) con el array de dependencias vacío?',
      options: [
        'En cada renderizado del componente.',
        'Nunca, porque no tiene dependencias.',
        'Solo una vez cuando el componente se monta inicialmente en pantalla.',
        'Únicamente cuando el usuario pulsa un botón.'
      ],
      correctIndex: 2,
      explanation: 'Un array de dependencias vacío ([]) indica a React que el efecto no depende de ninguna prop ni estado reactivo, ejecutándose únicamente tras el montaje inicial del componente.'
    },
    {
      id: 'quiz-react-9',
      topicTag: 'Apartado 5: Reglas de los Hooks',
      difficulty: 'Intermedio',
      difficultyClass: 'diff-medio',
      question: '¿Cuál de los siguientes fragmentos viola las Reglas de los Hooks de React?',
      codeSnippet: `function PanelNotas({ mostrar }) {
  if (mostrar) {
    const [filtro, setFiltro] = useState("todas");
  }
  return <div />;
}`,
      options: [
        'Ninguno, es completamente válido llamar a useState dentro de un if.',
        'Viola la primera regla: los Hooks deben llamarse siempre en el nivel superior del componente, nunca dentro de condicionales ni bucles.',
        'Viola la sintaxis porque useState no acepta cadenas de texto.',
        'Solo falla si se usa Vite en producción.'
      ],
      correctIndex: 1,
      explanation: 'React asocia cada Hook a su posición en el orden de llamadas de cada render. Colocar un Hook dentro de un if altera ese orden y corrompe el estado interno del componente.'
    },
    {
      id: 'quiz-react-10',
      topicTag: 'Apartado 6: useEffect y API Pública JSON',
      difficulty: 'Examen FP',
      difficultyClass: 'diff-examen',
      question: '¿Por qué NO debemos escribir useEffect(async () => { await fetch(...); }, []) directamente?',
      options: [
        'Porque fetch() no funciona dentro de React.',
        'Porque una función async siempre devuelve una Promesa, mientras que useEffect espera que el valor de retorno sea undefined o una función de limpieza (cleanup).',
        'Porque Vite no soporta la palabra reservada await.',
        'Porque las peticiones HTTP deben hacerse siempre fuera de los componentes.'
      ],
      correctIndex: 1,
      explanation: 'El patrón correcto consiste en declarar una función async interna dentro del callback síncrono de useEffect e invocarla, devolviendo opcionalmente () => controller.abort() como función de limpieza.'
    },
    {
      id: 'quiz-react-11',
      topicTag: 'Apartado 7: Backend Proxy en Node.js',
      difficulty: 'Intermedio',
      difficultyClass: 'diff-medio',
      question: '¿Cuál es una ventaja fundamental de que nuestro Backend en Node.js haga las peticiones a la API externa en lugar de hacerlas directamente desde React?',
      options: [
        'Permite ocultar claves privadas (API Keys), controlar CORS, validar y adaptar el formato JSON antes de enviarlo al cliente.',
        'Evita tener que usar useEffect en React.',
        'Hace innecesario el uso de JSON.',
        'Permite que React acceda directamente al disco duro del servidor sin HTTP.'
      ],
      correctIndex: 0,
      explanation: 'Un backend intermedio en Node.js protege secretos (nunca expuestos en el navegador), evita bloqueos CORS hacia APIs de terceros y entrega al frontend un contrato JSON limpio y controlado.'
    },
    {
      id: 'quiz-react-12',
      topicTag: 'Apartado 8: Proxy de Vite',
      difficulty: 'Intermedio',
      difficultyClass: 'diff-medio',
      question: 'Al configurar server.proxy en vite.config.js redirigiendo "/api" a "http://localhost:3001", ¿qué conseguimos en el código de React?',
      options: [
        'Que Vite compile código Express dentro del navegador.',
        'Que React pueda hacer peticiones relativas como fetch("/api/notas") en desarrollo y Vite las reenvíe automáticamente al backend Node.js en el puerto 3001.',
        'Que ya no haga falta arrancar el servidor Node.js.',
        'Que JSONPlaceholder se descargue sin conexión.'
      ],
      correctIndex: 1,
      explanation: 'El proxy de desarrollo de Vite intercepta las rutas que coinciden con "/api" en localhost:5173 y las reenvía a localhost:3001, manteniendo el mismo origen en el navegador y evitando hardcodear el puerto.'
    }
  ],

  // =========================================================================
  // RETOS DE PROGRAMACIÓN GUIADA (4 RETOS DE LÓGICA REACT & BACKEND NODE)
  // =========================================================================
  challenges: [
    {
      id: 'react-ch1-estado-inmutable',
      title: 'Reto 1: Actualización Inmutable de Notas (Patrón useState / Reducer)',
      topicTag: 'Apartado 3 · Inmutabilidad del Estado',
      difficulty: 'Básico',
      type: 'function',
      functionName: 'actualizarNotasInmutable',
      instructions: `Implementa la función pura <code>actualizarNotasInmutable(notas, accion)</code> que replica las transiciones de estado de nuestra App de Notas en React <strong>sin mutar nunca el array original</strong>:
      <ul>
        <li>Si <code>accion.tipo === "AGREGAR"</code>: devuelve un nuevo array con <code>accion.nota</code> al principio (<code>[accion.nota, ...notas]</code>).</li>
        <li>Si <code>accion.tipo === "TOGGLE"</code>: devuelve un nuevo array invirtiendo <code>completada</code> únicamente en la nota cuyo <code>id === accion.id</code> (creando un nuevo objeto con spread).</li>
        <li>Si <code>accion.tipo === "ELIMINAR"</code>: devuelve un nuevo array excluyendo la nota con <code>id === accion.id</code>.</li>
        <li>Para cualquier otro tipo, devuelve el array <code>notas</code> sin cambios.</li>
      </ul>`,
      starterCode: `/**
 * Aplica una acción de forma estrictamente inmutable sobre la lista de notas.
 * @param {Array<{id: number, texto: string, completada: boolean}>} notas
 * @param {{tipo: string, nota?: object, id?: number}} accion
 */
function actualizarNotasInmutable(notas, accion) {
  // Escribe tu solución usando spread, map y filter (sin push ni splice):

}

// Prueba local:
const ejemplo = [{ id: 1, texto: "Instalar Vite", completada: false }];
console.log(actualizarNotasInmutable(ejemplo, { tipo: "TOGGLE", id: 1 }));`,
      hint: 'Usa un <code>switch (accion.tipo)</code>: para AGREGAR retorna <code>[accion.nota, ...notas]</code>, para TOGGLE usa <code>notas.map(n => n.id === accion.id ? { ...n, completada: !n.completada } : n)</code> y para ELIMINAR usa <code>notas.filter(n => n.id !== accion.id)</code>.',
      tests: [
        {
          name: 'AGREGAR inserta la nueva nota al inicio sin mutar el array original',
          testFn: `(fn) => {
            const orig = [{ id: 1, texto: "A", completada: false }];
            const res = fn(orig, { tipo: "AGREGAR", nota: { id: 2, texto: "B", completada: false } });
            return orig.length === 1 && res.length === 2 && res[0].id === 2 && res !== orig;
          }`,
          error: 'AGREGAR debe devolver un nuevo array con la nota nueva en la posición 0 sin modificar el original.'
        },
        {
          name: 'TOGGLE alterna completada sin mutar el objeto original',
          testFn: `(fn) => {
            const orig = [{ id: 1, texto: "A", completada: false }, { id: 2, texto: "B", completada: true }];
            const res = fn(orig, { tipo: "TOGGLE", id: 1 });
            return orig[0].completada === false && res[0].completada === true && res[1].completada === true && res[0] !== orig[0];
          }`,
          error: 'TOGGLE debe clonar el objeto afectado y alternar su propiedad completada sin mutar el original.'
        },
        {
          name: 'ELIMINAR retira la nota indicada manteniendo el array original intacto',
          testFn: `(fn) => {
            const orig = [{ id: 1, texto: "A", completada: false }, { id: 2, texto: "B", completada: true }];
            const res = fn(orig, { tipo: "ELIMINAR", id: 1 });
            return orig.length === 2 && res.length === 1 && res[0].id === 2;
          }`,
          error: 'ELIMINAR debe usar filter() para devolver un nuevo array sin la nota indicada.'
        }
      ]
    },

    {
      id: 'react-ch2-estado-derivado',
      title: 'Reto 2: Estado Derivado – Buscador y Filtro de Notas',
      topicTag: 'Apartado 4 · Estado Derivado y Filtros',
      difficulty: 'Intermedio',
      type: 'function',
      functionName: 'filtrarNotas',
      instructions: `Crea la función <code>filtrarNotas(notas, textoBusqueda, filtroEstado)</code> que calcula el estado derivado de notas visibles en <code>App.jsx</code>:
      <ul>
        <li><code>textoBusqueda</code>: filtra las notas cuyo <code>texto</code> contenga la subcadena buscada (ignorando mayúsculas/minúsculas y espacios laterales con <code>trim()</code>).</li>
        <li><code>filtroEstado</code> puede valer <code>"todas"</code>, <code>"pendientes"</code> (<code>completada === false</code>) o <code>"completadas"</code> (<code>completada === true</code>).</li>
        <li>Debe devolver un nuevo array con las notas que cumplan ambos criterios sin mutar el original.</li>
      </ul>`,
      starterCode: `function filtrarNotas(notas, textoBusqueda = "", filtroEstado = "todas") {
  // Escribe tu solución aquí:

}

const muestra = [
  { id: 1, texto: "Aprender Vite", completada: true },
  { id: 2, texto: "Practicar useEffect", completada: false }
];
console.log(filtrarNotas(muestra, "vite", "completadas"));`,
      hint: 'Normaliza la búsqueda con <code>const q = textoBusqueda.trim().toLowerCase();</code> y aplica <code>notas.filter(...)</code> comprobando <code>n.texto.toLowerCase().includes(q)</code> junto a la condición de <code>filtroEstado</code>.',
      tests: [
        {
          name: 'Filtra correctamente sin distinguir mayúsculas/minúsculas ni espacios laterales',
          testFn: `(fn) => {
            const data = [
              { id: 1, texto: "Configurar Vite", completada: true },
              { id: 2, texto: "Crear Backend Node", completada: false }
            ];
            const res = fn(data, "  VITE ", "todas");
            return res.length === 1 && res[0].id === 1;
          }`,
          error: 'La búsqueda debe ignorar mayúsculas/minúsculas y espacios al principio o final.'
        },
        {
          name: 'Combina filtroEstado "pendientes" y "completadas" correctamente',
          testFn: `(fn) => {
            const data = [
              { id: 1, texto: "Nota React 1", completada: true },
              { id: 2, texto: "Nota React 2", completada: false },
              { id: 3, texto: "Nota Node 3", completada: false }
            ];
            const pend = fn(data, "react", "pendientes");
            const comp = fn(data, "react", "completadas");
            return pend.length === 1 && pend[0].id === 2 && comp.length === 1 && comp[0].id === 1;
          }`,
          error: 'Debe filtrar simultáneamente por texto y por estado ("pendientes" o "completadas").'
        }
      ]
    },

    {
      id: 'react-ch3-transformar-api',
      title: 'Reto 3: Adaptador DTO del Backend Node (JSONPlaceholder → App Notas)',
      topicTag: 'Apartados 6 y 7 · Transformación de API JSON en Node.js',
      difficulty: 'Intermedio',
      type: 'function',
      functionName: 'adaptarTodosANotas',
      instructions: `En el Apartado 7, nuestro servidor <strong>Node.js</strong> recibe objetos de JSONPlaceholder con la forma <code>{ userId, id, title, completed }</code> y los adapta al contrato limpio que espera React. Implementa <code>adaptarTodosANotas(todosApi)</code>:
      <ul>
        <li>Si <code>todosApi</code> no es un array (<code>!Array.isArray(todosApi)</code>), devuelve un array vacío <code>[]</code>.</li>
        <li>Transforma cada objeto devolviendo un nuevo array de objetos con exactamente estas propiedades:
          <br><code>{ id: item.id, texto: item.title, completada: Boolean(item.completed), origen: "backend-node" }</code>.
        </li>
      </ul>`,
      starterCode: `function adaptarTodosANotas(todosApi) {
  // Escribe tu solución aquí:

}

console.log(adaptarTodosANotas([{ userId: 1, id: 10, title: "delectus aut autem", completed: false }]));`,
      hint: 'Usa Early Return <code>if (!Array.isArray(todosApi)) return [];</code> y luego <code>todosApi.map(item => ({ id: item.id, texto: item.title, completada: Boolean(item.completed), origen: "backend-node" }))</code>.',
      tests: [
        {
          name: 'Transforma correctamente los objetos de JSONPlaceholder al formato de la App de Notas',
          testFn: `(fn) => {
            const raw = [
              { userId: 1, id: 1, title: "delectus aut autem", completed: false },
              { userId: 1, id: 2, title: "quis ut nam facilis", completed: true }
            ];
            const res = fn(raw);
            return res.length === 2 &&
                   res[0].id === 1 && res[0].texto === "delectus aut autem" && res[0].completada === false && res[0].origen === "backend-node" &&
                   res[1].completada === true && !("userId" in res[0]);
          }`,
          error: 'Cada objeto adaptado debe tener exactamente id, texto, completada (booleano) y origen: "backend-node".'
        },
        {
          name: 'Devuelve un array vacío si recibe un valor que no es array',
          testFn: `(fn) => {
            const r1 = fn(null);
            const r2 = fn(undefined);
            return Array.isArray(r1) && r1.length === 0 && Array.isArray(r2) && r2.length === 0;
          }`,
          error: 'Si todosApi no es un array, debe retornar [].'
        }
      ]
    },

    {
      id: 'react-ch4-estadisticas-memo',
      title: 'Reto 4: Resumen Estadístico de Notas (Cálculo para useMemo)',
      topicTag: 'Apartado 5 · Cálculos Derivados y useMemo',
      difficulty: 'Básico',
      type: 'function',
      functionName: 'calcularResumenNotas',
      instructions: `Implementa la función <code>calcularResumenNotas(notas)</code> que encapsula el cálculo de estadísticas usado dentro de <code>useMemo</code> en nuestra App de Notas:
      <ul>
        <li>Devuelve un objeto con las propiedades: <code>total</code>, <code>completadas</code>, <code>pendientes</code> y <code>porcentajeCompletado</code> (entero redondeado con <code>Math.round</code>).</li>
        <li>Si el array <code>notas</code> está vacío, <code>porcentajeCompletado</code> debe ser <code>0</code> (evitando <code>NaN</code> por división entre cero).</li>
      </ul>`,
      starterCode: `function calcularResumenNotas(notas) {
  // Escribe tu solución aquí:

}

console.log(calcularResumenNotas([
  { id: 1, texto: "A", completada: true },
  { id: 2, texto: "B", completada: false },
  { id: 3, texto: "C", completada: true }
]));`,
      hint: 'Calcula <code>const completadas = notas.filter(n => n.completada).length;</code> y <code>const porcentajeCompletado = total === 0 ? 0 : Math.round((completadas / total) * 100);</code>.',
      tests: [
        {
          name: 'Calcula total, completadas, pendientes y porcentaje redondeado correctamente',
          testFn: `(fn) => {
            const res = fn([
              { id: 1, texto: "A", completada: true },
              { id: 2, texto: "B", completada: false },
              { id: 3, texto: "C", completada: true }
            ]);
            return res.total === 3 && res.completadas === 2 && res.pendientes === 1 && res.porcentajeCompletado === 67;
          }`,
          error: 'Para 2 completadas de 3 totales debe devolver { total: 3, completadas: 2, pendientes: 1, porcentajeCompletado: 67 }.'
        },
        {
          name: 'Controla el caso borde de lista vacía devolviendo 0 sin NaN',
          testFn: `(fn) => {
            const res = fn([]);
            return res.total === 0 && res.completadas === 0 && res.pendientes === 0 && res.porcentajeCompletado === 0;
          }`,
          error: 'Con un array vacío debe devolver todos los campos a 0 (sin NaN).'
        }
      ]
    }
  ]
};
