C/Carlos III, 3 30201 CARTAGENA TEL: 968 321301 <u>30019702@murciaeduca.es</u> ENSEÑANZAS **Región de** <u>www.cifpcarlos3.es</u> COFINANCIADAS POR FONDO SOCIAL **Murcia** EUROPEO

# <u>PRUEBA FINAL EVALUABLE – DWEC (RA2, RA3, RA4 y RA6)</u>

**Nombre:** ___________________________ **DNI:** ___________________________

> **Instrucciones generales:**
> - El examen consta de **4 ejercicios independientes** (uno por cada Resultado de Aprendizaje: **RA2, RA3, RA4 y RA6**).
> - **Progresión estricta de recursos:** Para resolver cada ejercicio únicamente se deben emplear los recursos de JavaScript correspondientes a ese Resultado de Aprendizaje y los anteriores, sin utilizar nunca herramientas de un RA posterior.

---

## 💳 Ejercicio 1 (RA2) – Control de flujo, bucles y validación: “Simulador de Tarjeta Monedero”

Crea un documento HTML con un script que simule los pagos con una tarjeta monedero que parte con un **saldo inicial fijo de 100 €**, utilizando únicamente variables simples, condicionales, bucles y cuadros de diálogo (**recursos exclusivos de RA2**):

a) Mientras quede saldo disponible en la tarjeta (saldo mayor que `0`), solicita al usuario mediante `prompt()` el importe de cada compra que desea realizar. El programa también terminará si el usuario pulsa **Cancelar**.  
b) Si el usuario introduce un valor que **no sea numérico** o sea **menor o igual a 0**, muestra un mensaje de error con `alert()` y no descuentes nada del saldo.  
c) Si el importe introducido es válido:
- Comprueba si **supera el saldo disponible** en ese momento. Si lo supera, muestra un aviso indicando *"Saldo insuficiente"* y contabiliza la operación como rechazada (sin descontar el importe).
- Si hay saldo suficiente, resta el importe del saldo disponible y contabiliza la compra como realizada.

d) Al finalizar el programa (porque el saldo haya llegado a `0` o porque el usuario haya cancelado), muestra en el documento (`document.write()`):
- El **número de compras realizadas** con éxito.
- El **número de compras rechazadas** por superar el saldo disponible.
- El **importe total gastado** y el **saldo sobrante** en la tarjeta.

---

## 🔐 Ejercicio 2 (RA3) – Objetos predefinidos (`String`, `Math` y `Date`): “Generador de Credenciales y Caducidad de Pase Temporal”

Crea un documento HTML que genere un identificador corporativo y calcule los días de vigencia de un pase de seguridad a partir de los datos de un empleado, usando únicamente los objetos nativos `String`, `Math` y `Date` junto con estructuras básicas de RA2 (**sin utilizar arrays, funciones propias ni DOM**):

a) Solicita al usuario en un único `prompt()` su nombre, primer apellido y año de nacimiento con el formato exacto:  
`Nombre Apellido : AAAA`  
*(Ejemplo: `"Carlos Mendoza : 1995"`)*

b) **Extracción y transformación con `String`**:
- Localiza la posición del espacio y de los dos puntos `":"` utilizando métodos de `String` (`indexOf()`, `substring()`, `trim()`).
- Construye un alias formado por: las **2 primeras letras del nombre en mayúsculas**, seguidas de las **3 últimas letras del apellido en minúsculas**, y los **2 últimos dígitos del año de nacimiento** (en el ejemplo anterior resultaría `"CAoza95"`).

c) **Código de verificación con `Math`**:
- Genera un código de seguridad aleatorio de **4 cifras** (un número entero entre `1000` y `9999`, ambos incluidos) utilizando `Math.random()` y `Math.floor()`.
- Calcula también la **raíz cuadrada entera** (redondeada hacia abajo) de ese código aleatorio como dígito de control.
- Muestra la credencial completa generada con el formato: `ALIAS-CODIGO/CONTROL` *(Ejemplo: `"CAoza95-4821/69"`)*.

d) **Cálculo de vigencia con `Date`**:
- Obtén la fecha y hora actual del sistema (`new Date()`).
- Crea otro objeto `Date` que represente el **31 de diciembre del año actual** a las 23:59:59.
- Calcula a partir de la diferencia en milisegundos entre ambas fechas **cuántos días completos restan** hasta que finalice el año para que caduque la credencial, y muestra además qué edad cumple el empleado en el año actual.

---

## 🛠️ Ejercicio 3 (RA4) – Arrays, Funciones y Clases ES6

Crea un documento HTML con un script que resuelva los dos apartados siguientes de forma independiente, mostrando todos los resultados por **consola (`console.log`)** (**sin utilizar manipulación del DOM ni eventos de RA6**):

### Apartado 3.1 – Métodos de Array y Funciones: “Catálogo de Reparaciones del Taller”
Declara el siguiente array de objetos con los servicios de un taller mecánico:

