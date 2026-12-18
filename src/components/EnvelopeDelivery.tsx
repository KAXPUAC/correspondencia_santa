"use client";

import { useEffect, useState } from "react";
import { WaxSeal } from "@/components/WaxSeal";

const PASOS_ENVIO = [
  "Sellando tu sobre con lacre del Polo Norte...",
  "Los elfos despachan tu carta en el correo aéreo...",
  "Santa Claus está redactando tu postal personal...",
];

export function EnvelopeDelivery() {
  const [paso, setPaso] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPaso(1), 700);
    const t2 = setTimeout(() => setPaso(2), 1500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <div className="parchment-card flex min-h-[380px] flex-col items-center justify-center rounded-2xl p-6 text-center sm:p-8">
      {/* Sobre animado con borde aéreo y sello de lacre */}
      <div
        className={`airmail-frame mb-6 w-56 transition-transform duration-500 sm:w-64 ${
          paso === 0 ? "scale-[0.98]" : "animate-envelope-float"
        }`}
      >
        <div className="relative flex h-36 flex-col items-center justify-center rounded-[1.05rem] bg-[#fdf8ee] px-4 py-3 shadow-inner">
          {/* Solapa triangular superior que se cierra al sellar */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 top-0 h-16 border-b border-amber-900/15 bg-gradient-to-b from-[#f3e3c6] to-transparent ${
              paso === 0 ? "animate-flap-close" : ""
            }`}
            style={{
              clipPath: "polygon(0 0, 100% 0, 50% 100%)",
            }}
          />

          <div className="relative z-10 mt-3 flex flex-col items-center">
            <div className={paso === 0 ? "animate-seal-press" : ""}>
              <WaxSeal size={54} animate={paso > 0} />
            </div>
            <span className="mt-2 font-mono text-[10px] font-semibold tracking-[0.2em] text-[#7c5832] uppercase">
              {paso === 0 ? "Sellando lacre..." : "Vía Trineo Express"}
            </span>
          </div>
        </div>
      </div>

      {/* Indicador de pasos en vivo */}
      <p className="font-serif text-lg font-bold text-[#2b2118] sm:text-xl">
        {PASOS_ENVIO[paso]}
      </p>

      <div className="mt-4 flex items-center gap-2">
        {PASOS_ENVIO.map((_, idx) => (
          <span
            key={idx}
            className={`h-2 rounded-full transition-all duration-300 ${
              idx <= paso
                ? "w-7 bg-[#b8292f]"
                : "w-2 bg-[#9a7644]/30"
            }`}
          />
        ))}
      </div>

      <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#6b533b]">
        Rodolfo ilumina la ruta mientras el taller prepara tu respuesta.
      </p>
    </div>
  );
}
