# ☀️ Calendario Heliocéntrico • 365 (Heliocentric Calendar)

> **“Para todos los hombres, para todos los tiempos.”**  
> **Un único pulso mundial (TUH), simetría pura de 365 días sin años bisiestos y coordinación solar directa por longitud geográfica.**

🌐 **Aplicación en Vivo (Live PWA):** [https://kautrs.github.io/calendario-heliocentrico/](https://kautrs.github.io/calendario-heliocentrico/)


---

### 🖼️ Widget Incrustable y Escritorio (Offline)

* **Para escritorio (Windows/Mac/Linux):** Abre [widget.html](https://github.io) en Chrome o Edge y presiona **Instalar aplicación** en la barra de direcciones para fijarlo como una ventanita flotante sin conexión.
* **Para incrustar en blogs, webs u OBS Studio:** Copia y pega este código:

```html
<iframe src="https://kautrs.github.io/calendario-heliocentrico/widget.html" width="260" height="110" style="border:none;border-radius:16px;overflow:hidden" allowtransparency="true"></iframe>
```
👉 **[Probar el Widget en vivo aquí](https://kautrs.github.io/calendario-heliocentrico/widget.html)**


---

## 🌌 Manifiesto: El Fin de la Fragmentación Temporal

En la era de la interconexión planetaria, los 24 husos horarios políticos, los cambios de horario de verano y los meses irregulares (`28, 30, 31`) son reliquias administrativas que fragmentan la coordinación humana y digital.

El **Calendario Heliocéntrico** propone una reforma ontológica y utilitaria completa:
1. **Un solo reloj para toda la Tierra (`TUH`):** Todos los seres humanos, servidores, mercados y transportes comparten exactamente la misma hora al mismo instante.
2. **Cero imperialismo geográfico:** El meridiano cero no pertenece a Greenwich ni a ningún gobierno; se calcula astronómicamente (mediante teoría planetaria **VSOP87**) a partir del instante físico real del **Equinoccio de Otoño**, interpolado de forma continua día a día sin saltos.
3. **Simetría absoluta sin bisiestos:** El año dura siempre **365 días exactos**, absorbiendo la excentricidad orbital de Kepler mediante **segundos elásticos continuos**.

---

## 🏛️ La Síntesis Dialéctica

* **Tesis (Calendario Egipcio):** Logró la simetría matemática perfecta (12 meses de 30 días + 5 días adicionales = 365), pero se desfasaba de las estaciones al carecer de ajuste solar (*Annus Vagus*).
* **Antítesis (Juliano, Gregoriano y Revolucionario):** Anclaron las estaciones rompiendo la simetría interna y añadiendo años bisiestos arbitrarios; el intento decimal de 1793 colapsó al imponer semanas agotadoras de 9 días de trabajo por apenas 1 de descanso.
* **Síntesis (Calendario Heliocéntrico):** Traslada el ajuste astronómico del calendario al reloj, conservando 365 días simétricos, segundos elásticos continuos y un ritmo laboral humano y sostenible.

---

## 🔥 El Modo Radical y la Coordinación Planetaria (`Δ` + Longitud)

¿Cómo saber si es de día o de noche en Tokio o Madrid cuando todo el planeta marca la misma hora **TUH**?
El **Modo Radical** transforma la interfaz en una **consola de telemetría orbital** y un **tablero de terminal aérea de 360°**:

* **Reloj Universal (`TUH`) + Fase Fina:** Muestra la hora planetaria unificada junto con la fase residual exacta (`±30s` máx.) respecto al minuto solar local.
* **Telemetría de Desfase Solar (`Δ`):** Cada ubicación conoce su desplazamiento solar (`-12h` a `+12h`) respecto al meridiano del equinoccio, representado visualmente mediante un **arco solar** y un **degradado continuo de color HSL** (de blanco en `0h`, pasando por verde, amarillo y ámbar, hasta rojo intenso en la antípoda `±12h`).
* **Tablero Global de 360° con Códigos IATA:** Incluye un anillo de 36 puntos alrededor del mundo cada ~10° de longitud y un buscador offline instantáneo de ~100 ciudades (`MTY`, `MAD`, `NRT`, `JFK`, `CAI`, `SYD`) con estado de luz solar en tiempo real (**🌅 Amanecer**, **☀️ Día**, **🌇 Tarde**, **🌙 Noche**).

---

## ⚙️ Arquitectura del Sistema

* **Estructura Anual (365d):** 12 meses simétricos de 30 días (`I·Unario` a `XII·Duodenario`) + 1 **Péntada** festiva de 5 días.
* **Modo Puente (`Civil 365`):** Permite deslizar la tarjeta principal para alternar entre el año heliocéntrico histórico (`Época 1793`) y un calendario civil simétrico de 365 días (`Época 2026`, con meses de Enero a Diciembre de 30 días + Péntada), facilitando la adopción comercial y contable inmediata.
* **Ritmo de la Década (10d):** `3 días de trabajo` + `½ pausa ámbar (Quartidi)` + `3 días de trabajo` + `3 días de descanso`.
* **Cronometría de Kepler y Saltos Seculares:** Curva elástica continua (`+145 s/día` en el Perihelio, `-30.34 s/día` en el Afelio) y micro-saltos seculares de `+1.00 s` cada 62 años (omitido cada 4,340 y restablecido cada 125,860 años).

---

## 📱 Características de la Aplicación (PWA Offline)

* **Instalable y Persistente:** Funciona 100% sin internet y guarda automáticamente en memoria (`localStorage`) el idioma, el modo de calendario, el Modo Radical, la ciudad seleccionada y el pulso sonoro.
* **Pulso Acústico Dual:** Latido cronométrico sincronizado con el segundo elástico local o con el pulso universal **TUH**.
* **Planetario y Carta Orbital 9:16:** Órbita terrestre en vivo, globo terráqueo con terminador día/noche, fases lunares con detección de eventos (Superluna, Luna Azul, Luna de Sangre) y generador de tarjetas descargables.
* **Exportador `.ics`:** Agenda eventos recurrentes de 365 días en cualquier calendario sin que se desfasen por años bisiestos.

---

## 🧩 Uso para Desarrolladores (`heliocentric.js` v2.0.0)

Integra el motor astronómico y el Tiempo Universal Heliocéntrico en cualquier aplicación web o Node.js:

```html
<script src="https://kautrs.github.io/calendario-heliocentrico/heliocentric.js"></script>
<script>
  // Consultar el instante actual con telemetría solar para Monterrey (-100.3°)
  const ahora = Heliocentric.now({ longitude: -100.3 });

  console.log(ahora.tuhTime);          // Hora Universal Heliocéntrica (interpolación continua)
  console.log(ahora.compactRadical);   // Ej. "11.30 • 02:11:00 TUH"
  console.log(ahora.solarTelemetry);   // { longitude: -100.3, deltaHours: 3.7, solarPhase: "NIGHT" }
  console.log(ahora.workStatus);       // "WORK", "HALF_REST" o "REST"

  // Consultar en modo puente Civil 365
  const civil365 = Heliocentric.now({ mode: "civil365" });
  console.log(civil365.formatted);
</script>
```
