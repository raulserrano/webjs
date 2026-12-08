# <u>SOLUCIONARIO OFICIAL – PRUEBA FINAL EVALUABLE DWEC (RA2, RA3, RA4 y RA6)</u>

Cada solución respeta estrictamente la **progresión de Resultados de Aprendizaje**: ningún ejercicio utiliza recursos o estructuras de un RA posterior.

---

## 💳 Solución Ejercicio 1 (RA2) – “Simulador de Tarjeta Monedero”

> **Recursos utilizados (Exclusivos RA2):** Variables (`let`, `const`), bucle `while`, condicionales `if / else`, conversión y validación numérica (`Number()`, `isNaN()`), contadores, acumuladores, `prompt()`, `alert()` y `document.write()`.

```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Ejercicio 1 - RA2: Tarjeta Monedero</title>
</head>
<body>
  <script>
    const SALDO_INICIAL = 100;
    let saldoDisponible = SALDO_INICIAL;
    let comprasRealizadas = 0;
    let comprasRechazadas = 0;
    let totalGastado = 0;

    // Bucle principal: se repite mientras quede saldo positivo
    while (saldoDisponible > 0) {
      const entrada = prompt(
        "Saldo disponible: " + saldoDisponible + " €\n" +
        "Introduce el importe de la compra (o pulsa Cancelar para salir):"
      );

      // Si el usuario pulsa Cancelar (null), salimos del bucle
      if (entrada === null) {
        break;
      }

      const importe = Number(entrada);

      // Validación de entrada no numérica, vacía o menor/igual a 0
      if (entrada === "" || isNaN(importe) || importe <= 0) {
        alert("Error: Debes introducir un importe numérico mayor que 0.");
      } else if (importe > saldoDisponible) {
        // Supera el saldo disponible
        alert("Saldo insuficiente. Tu saldo actual es de " + saldoDisponible + " €.");
        comprasRechazadas++;
      } else {
        // Compra válida
        saldoDisponible = saldoDisponible - importe;
        totalGastado = totalGastado + importe;
        comprasRealizadas++;
      }
    }

    // Resumen final en el documento
    document.write("<h2>Resumen de la Tarjeta Monedero</h2>");
    document.write("<p>Compras realizadas con éxito: <strong>" + comprasRealizadas + "</strong></p>");
    document.write("<p>Compras rechazadas por falta de saldo: <strong>" + comprasRechazadas + "</strong></p>");
    document.write("<p>Importe total gastado: <strong>" + totalGastado + " €</strong></p>");
    document.write("<p>Saldo sobrante: <strong>" + saldoDisponible + " €</strong></p>");
  </script>
</body>
</html>
```

---

## 🔐 Solución Ejercicio 2 (RA3) – “Generador de Credenciales y Caducidad de Pase Temporal”

> **Recursos utilizados (RA2 + RA3):** Métodos de `String` (`indexOf()`, `substring()`, `trim()`, `toUpperCase()`, `toLowerCase()`, `length`), métodos de `Math` (`random()`, `floor()`, `sqrt()`) y objeto `Date` (`new Date()`, `getFullYear()`, `getTime()`). Sin arrays, sin funciones de usuario y sin DOM.

