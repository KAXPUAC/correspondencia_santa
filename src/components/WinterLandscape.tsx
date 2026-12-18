import type { TemaPoloNorte } from "@/components/FairyLightsHeader";

interface Star {
  id: number;
  top: string;
  left: string;
  size: number;
  delay: string;
  duration: string;
}

const STARS: Star[] = [
  { id: 1, top: "6%", left: "10%", size: 2, delay: "0s", duration: "4.2s" },
  { id: 2, top: "12%", left: "19%", size: 3, delay: "1.1s", duration: "5.1s" },
  { id: 3, top: "8%", left: "29%", size: 2, delay: "2.3s", duration: "3.8s" },
  { id: 4, top: "17%", left: "38%", size: 2.5, delay: "0.7s", duration: "4.7s" },
  { id: 5, top: "5%", left: "48%", size: 2, delay: "1.9s", duration: "4.4s" },
  { id: 6, top: "14%", left: "57%", size: 3, delay: "0.4s", duration: "5.4s" },
  { id: 7, top: "9%", left: "68%", size: 2, delay: "2.8s", duration: "4.1s" },
  { id: 8, top: "19%", left: "77%", size: 2.5, delay: "1.5s", duration: "4.9s" },
  { id: 9, top: "7%", left: "89%", size: 3, delay: "0.9s", duration: "3.9s" },
  { id: 10, top: "24%", left: "14%", size: 2, delay: "2.1s", duration: "4.6s" },
  { id: 11, top: "28%", left: "26%", size: 2, delay: "0.5s", duration: "5.2s" },
  { id: 12, top: "22%", left: "46%", size: 2.5, delay: "1.7s", duration: "4.3s" },
  { id: 13, top: "26%", left: "63%", size: 2, delay: "2.6s", duration: "4.8s" },
  { id: 14, top: "30%", left: "84%", size: 2.5, delay: "1.2s", duration: "5.0s" },
  { id: 15, top: "15%", left: "94%", size: 2, delay: "0.3s", duration: "4.0s" },
  { id: 16, top: "34%", left: "7%", size: 2, delay: "1.8s", duration: "4.5s" },
  { id: 17, top: "36%", left: "52%", size: 1.8, delay: "2.4s", duration: "5.3s" },
  { id: 18, top: "32%", left: "73%", size: 2, delay: "0.8s", duration: "4.1s" },
];

const SHOOTING_STARS = [
  { id: 1, top: "11%", left: "78%", delay: "1s", duration: "8.5s" },
  { id: 2, top: "18%", left: "46%", delay: "4.8s", duration: "10.5s" },
  { id: 3, top: "9%", left: "92%", delay: "8.2s", duration: "12s" },
];

/**
 * Paisaje navideño atmosférico en crepúsculo invernal suave.
 * Incluye cielo estrellado, aurora boreal tenue, estrellas fugaces,
 * montañas nevadas, pinos, cabañas con ventanas cálidas y renos.
 */
