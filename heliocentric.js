/**
 * Heliocentric Calendar Engine (v2.0.0)
 * "Para todos los hombres, para todos los tiempos"
 * 365-day symmetrical calendar | Continuous Autumn Equinox TUH/HUT | Civil 365 Bridge | Solar Longitude Telemetry
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.Heliocentric = factory();
}(typeof self !== "undefined" ? self : this, function () {
  const EPOCH = Date.UTC(1793, 10, 17);
  const EPOCH_CIVIL365 = Date.UTC(2026, 0, 1);
  const LUNAR_REF = Date.UTC(2000, 0, 6, 18, 14, 0);
  const SYNODIC = 29.53058867;

  const MONTHS_HELIO = "I·Unario,II·Binario,III·Ternario,IV·Cuaternario,V·Quinario,VI·Senario,VII·Septenario,VIII·Octonario,IX·Nonario,X·Decenario,XI·Undecenario,XII·Duodenario,XIII·Péntada".split(",");
  const MONTHS_CIVIL = "Enero,Febrero,Marzo,Abril,Mayo,Junio,Julio,Agosto,Septiembre,Octubre,Noviembre,Diciembre,Péntada".split(",");
  const DAYS = "Primidi,Duodi,Tridi,Quartidi,Quintidi,Sextidi,Septidi,Octidi,Nonidi,Décadi".split(",");

  const _eqCache = {};

  function getAutumnEquinoxMeridian(gYr) {
    if (_eqCache[gYr]) return _eqCache[gYr];
    const VSOP_L0 = [[3341656, 4.6692568, 6283.07585], [34894, 4.6261, 12566.1517], [3497, 2.7441, 5753.3849], [3418, 2.8289, 3.5231], [3136, 3.6277, 77713.7715], [2676, 4.4181, 7860.4194], [2343, 6.1352, 3930.2097], [1324, 0.7425, 11506.7698], [1273, 2.0371, 529.691], [1199, 1.1096, 1577.3435]];
    const VSOP_L1 = [[206059, 2.678235, 6283.07585], [4303, 2.6351, 12566.1517], [425, 1.59, 3.523]];
    const VSOP_L2 = [[8720, 1.0721, 6283.0758], [309, 0.867, 12566.152]];
    const sunApparentLon = (jde) => {
      const tau = (jde - 2451545) / 365250, T = tau * 10;
      const sum = arr => arr.reduce((s, t) => s + t[0] * Math.cos(t[1] + t[2] * tau), 0);
      const L = (sum(VSOP_L0) + sum(VSOP_L1) * tau + sum(VSOP_L2) * tau * tau) / 1e8;
      let lonDeg = (L * 180 / Math.PI + 180) % 360;
      if (lonDeg < 0) lonDeg += 360;
      const om = (125.04452 - 1934.136261 * T) * Math.PI / 180;
      const Ls = (280.4665 + 36000.7698 * T) * Math.PI / 180;
      const dPsi = (-17.2 * Math.sin(om) - 1.32 * Math.sin(2 * Ls)) / 3600;
      return lonDeg + dPsi - 20.4898 / 3600;
    };
    const y0 = (gYr - 2000) / 1000;
    let jde = 2451810.21715 + 365242.01767 * y0 - 0.11575 * y0 * y0;
    for (let i = 0; i < 5; i++) jde -= (sunApparentLon(jde) - 180) / 0.98564736;
    const tCen = (gYr - 2000) / 100;
    const jdUt = jde - (63.86 + 33.45 * tCen + 32 * tCen * tCen) / 86400;
    const utFrac = ((jdUt + 0.5) % 1 + 1) % 1;
    let lonDeg = (0.5 - utFrac) * 360 - (7.42 / 60) * 15;
    lonDeg = ((lonDeg + 540) % 360) - 180;
    return (_eqCache[gYr] = { lonDeg, offsetSec: (lonDeg / 15) * 3600 });
  }

  function fromDate(date = new Date(), options = {}) {
    const dt = date instanceof Date ? date : new Date(date);
    const mode = options.mode === "civil365" ? "civil365" : "helio";
    const lon = typeof options.longitude === "number" ? Math.max(-180, Math.min(180, options.longitude)) : null;

    const utcMidnight = Date.UTC(dt.getUTCFullYear(), dt.getUTCMonth(), dt.getUTCDate());
    const hDays = Math.floor((utcMidnight - EPOCH) / 86400000);
    const helioYear = Math.floor(hDays / 365) + 1;
    const astroDoy = (((hDays % 365) + 365) % 365) + 1;

    const baseEpoch = mode === "civil365" ? EPOCH_CIVIL365 : EPOCH;
    const baseYear = mode === "civil365" ? 2026 : 1;
    const totalDays = Math.floor((utcMidnight - baseEpoch) / 86400000);
    const year = Math.floor(totalDays / 365) + baseYear;
    const rem = ((totalDays % 365) + 365) % 365;
    const dayOfYear = rem + 1;
    const monthIndex = Math.floor(rem / 30);
    const dayOfMonth = (rem % 30) + 1;
    const decade = Math.floor((dayOfMonth - 1) / 10) + 1;
    const mod = (dayOfMonth - 1) % 10;

    let dailyAdjSec = 57.329315 + 87.670685 * Math.cos(2 * Math.PI * (astroDoy - 105) / 365);
    const isCosmicLeap = ((helioYear % 62 === 0 && helioYear % 4340 !== 0) || helioYear % 125860 === 0);
    if (isCosmicLeap && monthIndex === 12 && dayOfMonth === 5) dailyAdjSec += 1;

    let workStatus = "WORK";
    if (monthIndex === 12) workStatus = "REST";
    else if (mode === "civil365") workStatus = (mod >= 1 && mod <= 3) ? "REST" : (mod === 7 ? "HALF_REST" : "WORK");
    else workStatus = (mod >= 7) ? "REST" : (mod === 3 ? "HALF_REST" : "WORK");

    const utcSec = dt.getUTCHours() * 3600 + dt.getUTCMinutes() * 60 + dt.getUTCSeconds() + dt.getUTCMilliseconds() / 1000;
    const secondDuration = (86400 + dailyAdjSec) / 86400;
    const uES = utcSec / secondDuration;

    // Interpolación continua del meridiano del equinoccio (cero saltos anuales)
    const rawDays = (dt.getTime() - EPOCH) / 86400000;
    const yFrac = (((rawDays % 365) + 365) % 365) / 365;
    const eqThis = getAutumnEquinoxMeridian(1792 + helioYear);
    const eqNext = getAutumnEquinoxMeridian(1793 + helioYear);
    let diffSec = eqNext.offsetSec - eqThis.offsetSec;
    if (diffSec > 43200) diffSec -= 86400;
    if (diffSec < -43200) diffSec += 86400;

    const smoothOffsetSec = eqThis.offsetSec + diffSec * yFrac;
    const equinoxLongitude = +((((smoothOffsetSec / 3600) * 15 + 540) % 360) - 180).toFixed(2);
    const tuhSec = ((uES + smoothOffsetSec) % 86400 + 86400) % 86400;

    const pad = n => String(Math.floor(n)).padStart(2, "0");
    const tuhTime = `${pad(tuhSec / 3600)}:${pad((tuhSec % 3600) / 60)}:${pad(tuhSec % 60)}`;

    // Telemetría solar por longitud geográfica (opcional)
    let solarTelemetry = null;
    if (lon !== null) {
      const locSolarSec = ((uES + (lon / 15) * 3600) % 86400 + 86400) % 86400;
      let deltaHours = (locSolarSec - tuhSec) / 3600;
      if (deltaHours > 12) deltaHours -= 24;
      if (deltaHours < -12) deltaHours += 24;
      const h = (locSolarSec / 3600) % 24;
      const phase = (h >= 5.5 && h < 8.5) ? "DAWN" : (h >= 8.5 && h < 16.5) ? "DAY" : (h >= 16.5 && h < 19.5) ? "DUSK" : "NIGHT";
      solarTelemetry = {
        longitude: lon,
        deltaHours: +deltaHours.toFixed(2),
        solarPhase: phase
      };
    }

    const ld = (dt.getTime() - LUNAR_REF) / 86400000;
    const anom = 2 * Math.PI * ((ld / 27.554551) % 1);
    const corr = (0.41 * Math.sin(anom) - 0.17 * Math.sin(2 * anom)) / SYNODIC;
    const phase = ((((ld / SYNODIC) % 1) + 1) % 1 + corr + 1) % 1;
    const moonIllumination = Math.round(50 * (1 - Math.cos(2 * Math.PI * phase)));
    const mNames = mode === "civil365" ? MONTHS_CIVIL : MONTHS_HELIO;

    return {
      mode, year, dayOfYear, monthIndex: monthIndex + 1, monthName: mNames[monthIndex],
      dayOfMonth, decade, dayName: DAYS[mod], workStatus, isCosmicLeap,
      dailyAdjSec: +dailyAdjSec.toFixed(4), secondDuration: +secondDuration.toFixed(6),
      tuhTime, equinoxLongitude, solarTelemetry,
      moonPhase: +phase.toFixed(4), moonIllumination,
      compactRadical: `${monthIndex + 1}.${dayOfMonth} • ${tuhTime} TUH`,
      formatted: `${DAYS[mod]}, Día ${dayOfMonth} de ${mNames[monthIndex]} • Año ${year} (${tuhTime} TUH)`
    };
  }

  return {
    version: "2.0.0",
    now: (options) => fromDate(new Date(), options),
    fromDate
  };
}));