```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Ejercicio 2 - RA3: Generador de Credenciales</title>
</head>
<body>
  <script>
    // a) Solicitud de datos en formato "Nombre Apellido : AAAA"
    const entrada = prompt(
      "Introduce tus datos con el formato 'Nombre Apellido : AAAA'",
      "Carlos Mendoza : 1995"
    );

    if (entrada !== null) {
      const texto = entrada.trim();
      const posEspacio = texto.indexOf(" ");
      const posDosPuntos = texto.indexOf(":");

      if (posEspacio === -1 || posDosPuntos === -1) {
        alert("Formato incorrecto. Debe ser: Nombre Apellido : AAAA");
      } else {
        // b) Extracción y transformación con String
        const nombre = texto.substring(0, posEspacio).trim();
        const apellido = texto.substring(posEspacio + 1, posDosPuntos).trim();
        const anioTexto = texto.substring(posDosPuntos + 1).trim();

        const prefijoNombre = nombre.substring(0, 2).toUpperCase();
        const sufijoApellido = apellido.substring(apellido.length - 3).toLowerCase();
        const ultimosDigitosAnio = anioTexto.substring(anioTexto.length - 2);

        const alias = prefijoNombre + sufijoApellido + ultimosDigitosAnio;

        // c) Código aleatorio de 4 cifras (1000 a 9999) y raíz cuadrada con Math
        const codigoAleatorio = Math.floor(Math.random() * (9999 - 1000 + 1)) + 1000;
        const digitoControl = Math.floor(Math.sqrt(codigoAleatorio));
        const credencial = alias + "-" + codigoAleatorio + "/" + digitoControl;

        // d) Cálculo de vigencia y edad con Date
        const fechaActual = new Date();
        const anioActual = fechaActual.getFullYear();
        const finDeAnio = new Date(anioActual, 11, 31, 23, 59, 59);

        const diferenciaMs = finDeAnio.getTime() - fechaActual.getTime();
        const msPorDia = 1000 * 60 * 60 * 24;
        const diasRestantes = Math.floor(diferenciaMs / msPorDia);

        const anioNacimiento = Number(anioTexto);
        const edadEsteAnio = anioActual - anioNacimiento;

        // Salida en el documento
        document.write("<h2>Pase de Seguridad Temporal</h2>");
        document.write("<p>Empleado: <strong>" + nombre + " " + apellido + "</strong></p>");
        document.write("<p>Credencial generada: <strong>" + credencial + "</strong></p>");
        document.write("<p>Días completos de vigencia hasta fin de año: <strong>" + diasRestantes + " días</strong></p>");
        document.write("<p>Edad que cumple en " + anioActual + ": <strong>" + edadEsteAnio + " años</strong></p>");
      }
    }
  </script>
</body>
</html>
```

---

## 🛠️ Solución Ejercicio 3 (RA4) – Arrays, Funciones y Clases ES6

> **Recursos utilizados (RA2 + RA3 + RA4):** Arrays de objetos, definición de funciones, métodos funcionales de arrays (`filter`, `reduce`, `sort`, `find`, `push`) y Programación Orientada a Objetos con `class` y `constructor`. Salida íntegra por `console.log()` sin tocar el DOM.