export function WinterLandscape({ tema = "night" }: { tema?: TemaPoloNorte }) {
  const isDay = tema === "day";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Degradado base de crepúsculo invernal o mañana polar */}
      <div
        className="absolute inset-0 transition-all duration-700"
        style={{
          background: isDay
            ? "linear-gradient(180deg, #9ec5e6 0%, #c8e1f5 38%, #efe5d5 76%, #f5ebda 100%)"
            : "linear-gradient(180deg, #091122 0%, #12213d 34%, #1d3257 68%, #28426c 100%)",
        }}
      />

      {/* Aurora boreal suave (noche) o resplandor cálido invernal (día) */}
      <div
        className="aurora-glow absolute -top-24 left-1/4 h-[380px] w-[75vw] rounded-full blur-3xl transition-opacity duration-700"
        style={{
          background: isDay
            ? "radial-gradient(ellipse at center, rgba(255, 224, 150, 0.35) 0%, rgba(255, 244, 214, 0.18) 50%, transparent 75%)"
            : "radial-gradient(ellipse at center, rgba(112, 224, 194, 0.14) 0%, rgba(135, 190, 248, 0.10) 45%, transparent 75%)",
        }}
      />

      {/* Sol de invierno (día) o Luna suave (noche) */}
      <div
        className="absolute top-[9%] right-[14%] h-20 w-20 rounded-full transition-all duration-700 sm:h-24 sm:w-24"
        style={{
          background: isDay
            ? "radial-gradient(circle at 38% 38%, #fffbeb 0%, #fde68a 60%, rgba(251, 191, 36, 0.16) 100%)"
            : "radial-gradient(circle at 38% 38%, #fffdf5 0%, #e8effa 55%, rgba(215, 230, 250, 0.12) 100%)",
          boxShadow: isDay
            ? "0 0 56px 18px rgba(253, 224, 71, 0.38), 0 0 120px 42px rgba(251, 191, 36, 0.18)"
            : "0 0 48px 14px rgba(205, 226, 255, 0.24), 0 0 110px 34px rgba(147, 197, 253, 0.12)",
        }}
      />

      {/* Estrellas parpadeantes (solo en Noche Polar) */}
      {!isDay &&
        STARS.map((star) => (
          <span
            key={star.id}
            className="star-twinkle absolute rounded-full bg-white/90"
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: star.delay,
              animationDuration: star.duration,
              boxShadow: "0 0 6px rgba(255, 255, 255, 0.65)",
            }}
          />
        ))}

      {/* Estrellas fugaces (solo en Noche Polar) */}
      {!isDay &&
        SHOOTING_STARS.map((s) => (
          <span
            key={s.id}
            className="shooting-star"
            style={{
              top: s.top,
              left: s.left,
              animationDelay: s.delay,
              animationDuration: s.duration,
            }}
          />
        ))}

      {/* Humo animado de las chimeneas (escritorio y móvil) */}
      <div className="absolute bottom-[13%] left-[19.5%] hidden sm:block">
        <span
          className="chimney-puff block h-3 w-3 rounded-full bg-slate-200/40 blur-[2px]"
          style={{ animationDelay: "0s" }}
        />
        <span
          className="chimney-puff -mt-1 ml-1 block h-2.5 w-2.5 rounded-full bg-slate-200/35 blur-[2px]"
          style={{ animationDelay: "2.4s" }}
        />
      </div>
      <div className="absolute right-[19.2%] bottom-[14.5%] hidden sm:block">
        <span
          className="chimney-puff block h-3 w-3 rounded-full bg-slate-200/40 blur-[2px]"
          style={{ animationDelay: "1.2s" }}
        />
        <span
          className="chimney-puff -mt-1 ml-1 block h-2.5 w-2.5 rounded-full bg-slate-200/35 blur-[2px]"
          style={{ animationDelay: "3.7s" }}
        />
      </div>
      <div className="absolute bottom-[19.5%] left-[48.5%] sm:hidden">
        <span
          className="chimney-puff block h-2.5 w-2.5 rounded-full bg-slate-200/40 blur-[2px]"
          style={{ animationDelay: "0.6s" }}
        />
      </div>

      {/* Escena SVG vectorial en capas: montañas, bosque, cabañas y renos */}
      <svg
        viewBox="0 0 1440 520"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-x-0 bottom-0 h-[56vh] min-h-[300px] w-full sm:h-[62vh]"
      >
        <defs>
          <linearGradient id="mountainFar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#263d64" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#162642" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="mountainMid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2e4a75" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#182947" stopOpacity="0.98" />
          </linearGradient>
          <linearGradient id="snowHillBack" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#46658f" />
            <stop offset="35%" stopColor="#294166" />
            <stop offset="100%" stopColor="#15243e" />
          </linearGradient>
          <linearGradient id="snowHillFront" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5b7ba6" />
            <stop offset="30%" stopColor="#324c73" />
            <stop offset="100%" stopColor="#132138" />
          </linearGradient>
          <radialGradient id="windowGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffe5a3" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#f5b963" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#f5b963" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="frozenLake" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={isDay ? "#bae6fd" : "#7dd3fc"} stopOpacity="0.88" />
            <stop offset="55%" stopColor={isDay ? "#7dd3fc" : "#38bdf8"} stopOpacity="0.8" />
            <stop offset="100%" stopColor={isDay ? "#38bdf8" : "#1e40af"} stopOpacity="0.85" />
          </linearGradient>
        </defs>

        {/* Silueta lejana de trineo con renos cerca de la luna */}
        <g transform="translate(970, 74) scale(0.58)" fill="#d6e4f7" opacity="0.42">
          {/* Trineo */}
          <path d="M0 24 Q14 26 24 18 L28 10 L10 10 L8 18 Q4 20 0 18 Z" />
          <path d="M-2 27 Q16 30 32 24" stroke="#d6e4f7" strokeWidth="2" fill="none" />
          {/* Riendas */}
          <path d="M28 14 Q52 16 74 14" stroke="#d6e4f7" strokeWidth="0.9" fill="none" />
          {/* Reno trasero */}
          <path d="M44 17 Q50 13 56 16 L59 10 L62 11 L60 17 L63 23 L60 23 L57 19 L49 19 L46 24 L43 24 Z" />
          {/* Reno guía */}
          <path d="M70 15 Q76 11 82 14 L85 8 L88 9 L86 15 L89 21 L86 21 L83 17 L75 17 L72 22 L69 22 Z" />
        </g>

        {/* Montañas lejanas */}
        <path
          d="M0 360 L140 240 L270 310 L420 205 L590 300 L760 190 L940 295 L1120 215 L1290 290 L1440 225 L1440 520 L0 520 Z"
          fill="url(#mountainFar)"
        />
        {/* Cumbres nevadas suaves */}
        <path
          d="M420 205 L458 232 L434 236 L420 226 L402 238 L382 230 Z M760 190 L805 220 L780 225 L760 212 L738 225 L716 218 Z M1120 215 L1158 240 L1132 244 L1118 234 L1095 245 L1080 238 Z"
          fill="#bcd3ee"
          opacity="0.32"
        />

        {/* Montañas medias */}
        <path
          d="M0 390 L180 295 L340 355 L520 275 L710 350 L890 265 L1080 345 L1270 270 L1440 340 L1440 520 L0 520 Z"
          fill="url(#mountainMid)"
        />

        {/* Colina nevada trasera */}
        <path
          d="M0 395 Q320 335 680 385 T1440 365 L1440 520 L0 520 Z"
          fill="url(#snowHillBack)"
        />
        <path
          d="M0 395 Q320 335 680 385 T1440 365"
          fill="none"
          stroke="#cfe2f7"
          strokeWidth="2.5"
          opacity="0.35"
        />

        {/* Pinos en la colina trasera (verde pino suave) */}
        <g opacity="0.94">
          {/* Grupo izquierdo */}
          <polygon points="78,382 96,320 114,382" fill="#1b433b" />
          <polygon points="82,360 96,312 110,360" fill="#25574c" />
          <polygon points="90,328 96,312 102,328" fill="#d3e5f8" opacity="0.55" />

          <polygon points="118,386 138,315 158,386" fill="#183d35" />
          <polygon points="123,360 138,308 153,360" fill="#235247" />
          <polygon points="131,326 138,308 145,326" fill="#d3e5f8" opacity="0.55" />

          <polygon points="348,376 364,324 380,376" fill="#1d463d" />
          <polygon points="358,340 364,324 370,340" fill="#d3e5f8" opacity="0.5" />

          <polygon points="376,380 396,314 416,380" fill="#235247" />
          <polygon points="389,332 396,314 403,332" fill="#d3e5f8" opacity="0.5" />

          {/* Grupo central-derecho */}
          <polygon points="880,378 898,322 916,378" fill="#1c443b" />
          <polygon points="892,338 898,322 904,338" fill="#d3e5f8" opacity="0.5" />

          <polygon points="920,382 940,315 960,382" fill="#245448" />
          <polygon points="933,332 940,315 947,332" fill="#d3e5f8" opacity="0.5" />

          <polygon points="1270,374 1288,318 1306,374" fill="#1a4038" />
          <polygon points="1282,334 1288,318 1294,334" fill="#d3e5f8" opacity="0.5" />

          <polygon points="1312,378 1334,306 1356,378" fill="#235347" />
          <polygon points="1319,352 1334,302 1349,352" fill="#2b6456" />
          <polygon points="1327,320 1334,302 1341,320" fill="#d3e5f8" opacity="0.55" />

          <polygon points="1364,382 1382,324 1400,382" fill="#1d463d" />
          <polygon points="1376,340 1382,324 1388,340" fill="#d3e5f8" opacity="0.5" />
        </g>

        {/* Colina nevada principal */}
        <path
          d="M0 435 Q280 385 590 430 T1180 418 Q1330 402 1440 422 L1440 520 L0 520 Z"
          fill="url(#snowHillFront)"
        />
        <path
          d="M0 435 Q280 385 590 430 T1180 418 Q1330 402 1440 422"
          fill="none"
          stroke="#d8e7fa"
          strokeWidth="3"
          opacity="0.45"
        />

        {/* Laguito helado con reflejos suaves */}
        <g transform="translate(860, 444)">
          {/* Orilla nevada */}
          <ellipse cx="75" cy="18" rx="82" ry="19" fill="#dbe9fa" opacity="0.55" />
          {/* Superficie del lago */}
          <ellipse cx="75" cy="17" rx="74" ry="15" fill="url(#frozenLake)" />
          {/* Reflejos de hielo */}
          <path
            d="M34 15 Q56 11 76 15 M92 19 Q110 16 124 19"
            stroke="#f0f9ff"
            strokeWidth="1.6"
            strokeLinecap="round"
            fill="none"
            opacity="0.65"
          />
          <ellipse cx="52" cy="14" rx="14" ry="2.2" fill="#ffffff" opacity="0.35" />
        </g>

        {/* Cabaña izquierda */}
        <g transform="translate(225, 355)">
          {/* Resplandor cálido en la nieve */}
          <ellipse cx="46" cy="64" rx="58" ry="12" fill="url(#windowGlow)" opacity="0.45" />
          {/* Chimenea */}
          <rect x="58" y="4" width="11" height="22" rx="1.5" fill="#23334e" />
          {/* Cuerpo de la cabaña */}
          <rect x="12" y="26" width="68" height="36" rx="2" fill="#253754" />
          {/* Techo nevado */}
          <path d="M2 30 L46 2 L90 30 L84 34 L46 10 L8 34 Z" fill="#dbe9fa" />
          <path d="M8 29 L46 5 L84 29" fill="none" stroke="#9fbbe0" strokeWidth="2" />
          {/* Ventanas iluminadas */}
          <rect x="24" y="37" width="14" height="14" rx="1.5" fill="#fbd38d" />
          <line x1="31" y1="37" x2="31" y2="51" stroke="#253754" strokeWidth="1.3" />
          <line x1="24" y1="44" x2="38" y2="44" stroke="#253754" strokeWidth="1.3" />
          <rect x="54" y="37" width="14" height="14" rx="1.5" fill="#fbd38d" />
          <line x1="61" y1="37" x2="61" y2="51" stroke="#253754" strokeWidth="1.3" />
          <line x1="54" y1="44" x2="68" y2="44" stroke="#253754" strokeWidth="1.3" />
          {/* Puerta */}
          <rect x="41" y="43" width="10" height="19" rx="1.5" fill="#18253b" />
        </g>

        {/* Cabaña derecha */}
        <g transform="translate(1110, 346) scale(1.06)">
          <ellipse cx="46" cy="64" rx="60" ry="12" fill="url(#windowGlow)" opacity="0.48" />
          <rect x="20" y="5" width="11" height="22" rx="1.5" fill="#23334e" />
          <rect x="12" y="26" width="68" height="36" rx="2" fill="#253754" />
          <path d="M2 30 L46 2 L90 30 L84 34 L46 10 L8 34 Z" fill="#dbe9fa" />
          <rect x="23" y="37" width="15" height="14" rx="1.5" fill="#fbd38d" />
          <line x1="30.5" y1="37" x2="30.5" y2="51" stroke="#253754" strokeWidth="1.3" />
          <line x1="23" y1="44" x2="38" y2="44" stroke="#253754" strokeWidth="1.3" />
          <rect x="54" y="37" width="15" height="14" rx="1.5" fill="#fbd38d" />
          <line x1="61.5" y1="37" x2="61.5" y2="51" stroke="#253754" strokeWidth="1.3" />
          <line x1="54" y1="44" x2="69" y2="44" stroke="#253754" strokeWidth="1.3" />
          <rect x="41" y="43" width="10" height="19" rx="1.5" fill="#18253b" />
        </g>

        {/* Cabaña central (visible tanto en móvil como en escritorio) */}
        <g transform="translate(658, 336) scale(0.86)">
          <ellipse cx="46" cy="64" rx="54" ry="11" fill="url(#windowGlow)" opacity="0.45" />
          <rect x="58" y="5" width="10" height="21" rx="1.5" fill="#23334e" />
          <rect x="12" y="26" width="68" height="36" rx="2" fill="#233552" />
          <path d="M2 30 L46 2 L90 30 L84 34 L46 10 L8 34 Z" fill="#d8e7fa" />
          <rect x="24" y="37" width="14" height="14" rx="1.5" fill="#fbd38d" />
          <line x1="31" y1="37" x2="31" y2="51" stroke="#233552" strokeWidth="1.3" />
          <line x1="24" y1="44" x2="38" y2="44" stroke="#233552" strokeWidth="1.3" />
          <rect x="54" y="37" width="14" height="14" rx="1.5" fill="#fbd38d" />
          <line x1="61" y1="37" x2="61" y2="51" stroke="#233552" strokeWidth="1.3" />
          <line x1="54" y1="44" x2="68" y2="44" stroke="#233552" strokeWidth="1.3" />
          <rect x="41" y="43" width="10" height="19" rx="1.5" fill="#18253b" />
        </g>

        {/* Pino central-izquierdo (visible también en móvil) */}
        <g>
          <rect x="593" y="416" width="6" height="9" rx="1" fill="#3a2c26" />
          <polygon points="576,418 596,356 616,418" fill="#1c4b40" />
          <polygon points="582,392 596,344 610,392" fill="#286355" />
          <polygon points="590,362 596,344 602,362" fill="#dcebfb" opacity="0.62" />
          <circle cx="591" cy="382" r="1.6" fill="#fde68a" opacity="0.9" />
          <circle cx="602" cy="398" r="1.6" fill="#fda4af" opacity="0.85" />
        </g>

        {/* Reno central (Rodolfo, visible también en móvil) */}
        <g transform="translate(792, 394) scale(-0.76, 0.76)">
          <ellipse cx="22" cy="18" rx="13" ry="6.5" fill="#8b5a3c" />
          <ellipse cx="22" cy="21" rx="8" ry="2.6" fill="#d9c0a3" opacity="0.7" />
          <rect x="12" y="21" width="2.6" height="13" rx="1" fill="#70442a" />
          <rect x="17" y="22" width="2.4" height="12" rx="1" fill="#8b5a3c" />
          <rect x="27" y="22" width="2.4" height="12" rx="1" fill="#70442a" />
          <rect x="31" y="21" width="2.6" height="13" rx="1" fill="#8b5a3c" />
          <path d="M11 16 L6 6 L11 5 L16 14 Z" fill="#8b5a3c" />
          <ellipse cx="6" cy="5.5" rx="5" ry="2.8" fill="#9c6949" />
          {/* Nariz roja brillante */}
          <circle cx="1.2" cy="5.5" r="2.2" fill="#ef4444" />
          <circle cx="1.2" cy="5.5" r="4.5" fill="#ef4444" opacity="0.35" />
          {/* Astas */}
          <path
            d="M8 3 L6 -5 M6 -1 L3 -3 M6 -2 L9 -4 M10 3 L12 -4 M12 -1 L15 -3"
            stroke="#d6b282"
            strokeWidth="1.6"
            strokeLinecap="round"
            fill="none"
          />
          <path d="M34 15 L38 12" stroke="#f3e5d0" strokeWidth="2.4" strokeLinecap="round" />
        </g>

        {/* Muñeco de nieve festivo */}
        <g transform="translate(345, 388)">
          {/* Sombra en la nieve */}
          <ellipse cx="22" cy="48" rx="17" ry="4" fill="#1e3557" opacity="0.25" />
          {/* Brazos de ramita */}
          <path
            d="M8 26 L-2 19 M1 21 L-2 16 M36 26 L46 19 M43 21 L47 16"
            stroke="#6b4423"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          {/* Base e intermedia */}
          <circle cx="22" cy="36" r="12" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="0.8" />
          <circle cx="22" cy="22" r="9" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.8" />
          {/* Botones de carbón */}
          <circle cx="22" cy="29" r="1.4" fill="#1e293b" />
          <circle cx="22" cy="35" r="1.4" fill="#1e293b" />
          {/* Cabeza */}
          <circle cx="22" cy="10" r="6.8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.8" />
          {/* Bufanda roja */}
          <rect x="14.5" y="15" width="15" height="3.6" rx="1.8" fill="#b8292f" />
          <path d="M25 17.5 L29 25 L25 26 L22.5 18 Z" fill="#b8292f" />
          {/* Ojos y nariz de zanahoria */}
          <circle cx="19.6" cy="9" r="1" fill="#1e293b" />
          <circle cx="24.4" cy="9" r="1" fill="#1e293b" />
          <polygon points="22,10.5 22,12.5 28,11.6" fill="#f97316" />
          {/* Sombrero de copa */}
          <rect x="13.5" y="3.5" width="17" height="2.4" rx="1" fill="#1e293b" />
          <rect x="16" y="-4" width="12" height="8" rx="1.2" fill="#1e293b" />
          <rect x="16" y="1.5" width="12" height="1.8" fill="#b8292f" />
        </g>

        {/* Pinos en primer plano con verde pino, nieve y luces suaves */}
        <g>
          {/* Pino grande izquierdo */}
          <rect x="58" y="452" width="8" height="12" rx="1" fill="#3a2c26" />
          <polygon points="36,455 62,368 88,455" fill="#1a473d" />
          <polygon points="44,422 62,354 80,422" fill="#255f52" />
          <polygon points="50,390 62,346 74,390" fill="#2f7363" />
          <polygon points="55,365 62,346 69,365" fill="#dcebfb" opacity="0.65" />
          <circle cx="54" cy="404" r="1.8" fill="#fde68a" opacity="0.9" />
          <circle cx="69" cy="418" r="1.8" fill="#fda4af" opacity="0.85" />
          <circle cx="58" cy="436" r="1.8" fill="#bae6fd" opacity="0.85" />

          {/* Pino mediano izquierdo */}
          <rect x="171" y="440" width="6" height="9" rx="1" fill="#3a2c26" />
          <polygon points="154,442 174,382 194,442" fill="#1e4f44" />
          <polygon points="160,418 174,372 188,418" fill="#2a6859" />
          <polygon points="168,388 174,372 180,388" fill="#dcebfb" opacity="0.6" />

          {/* Pino mediano derecho */}
          <rect x="1255" y="440" width="6" height="9" rx="1" fill="#3a2c26" />
          <polygon points="1235,442 1258,368 1281,442" fill="#1c4b40" />
          <polygon points="1242,414 1258,358 1274,414" fill="#286355" />
          <polygon points="1251,376 1258,358 1265,376" fill="#dcebfb" opacity="0.6" />

          {/* Pino grande derecho */}
          <rect x="1388" y="450" width="8" height="12" rx="1" fill="#3a2c26" />
          <polygon points="1365,452 1392,362 1419,452" fill="#1a473d" />
          <polygon points="1373,418 1392,348 1411,418" fill="#255f52" />
          <polygon points="1379,386 1392,340 1405,386" fill="#2f7363" />
          <polygon points="1385,360 1392,340 1399,360" fill="#dcebfb" opacity="0.65" />
          <circle cx="1384" cy="398" r="1.8" fill="#fde68a" opacity="0.9" />
          <circle cx="1399" cy="414" r="1.8" fill="#fda4af" opacity="0.85" />
          <circle cx="1387" cy="434" r="1.8" fill="#bae6fd" opacity="0.85" />
        </g>

        {/* Renos en el paisaje */}
        {/* Reno 1 (izquierda, mirando hacia la cabaña) */}
        <g transform="translate(462, 398) scale(0.85)">
          {/* Cuerpo */}
          <ellipse cx="22" cy="18" rx="13" ry="6.5" fill="#7c4a2d" />
          <ellipse cx="22" cy="21" rx="8" ry="2.5" fill="#d9c0a3" opacity="0.65" />
          {/* Patas */}
          <rect x="12" y="21" width="2.6" height="13" rx="1" fill="#633820" />
          <rect x="17" y="22" width="2.4" height="12" rx="1" fill="#7c4a2d" />
          <rect x="27" y="22" width="2.4" height="12" rx="1" fill="#633820" />
          <rect x="31" y="21" width="2.6" height="13" rx="1" fill="#7c4a2d" />
          {/* Cuello y cabeza */}
          <path d="M11 16 L6 6 L11 5 L16 14 Z" fill="#7c4a2d" />
          <ellipse cx="6" cy="5.5" rx="5" ry="2.8" fill="#8f5838" />
          {/* Astas */}
          <path
            d="M8 3 L6 -5 M6 -1 L3 -3 M6 -2 L9 -4 M10 3 L12 -4 M12 -1 L15 -3"
            stroke="#d6b282"
            strokeWidth="1.6"
            strokeLinecap="round"
            fill="none"
          />
          {/* Cola */}
          <path d="M34 15 L38 12" stroke="#f3e5d0" strokeWidth="2.4" strokeLinecap="round" />
        </g>

        {/* Reno 2 (izquierda, más pequeño / pastando) */}
        <g transform="translate(508, 408) scale(0.68)">
          <ellipse cx="22" cy="18" rx="13" ry="6.5" fill="#9c6644" />
          <ellipse cx="22" cy="21" rx="7.5" ry="2.4" fill="#e6d3b8" opacity="0.65" />
          <rect x="12" y="21" width="2.6" height="12" rx="1" fill="#7f5135" />
          <rect x="18" y="22" width="2.4" height="11" rx="1" fill="#9c6644" />
          <rect x="27" y="22" width="2.4" height="11" rx="1" fill="#7f5135" />
          <rect x="31" y="21" width="2.6" height="12" rx="1" fill="#9c6644" />
          <path d="M12 18 L5 24 L9 26 L16 19 Z" fill="#9c6644" />
          <ellipse cx="5" cy="25" rx="4.5" ry="2.5" fill="#ad7450" />
          <path d="M34 15 L38 13" stroke="#f3e5d0" strokeWidth="2.4" strokeLinecap="round" />
        </g>

        {/* Reno 3 (derecha, cerca de la cabaña derecha) */}
        <g transform="translate(1018, 396) scale(-0.88, 0.88)">
          <ellipse cx="22" cy="18" rx="13" ry="6.5" fill="#8b5a3c" />
          <ellipse cx="22" cy="21" rx="8" ry="2.5" fill="#d9c0a3" opacity="0.65" />
          <rect x="12" y="21" width="2.6" height="13" rx="1" fill="#6f4329" />
          <rect x="17" y="22" width="2.4" height="12" rx="1" fill="#8b5a3c" />
          <rect x="27" y="22" width="2.4" height="12" rx="1" fill="#6f4329" />
          <rect x="31" y="21" width="2.6" height="13" rx="1" fill="#8b5a3c" />
          <path d="M11 16 L6 6 L11 5 L16 14 Z" fill="#8b5a3c" />
          <ellipse cx="6" cy="5.5" rx="5" ry="2.8" fill="#9c6949" />
          <path
            d="M8 3 L6 -5 M6 -1 L3 -3 M6 -2 L9 -4 M10 3 L12 -4 M12 -1 L15 -3"
            stroke="#d6b282"
            strokeWidth="1.6"
            strokeLinecap="round"
            fill="none"
          />
          <path d="M34 15 L38 12" stroke="#f3e5d0" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}