```javascript
const catalogoServicios = [
  { ref: "S01", concepto: "Cambio de aceite y filtros", coste: 85, prioritario: false },
  { ref: "S02", concepto: "Sustitución kit de embrague", coste: 420, prioritario: true },
  { ref: "S03", concepto: "Alineación y equilibrado", coste: 60, prioritario: false },
  { ref: "S04", concepto: "Reparación sistema de frenos", coste: 210, prioritario: true }
];
```

Programa las siguientes funciones apoyándote en los métodos de arrays (`filter`, `find`, `sort`, `reduce`) y muestra sus resultados por consola:
a) Una función que reciba el catálogo y calcule el **coste total acumulado** que supondría realizar únicamente los servicios que son **prioritarios** (`prioritario: true`).  
b) Una función que reciba el catálogo y un **importe máximo**, y devuelva un nuevo array con los servicios cuyo `coste` sea **menor o igual** a dicho importe, **ordenados de mayor a menor coste (descendente)**.  
c) Una función que reciba el catálogo y una referencia (`ref`), busque el servicio correspondiente y devuelva su `concepto` junto con su precio con IVA (21% añadido), o indique si la referencia no existe.

### Apartado 3.2 – Programación Orientada a Objetos: Clase `DepositoCombustible`
De forma independiente al apartado anterior, define una clase `DepositoCombustible` para controlar el repostaje y consumo de un generador industrial:
a) Su `constructor` debe recibir la `identificacion` del depósito y su `capacidadMaxima` en litros, inicializando la cantidad actual de litros (`litrosActuales`) a `0` y un historial interno (array) para registrar las operaciones realizadas.  
b) Un método `repostar(litros)` que:
- Valide que la cantidad a repostar sea mayor que `0`.
- No permita realizar el repostaje si al sumar `litros` a `litrosActuales` se supera la `capacidadMaxima` del depósito (mostrando un aviso por consola).
- Si cabe, incremente `litrosActuales` y guarde en el historial el registro `"+X litros"`.
c) Un método `consumir(litros)` que:
- Compruebe si hay suficientes `litrosActuales` disponibles en el depósito. Si no hay suficientes, muestre un error sin restar combustible.
- Si hay suficiente combustible, lo reste de `litrosActuales` y guarde en el historial `"-X litros"`.
d) Un método `mostrarEstado()` que imprima por consola los litros actuales, el porcentaje de llenado del depósito y el listado del historial de operaciones.

Instancia un objeto de la clase `DepositoCombustible`, realiza varias pruebas de repostaje y consumo (incluyendo intentos que superen la capacidad máxima o el combustible disponible) y muestra su estado por consola.

---

## 🖥️ Ejercicio 4 (RA6) – Manipulación del DOM y Eventos: “Tablero Interactivo de Incidencias Técnicas”

Crea un documento HTML inicialmente vacío (únicamente con `<head>` y `<body>`, sin etiquetas escritas manualmente dentro del `<body>`) y un script que construya una interfaz interactiva de tarjetas a partir del siguiente array de datos:

```javascript
const incidencias = [
  { codigo: "INC-01", ubicacion: "Aula 204", dispositivo: "Proyector láser", urgencia: "Alta" },
  { codigo: "INC-02", ubicacion: "Taller Redes", dispositivo: "Switch Rack 2", urgencia: "Media" },
  { codigo: "INC-03", ubicacion: "Biblioteca", dispositivo: "Impresora 3D", urgencia: "Alta" },
  { codigo: "INC-04", ubicacion: "Secretaría", dispositivo: "Escáner documental", urgencia: "Baja" }
];
```

El script deberá realizar las siguientes tareas utilizando los métodos del estándar **DOM y eventos**:

a) Al cargarse la página, creará dinámicamente en el `<body>`:
- Una cabecera con dos botones: uno con texto `"Ver Todas"` (`id="btnTodas"`) y otro con texto `"Solo Urgencia Alta"` (`id="btnUrgentes"`).
- Un contenedor `<div id="contenedorTarjetas"></div>` donde se mostrarán las fichas.

b) Al hacer clic en cualquiera de los dos botones superiores:
- Se vaciará el contenido previo de `#contenedorTarjetas` para no duplicar elementos.
- Se generará una **tarjeta (`<div>`)** por cada objeto del array que corresponda al botón pulsado (todas las incidencias si se pulsó `"Ver Todas"`, o solo aquellas con `urgencia === "Alta"` si se pulsó `"Solo Urgencia Alta"`).

c) Cada tarjeta generada dinámicamente deberá:
- Recorrer de forma genérica todas las propiedades del objeto (`codigo`, `ubicacion`, `dispositivo`, `urgencia`) y crear un párrafo `<p>` por cada propiedad mostrando `"PROPIEDAD: valor"`.
- Incluir un botón `"Solucionada"` que, al hacer clic sobre él, cambie el color de fondo de esa tarjeta a verde claro (`style.backgroundColor`), añada el texto `"[RESUELTA]"` al primer párrafo de la tarjeta y deshabilite dicho botón (`disabled = true`).
- Incluir un segundo botón `"Archivar"` que, al hacer clic sobre él, **elimine por completo esa tarjeta del árbol DOM**.