```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Ejercicio 3 - RA4: Arrays, Funciones y Clases</title>
</head>
<body>
  <script>
    // =========================================================================
    // APARTADO 3.1 – MÉTODOS DE ARRAY Y FUNCIONES
    // =========================================================================
    const catalogoServicios = [
      { ref: "S01", concepto: "Cambio de aceite y filtros", coste: 85, prioritario: false },
      { ref: "S02", concepto: "Sustitución kit de embrague", coste: 420, prioritario: true },
      { ref: "S03", concepto: "Alineación y equilibrado", coste: 60, prioritario: false },
      { ref: "S04", concepto: "Reparación sistema de frenos", coste: 210, prioritario: true }
    ];

    // a) Coste total acumulado de los servicios prioritarios
    function calcularTotalPrioritarios(catalogo) {
      return catalogo
        .filter(servicio => servicio.prioritario === true)
        .reduce((acumulador, servicio) => acumulador + servicio.coste, 0);
    }

    // b) Servicios con coste <= importeMaximo ordenados de mayor a menor coste
    function filtrarYOrdenarPorImporte(catalogo, importeMaximo) {
      return catalogo
        .filter(servicio => servicio.coste <= importeMaximo)
        .sort((a, b) => b.coste - a.coste);
    }

    // c) Buscar servicio por referencia y devolver concepto + precio con IVA (21%)
    function consultarServicioConIva(catalogo, referencia) {
      const encontrado = catalogo.find(servicio => servicio.ref === referencia);
      if (!encontrado) {
        return "La referencia " + referencia + " no existe en el catálogo.";
      }
      const precioConIva = encontrado.coste * 1.21;
      return encontrado.concepto + " - Precio con IVA: " + precioConIva.toFixed(2) + " €";
    }

    console.log("=== PRUEBAS APARTADO 3.1: MÉTODOS DE ARRAY ===");
    console.log("a) Total servicios prioritarios:", calcularTotalPrioritarios(catalogoServicios) + " €");
    console.log("b) Servicios <= 250 € (orden descendente):", filtrarYOrdenarPorImporte(catalogoServicios, 250));
    console.log("c) Consulta ref S04:", consultarServicioConIva(catalogoServicios, "S04"));
    console.log("c) Consulta ref S99 (inexistente):", consultarServicioConIva(catalogoServicios, "S99"));


    // =========================================================================
    // APARTADO 3.2 – CLASE ES6: DepositoCombustible
    // =========================================================================
    class DepositoCombustible {
      constructor(identificacion, capacidadMaxima) {
        this.identificacion = identificacion;
        this.capacidadMaxima = capacidadMaxima;
        this.litrosActuales = 0;
        this.historial = [];
      }

      repostar(litros) {
        if (litros <= 0) {
          console.log("Error: La cantidad a repostar debe ser mayor que 0.");
          return;
        }
        if (this.litrosActuales + litros > this.capacidadMaxima) {
          console.log(
            "Aviso [" + this.identificacion + "]: No se pueden repostar " + litros +
            " L. Supera la capacidad máxima de " + this.capacidadMaxima + " L."
          );
          return;
        }
        this.litrosActuales += litros;
        this.historial.push("+" + litros + " litros");
        console.log("Repostaje correcto: +" + litros + " L.");
      }

      consumir(litros) {
        if (litros <= 0) {
          console.log("Error: La cantidad a consumir debe ser mayor que 0.");
          return;
        }
        if (litros > this.litrosActuales) {
          console.log(
            "Error [" + this.identificacion + "]: Combustible insuficiente para consumir " +
            litros + " L (Disponible: " + this.litrosActuales + " L)."
          );
          return;
        }
        this.litrosActuales -= litros;
        this.historial.push("-" + litros + " litros");
        console.log("Consumo registrado: -" + litros + " L.");
      }

      mostrarEstado() {
        const porcentaje = ((this.litrosActuales / this.capacidadMaxima) * 100).toFixed(1);
        console.log(
          "Estado [" + this.identificacion + "]: " +
          this.litrosActuales + "/" + this.capacidadMaxima + " L (" + porcentaje + "%)"
        );
        console.log("Historial de operaciones:", this.historial);
      }
    }

    console.log("\n=== PRUEBAS APARTADO 3.2: CLASE DepositoCombustible ===");
    const generadorPrincipal = new DepositoCombustible("GEN-NORTE-01", 500);
    generadorPrincipal.repostar(300);
    generadorPrincipal.repostar(250); // Supera los 500 L (rechazado)
    generadorPrincipal.repostar(150); // Llega a 450 L
    generadorPrincipal.consumir(500); // Supera los 450 L disponibles (rechazado)
    generadorPrincipal.consumir(120); // Quedan 330 L
    generadorPrincipal.mostrarEstado();
  </script>
</body>
</html>
```

---

## 🖥️ Solución Ejercicio 4 (RA6) – “Tablero Interactivo de Incidencias Técnicas”

> **Recursos utilizados (RA6 – DOM y Eventos):** Documento con `<body>` vacío, creación dinámica de elementos (`document.createElement`, `appendChild`), recorrido genérico de propiedades de objetos (`for...in` / `Object.keys`), modificación de estilos y propiedades (`style`, `textContent`, `disabled`), borrado de nodos (`remove()`) y captura de eventos con `addEventListener("click", ...)`.

