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
  const VSOP_L0=[[3341656,4.6692568,6283.07585],[34894,4.6261,12566.1517],[3497,2.7441,5753.3849],[3418,2.8289,3.5231],[3136,3.6277,77713.7715],[2676,4.4181,7860.4194],[2343,6.1352,3930.2097],[1324,0.7425,11506.7698],[1273,2.0371,529.691],[1199,1.1096,1577.3435],[990,5.233,5884.927],[902,2.045,26.298],[857,3.508,398.149],[780,1.179,5223.694],[753,2.533,5507.553],[505,4.583,18849.228],[492,4.205,775.523],[357,2.92,0.067],[317,5.849,11790.629],[284,1.899,796.298],[271,0.315,10977.079],[243,0.345,5486.778],[206,4.806,2544.314],[205,1.869,5573.143],[202,2.458,6069.777],[156,0.833,213.299],[132,3.411,2942.463],[126,1.083,20.775],[115,0.645,0.98],[103,0.636,4694.003],[102,0.976,15720.839],[102,4.267,7.114],[99,6.21,2146.17],[98,0.68,155.42],[86,5.98,161000.69],[85,1.3,6275.96],[85,3.67,71430.7],[80,1.81,17260.15],[79,3.04,12036.46],[75,1.76,5088.63],[74,3.5,3154.69],[74,4.68,801.82],[70,0.83,9437.76],[62,3.98,8827.39],[61,1.82,7084.9],[57,2.78,6286.6],[56,4.39,14143.5],[56,3.47,6279.55],[52,0.19,12139.55],[52,1.33,1748.02],[51,0.28,5856.48],[49,0.49,1194.45],[41,5.37,8429.24],[41,2.4,19651.05],[39,6.17,10447.39],[37,6.04,10213.29],[37,2.57,1059.38],[36,1.71,2352.87],[36,1.78,6812.77]];
  const VSOP_L1=[[206059,2.678235,6283.07585],[4303,2.6351,12566.1517],[425,1.59,3.523],[119,5.796,26.298],[109,2.966,1577.344],[93,2.59,18849.23],[72,1.14,529.69],[68,1.87,398.15],[67,4.41,5507.55],[59,2.89,5223.69],[56,2.17,155.42],[45,0.4,796.3],[36,0.47,775.52],[29,2.65,7.11],[21,5.34,0.98],[19,1.85,5486.78],[19,4.97,213.3],[17,2.99,6275.96],[16,0.03,2544.31]];
  const VSOP_L2=[[8720,1.0721,6283.0758],[309,0.867,12566.152],[27,0.05,3.52],[16,5.19,26.3],[16,3.68,155.42]];
  const VSOP_L3=[[289,5.844,6283.076],[17,5.49,12566.15]];
  function sunState(jde){
    const tau=(jde-2451545)/365250,T=tau*10;
    const sum=arr=>arr.reduce((s,t)=>s+t[0]*Math.cos(t[1]+t[2]*tau),0);
    let L=(sum(VSOP_L0)+sum(VSOP_L1)*tau+sum(VSOP_L2)*tau*tau+sum(VSOP_L3)*tau*tau*tau)/1e8;
    let lonDeg=(L*180/Math.PI+180)%360;if(lonDeg<0)lonDeg+=360;
    const om=(125.04452-1934.136261*T)*Math.PI/180;
    const Ls=(280.4665+36000.7698*T)*Math.PI/180;
    const Lm=(218.3165+481267.8813*T)*Math.PI/180;
    const dPsi=(-17.2*Math.sin(om)-1.32*Math.sin(2*Ls)-0.23*Math.sin(2*Lm)+0.21*Math.sin(2*om))/3600;
    const dEps=(9.2*Math.cos(om)+0.57*Math.cos(2*Ls)+0.1*Math.cos(2*Lm)-0.09*Math.cos(2*om))/3600;
    const aberr=-20.4898/3600;
    return { appLon: lonDeg+dPsi+aberr, dPsi, dEps, tau, T };
  }
  const y0=(gYr-2000)/1000;
  let jde=2451810.21715+365242.01767*y0-0.11575*y0*y0+0.00337*y0*y0*y0+0.00078*y0*y0*y0*y0;
  let st;
  for(let i=0;i<6;i++){
    st=sunState(jde);
    jde-=(st.appLon-180)/0.98564736;
  }
  st=sunState(jde);
  const { tau, T, dPsi, dEps } = st;
  const eps0=(23.43929111-(46.8150*T+0.00059*T*T-0.001813*T*T*T)/3600);
  const epsRad=(eps0+dEps)*Math.PI/180;
  const lamRad=st.appLon*Math.PI/180;
  let alphaDeg=Math.atan2(Math.cos(epsRad)*Math.sin(lamRad),Math.cos(lamRad))*180/Math.PI;
  alphaDeg=(alphaDeg%360+360)%360;
  let L0=(280.4664567+360007.6982779*tau+0.03032028*tau*tau+(tau*tau*tau)/49931-(tau*tau*tau*tau)/15300-(tau*tau*tau*tau*tau)/2000000)%360;
  if(L0<0)L0+=360;
  let dEot=L0-0.0057183-alphaDeg+dPsi*Math.cos(epsRad);
  dEot=((dEot+540)%360)-180;
  const eotMin=4*dEot;

  const tCen=(gYr-2000)/100;
  const deltaT=63.86+33.45*tCen+32*tCen*tCen;
  const jdUt=jde-deltaT/86400;
  const utFrac=((jdUt+0.5)%1+1)%1;
  let lonDeg=(0.5-utFrac)*360-(eotMin/60)*15;
  lonDeg=((lonDeg+540)%360)-180;
  return _eqCache[gYr] = { lonDeg: lonDeg, offsetSec: (lonDeg / 15) * 3600 };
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
