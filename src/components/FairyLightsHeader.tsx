"use client";

import { useSyncExternalStore } from "react";

export type TemaPoloNorte = "day" | "night";

interface FairyLightsHeaderProps {
  tema: TemaPoloNorte;
  onToggleTema: () => void;
  sonidoActivo: boolean;
  onToggleSonido: () => void;
  musicaActiva: boolean;
  onToggleMusica: () => void;
}

const BULBS = [
  { color: "#f59e0b", delay: "0s" },
  { color: "#ef4444", delay: "0.4s" },
  { color: "#10b981", delay: "0.8s" },
  { color: "#fbbf24", delay: "1.2s" },
  { color: "#ef4444", delay: "1.6s" },
  { color: "#34d399", delay: "2.0s" },
  { color: "#f59e0b", delay: "0.6s" },
  { color: "#ef4444", delay: "1.0s" },
  { color: "#10b981", delay: "1.4s" },
  { color: "#fbbf24", delay: "1.8s" },
  { color: "#ef4444", delay: "0.2s" },
  { color: "#34d399", delay: "1.1s" },
];

function obtenerTextoCuentaRegresiva(): string {
  const ahora = new Date();
  const anio = ahora.getFullYear();
  const navidad = new Date(anio, 11, 25);
  const hoyInicio = new Date(anio, ahora.getMonth(), ahora.getDate());

  if (hoyInicio.getTime() === navidad.getTime()) {
    return "¡Hoy es Navidad!";
  }

  const objetivo =
    hoyInicio > navidad ? new Date(anio + 1, 11, 25) : navidad;
  const dias = Math.round(
    (objetivo.getTime() - hoyInicio.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (dias === 1) {
    return "¡Mañana es Navidad!";
  }
  return `Faltan ${dias} días para Navidad`;
}

const emptySubscribe = () => () => {};
const getServerCountdown = () => null;

export function FairyLightsHeader({
  tema,
  onToggleTema,
  sonidoActivo,
  onToggleSonido,
  musicaActiva,
  onToggleMusica,
}: FairyLightsHeaderProps) {
  const isDay = tema === "day";
  const cuentaRegresiva = useSyncExternalStore(
    emptySubscribe,
    obtenerTextoCuentaRegresiva,
    getServerCountdown
  );

  return (
    <div className="relative z-20 mx-auto w-full max-w-6xl px-4 pt-3 sm:px-6 lg:px-8">
      {/* Guirnalda superior de luces */}
      <div
        aria-hidden="true"
        className="pointer-events-none mb-3 flex items-center justify-between overflow-hidden px-2"
      >
        {BULBS.map((bulb, index) => (
          <div key={index} className="flex flex-col items-center">
            <span
              className={`h-2 w-0.5 ${
                isDay ? "bg-emerald-950/35" : "bg-slate-400/35"
              }`}
            />
            <span
              className="fairy-bulb h-2.5 w-2.5 rounded-full"
              style={{
                backgroundColor: bulb.color,
                animationDelay: bulb.delay,
                boxShadow: isDay
                  ? `0 0 8px ${bulb.color}99`
                  : `0 0 12px ${bulb.color}`,
              }}
            />
          </div>
        ))}
      </div>

      {/* Barra de estado y controles */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <div
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase backdrop-blur-md transition-colors ${
              isDay
                ? "border-amber-900/20 bg-[#fdf8ee]/85 text-[#4a321c] shadow-sm"
                : "border-white/20 bg-slate-950/50 text-sky-100"
            }`}
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.9)]"
            />
            Oficina Postal del Polo Norte • Abierta
          </div>

          {cuentaRegresiva && (
            <div
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold backdrop-blur-md transition-colors ${
                isDay
                  ? "border-amber-900/20 bg-[#fffaf0]/85 text-[#8f1d22] shadow-sm"
                  : "border-amber-200/25 bg-amber-950/35 text-amber-200"
              }`}
            >
              <span aria-hidden="true">🎄</span>
              <span>{cuentaRegresiva}</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          {/* Switch Taller de Día / Noche Polar */}
          <button
            type="button"
            onClick={onToggleTema}
            aria-label={
              isDay ? "Cambiar a Noche Polar" : "Cambiar a Taller de Día"
            }
            className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md transition ${
              isDay
                ? "border-amber-900/20 bg-[#fdf8ee]/90 text-[#3c2817] shadow-sm hover:bg-[#fffaf0]"
                : "border-white/20 bg-slate-950/55 text-slate-100 hover:bg-slate-900/75"
            }`}
          >
            <span aria-hidden="true">{isDay ? "☀️" : "🌙"}</span>
            <span>{isDay ? "Taller de Día" : "Noche Polar"}</span>
          </button>

          {/* Botón de Música Navideña */}
          <button
            type="button"
            onClick={onToggleMusica}
            aria-pressed={musicaActiva}
            aria-label={
              musicaActiva
                ? "Pausar música navideña"
                : "Reproducir música navideña"
            }
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold backdrop-blur-md transition ${
              musicaActiva
                ? "border-emerald-500/45 bg-[#194a38] text-[#fdf8ee] shadow-sm hover:bg-[#133a2c]"
                : isDay
                  ? "border-amber-900/20 bg-[#fdf8ee]/90 text-[#3c2817] shadow-sm hover:bg-[#fffaf0]"
                  : "border-white/20 bg-slate-950/55 text-slate-100 hover:bg-slate-900/75"
            }`}
          >
            <span aria-hidden="true">{musicaActiva ? "🎶" : "🎵"}</span>
            <span className="hidden sm:inline">
              {musicaActiva ? "Música: On" : "Música"}
            </span>
          </button>

          {/* Botón de Sonido */}
          <button
            type="button"
            onClick={onToggleSonido}
            aria-pressed={sonidoActivo}
            aria-label={
              sonidoActivo
                ? "Silenciar efectos de sonido"
                : "Activar efectos de sonido"
            }
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold backdrop-blur-md transition ${
              isDay
                ? "border-amber-900/20 bg-[#fdf8ee]/90 text-[#3c2817] shadow-sm hover:bg-[#fffaf0]"
                : "border-white/20 bg-slate-950/55 text-slate-100 hover:bg-slate-900/75"
            }`}
          >
            <span aria-hidden="true">{sonidoActivo ? "🔔" : "🔇"}</span>
            <span className="hidden sm:inline">
              {sonidoActivo ? "Sonido" : "Silencio"}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