```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Ejercicio 4 - RA6: Tablero de Incidencias</title>
</head>
<body>
  <script>
    const incidencias = [
      { codigo: "INC-01", ubicacion: "Aula 204", dispositivo: "Proyector láser", urgencia: "Alta" },
      { codigo: "INC-02", ubicacion: "Taller Redes", dispositivo: "Switch Rack 2", urgencia: "Media" },
      { codigo: "INC-03", ubicacion: "Biblioteca", dispositivo: "Impresora 3D", urgencia: "Alta" },
      { codigo: "INC-04", ubicacion: "Secretaría", dispositivo: "Escáner documental", urgencia: "Baja" }
    ];

    // a) Creación dinámica de la cabecera de botones y del contenedor en el body vacío
    const cabeceraControles = document.createElement("div");

    const btnTodas = document.createElement("button");
    btnTodas.id = "btnTodas";
    btnTodas.textContent = "Ver Todas";

    const btnUrgentes = document.createElement("button");
    btnUrgentes.id = "btnUrgentes";
    btnUrgentes.textContent = "Solo Urgencia Alta";
    btnUrgentes.style.marginLeft = "8px";

    cabeceraControles.appendChild(btnTodas);
    cabeceraControles.appendChild(btnUrgentes);
    document.body.appendChild(cabeceraControles);

    const contenedorTarjetas = document.createElement("div");
    contenedorTarjetas.id = "contenedorTarjetas";
    contenedorTarjetas.style.marginTop = "16px";
    document.body.appendChild(contenedorTarjetas);

    // Función auxiliar que renderiza dinámicamente la lista de incidencias recibida
    function renderizarTarjetas(listaIncidencias) {
      // Vaciamos el contenedor para no duplicar tarjetas
      contenedorTarjetas.innerHTML = "";

      for (const incidencia of listaIncidencias) {
        const tarjeta = document.createElement("div");
        tarjeta.style.border = "1px solid #333";
        tarjeta.style.padding = "12px";
        tarjeta.style.marginBottom = "10px";
        tarjeta.style.borderRadius = "6px";

        let primerParrafo = null;

        // c) Recorrido genérico de las propiedades del objeto
        for (const propiedad in incidencia) {
          const parrafo = document.createElement("p");
          parrafo.style.margin = "4px 0";
          parrafo.textContent = propiedad.toUpperCase() + ": " + incidencia[propiedad];

          if (primerParrafo === null) {
            primerParrafo = parrafo;
          }
          tarjeta.appendChild(parrafo);
        }

        // Botón "Solucionada"
        const btnSolucionada = document.createElement("button");
        btnSolucionada.textContent = "Solucionada";
        btnSolucionada.addEventListener("click", function () {
          tarjeta.style.backgroundColor = "#d4edda";
          if (primerParrafo !== null) {
            primerParrafo.textContent = primerParrafo.textContent + " [RESUELTA]";
          }
          btnSolucionada.disabled = true;
        });

        // Botón "Archivar" (elimina la tarjeta del DOM)
        const btnArchivar = document.createElement("button");
        btnArchivar.textContent = "Archivar";
        btnArchivar.style.marginLeft = "8px";
        btnArchivar.addEventListener("click", function () {
          tarjeta.remove();
        });

        tarjeta.appendChild(btnSolucionada);
        tarjeta.appendChild(btnArchivar);
        contenedorTarjetas.appendChild(tarjeta);
      }
    }

    // b) Eventos click en los dos botones superiores
    btnTodas.addEventListener("click", function () {
      renderizarTarjetas(incidencias);
    });

    btnUrgentes.addEventListener("click", function () {
      const soloAltas = incidencias.filter(item => item.urgencia === "Alta");
      renderizarTarjetas(soloAltas);
    });
  </script>
</body>
</html>
```
