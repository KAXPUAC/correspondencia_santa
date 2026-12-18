"use client";

import { useState } from "react";
import { WaxSeal } from "@/components/WaxSeal";
import { obtenerEtiquetaEstilo, type CartaGuardada } from "@/lib/santa";

interface InteractivePostcardProps {
  postal: CartaGuardada;
  formatearFecha: (iso: string) => string;
  onFlipSound?: () => void;
  onDownloadSound?: () => void;
}

function obtenerCodigoRastreo(id: string): string {
  const clean = id.replace(/[^a-zA-Z0-9]/g, "").slice(0, 4).toUpperCase() || "XMAS";
  return `NP-2026-${clean}`;
}

export function InteractivePostcard({
  postal,
  formatearFecha,
  onFlipSound,
  onDownloadSound,
}: InteractivePostcardProps) {
  const [volteada, setVolteada] = useState(false);
  const [copiado, setCopiado] = useState(false);
  const fechaPostal = postal.createdAt ?? postal.fecha ?? "";
  const etiquetaEstilo = obtenerEtiquetaEstilo(postal.estilo);

  function manejarVolteo() {
    onFlipSound?.();
    setVolteada((v) => !v);
  }

  function descargarPostalPNG() {
    onDownloadSound?.();
    const width = 1200;
    const height = 780;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Fondo pergamino cálido
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "#fdf8ee");
    grad.addColorStop(0.55, "#f8eedb");
    grad.addColorStop(1, "#f2e1c2");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Borde correo aéreo navideño
    const stripeColors = ["#b8292f", "#fdf8ee", "#194a38", "#fdf8ee"];
    ctx.save();
    ctx.lineWidth = 14;
    for (let x = -height; x < width + height; x += 28) {
      const idx = Math.abs(Math.floor(x / 28)) % stripeColors.length;
      ctx.strokeStyle = stripeColors[idx];
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + height, height);
      ctx.stroke();
    }
    ctx.restore();

    // Tarjeta interior
    ctx.fillStyle = "#fdf8ee";
    ctx.fillRect(16, 16, width - 32, height - 32);
    ctx.strokeStyle = "rgba(154, 118, 68, 0.35)";
    ctx.lineWidth = 2;
    ctx.strokeRect(26, 26, width - 52, height - 52);

    // Encabezado
    ctx.fillStyle = "#194a38";
    ctx.font = "bold 18px sans-serif";
    ctx.fillText(
      `POSTAL OFICIAL DEL POLO NORTE  •  ${obtenerCodigoRastreo(postal.id)}`,
      64,
      82
    );

    ctx.fillStyle = "#2b2118";
    ctx.font = "bold 40px Georgia, serif";
    ctx.fillText(`Para: ${postal.nombre}`, 64, 134);

    ctx.fillStyle = "#6b533b";
    ctx.font = "20px sans-serif";
    ctx.fillText(
      `Destino: ${postal.ciudad}  •  ${formatearFecha(fechaPostal)}`,
      64,
      170
    );

    // Línea divisoria
    ctx.strokeStyle = "rgba(154, 118, 68, 0.4)";
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.moveTo(64, 198);
    ctx.lineTo(width - 64, 198);
    ctx.stroke();
    ctx.setLineDash([]);

    // Cuerpo del mensaje con ajuste de líneas
    ctx.fillStyle = "#2b2118";
    ctx.font = "27px Georgia, serif";
    const maxLineWidth = width - 128;
    const words = postal.respuesta.split(/\s+/);
    const lines: string[] = [];
    let currentLine = "";

    for (const word of words) {
      const testLine = currentLine ? `${currentLine} ${word}` : word;
      if (ctx.measureText(testLine).width > maxLineWidth && currentLine) {
        lines.push(currentLine);
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    }
    if (currentLine) lines.push(currentLine);

    let y = 252;
    for (const line of lines.slice(0, 10)) {
      ctx.fillText(line, 64, y);
      y += 40;
    }

    // Sello de lacre rojo y firma
    ctx.beginPath();
    ctx.arc(104, height - 102, 36, 0, Math.PI * 2);
    ctx.fillStyle = "#b8292f";
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 224, 185, 0.5)";
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = "#fbe5c0";
    ctx.font = "bold 22px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("S.C", 104, height - 94);
    ctx.textAlign = "left";

    ctx.fillStyle = "#b8292f";
    ctx.font = "italic bold 38px Georgia, serif";
    ctx.fillText("Santa Claus", 160, height - 96);

    ctx.fillStyle = "#6b533b";
    ctx.font = "bold 15px sans-serif";
    ctx.fillText("TALLER DEL POLO NORTE", 160, height - 70);

    if (postal.deseo) {
      ctx.fillStyle = "#6b533b";
      ctx.font = "italic 17px Georgia, serif";
      ctx.textAlign = "right";
      ctx.fillText(`✦ Deseo: ${postal.deseo}`, width - 64, height - 84, width - 480);
      ctx.textAlign = "left";
    }

    const slug = postal.nombre
      .toLowerCase()
      .replace(/[^a-z0-9]+/gi, "-")
      .replace(/^-|-$/g, "");
    const link = document.createElement("a");
    link.download = `postal-santa-${slug || "polo-norte"}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  async function copiarRespuesta() {
    try {
      await navigator.clipboard.writeText(
        `${postal.respuesta}\n— Santa Claus, Polo Norte`
      );
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2200);
    } catch {
      // Silencioso si el navegador bloquea el portapapeles
    }
  }

  const codigoRastreo = obtenerCodigoRastreo(postal.id);

  return (
    <div className="perspective-1200 animate-card-enter">
      <div
        className={`preserve-3d grid grid-cols-1 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          volteada ? "rotate-y-180" : ""
        }`}
      >
        {/* ================= CARA FRONTAL: POSTAL DE SANTA ================= */}
        <article className="backface-hidden col-start-1 row-start-1">
          <div className="airmail-frame">
            <div className="parchment-card rounded-[1.1rem] p-5 sm:p-7">
              {/* Cabecera postal */}
              <div className="mb-5 flex flex-wrap items-start justify-between gap-4 border-b border-dashed border-[#9a7644]/35 pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-bold tracking-[0.18em] text-[#194a38] uppercase">
                      Postal Oficial del Polo Norte
                    </span>
                    <span className="rounded-full border border-[#9a7644]/30 bg-[#fffaf0] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#6b533b]">
                      {codigoRastreo}
                    </span>
                    {etiquetaEstilo && (
                      <span className="rounded-full border border-[#194a38]/25 bg-[#194a38]/10 px-2 py-0.5 text-[10px] font-semibold text-[#194a38]">
                        {etiquetaEstilo}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1.5 font-serif text-xl font-bold text-[#2b2118] sm:text-2xl">
                    Para: {postal.nombre}
                  </h3>
                  <p className="text-xs font-medium text-[#6b533b]">
                    Destino: {postal.ciudad} • {formatearFecha(fechaPostal)}
                  </p>
                </div>

                {/* Matasellos + Estampilla */}
                <div className="flex items-center gap-3">
                  <div className="flex h-14 w-14 -rotate-6 flex-col items-center justify-center rounded-full border-2 border-dashed border-[#b8292f]/65 bg-[#fffaf0]/70 text-center text-[8px] font-bold leading-tight text-[#b8292f] uppercase">
                    <span>Polo</span>
                    <span>Norte</span>
                    <span>❄</span>
                  </div>
                  <div className="postage-stamp rounded-lg p-1.5">
                    <div className="flex h-13 w-11 flex-col items-center justify-center rounded border border-[#fdf8ee]/45 bg-[#7a171c]/50 text-[#fdf8ee]">
                      <span aria-hidden="true" className="text-xl">
                        🎅
                      </span>
                      <span className="mt-0.5 text-[7px] font-bold tracking-widest uppercase">
                        Noel
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cuerpo de la respuesta */}
              <p className="font-serif text-[15.5px] leading-[1.78] text-[#2b2118] sm:text-[17px]">
                {postal.respuesta}
              </p>

              {postal.deseo && (
                <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#9a7644]/30 bg-[#fffaf0]/80 px-3 py-1 text-xs font-semibold text-[#6b533b]">
                  <span aria-hidden="true">✦</span>
                  <span>Deseo principal: {postal.deseo}</span>
                </div>
              )}

              {/* Firma y Sello de lacre */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#9a7644]/25 pt-4">
                <div className="flex items-center gap-3">
                  <WaxSeal size={50} animate />
                  <div>
                    <p className="font-script text-2xl font-bold leading-none text-[#b8292f] sm:text-3xl">
                      Santa Claus
                    </p>
                    <p className="mt-0.5 text-[11px] font-semibold tracking-wider text-[#6b533b] uppercase">
                      Taller del Polo Norte
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={copiarRespuesta}
                    className="cursor-pointer rounded-full border border-[#9a7644]/35 bg-[#fffaf0] px-3.5 py-1.5 text-xs font-semibold text-[#3c2817] shadow-xs transition hover:bg-[#f7ebd4]"
                  >
                    {copiado ? "Copiado ✓" : "Copiar"}
                  </button>
                  <button
                    type="button"
                    onClick={descargarPostalPNG}
                    className="cursor-pointer rounded-full border border-[#9a7644]/35 bg-[#fffaf0] px-3.5 py-1.5 text-xs font-semibold text-[#3c2817] shadow-xs transition hover:bg-[#f7ebd4]"
                  >
                    Descargar PNG
                  </button>
                  <button
                    type="button"
                    onClick={manejarVolteo}
                    className="cursor-pointer rounded-full bg-[#194a38] px-3.5 py-1.5 text-xs font-semibold text-[#fdf8ee] shadow-xs transition hover:bg-[#133a2c]"
                  >
                    Voltear postal ↻
                  </button>
                </div>
              </div>

              {/* Extracto de la carta original */}
              {postal.carta && (
                <div className="parchment-inset mt-5 rounded-xl p-3.5">
                  <p className="mb-1 text-[10px] font-bold tracking-[0.15em] text-[#7c5832] uppercase">
                    Tu carta enviada
                  </p>
                  <p className="font-script text-lg leading-snug text-[#4a3623]">
                    &ldquo;{postal.carta}&rdquo;
                  </p>
                </div>
              )}
            </div>
          </div>
        </article>

        {/* ================= CARA TRASERA: CERTIFICADO LISTA DE LOS BUENOS ================= */}
        <article className="backface-hidden rotate-y-180 col-start-1 row-start-1">
          <div className="airmail-frame h-full">
            <div className="parchment-card flex h-full flex-col justify-between rounded-[1.1rem] p-5 sm:p-7">
              <div className="rounded-xl border-2 border-double border-[#d4a34a]/70 p-5 text-center sm:p-7">
                <div className="mx-auto mb-3 inline-flex items-center gap-2 rounded-full border border-[#194a38]/30 bg-[#194a38]/10 px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-[#194a38] uppercase">
                  Registro Oficial de Navidad
                </div>

                <h3 className="font-serif text-2xl font-bold text-[#2b2118] sm:text-3xl">
                  Lista Oficial de los Buenos
                </h3>

                <p className="mt-2 text-xs text-[#6b533b]">
                  El Departamento Postal de los Elfos certifica que:
                </p>

                <p className="mt-4 font-script text-4xl font-bold text-[#b8292f] sm:text-5xl">
                  {postal.nombre}
                </p>

                <p className="mt-2 text-sm font-medium text-[#4a3623]">
                  con destino en <strong className="font-semibold">{postal.ciudad}</strong>
                </p>

                <p className="mx-auto mt-4 max-w-md text-xs leading-relaxed text-[#6b533b]">
                  Ha enviado su correspondencia navideña y ha sido registrado
                  con éxito para la ruta nocturna del trineo de Santa Claus.
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-6 border-t border-dashed border-[#9a7644]/35 pt-5">
                  <div className="text-left">
                    <p className="text-[10px] font-bold tracking-wider text-[#7c5832] uppercase">
                      Código de Rastreo
                    </p>
                    <p className="font-mono text-sm font-bold text-[#2b2118]">
                      {codigoRastreo}
                    </p>
                  </div>

                  <WaxSeal size={58} />

                  <div className="text-left">
                    <p className="text-[10px] font-bold tracking-wider text-[#7c5832] uppercase">
                      Fecha de Emisión
                    </p>
                    <p className="font-mono text-xs font-semibold text-[#2b2118]">
                      {formatearFecha(fechaPostal)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-[#6b533b]">
                  ✦ Sello verificado por el Taller del Polo Norte
                </span>
                <button
                  type="button"
                  onClick={manejarVolteo}
                  className="cursor-pointer rounded-full bg-[#b8292f] px-4 py-1.5 text-xs font-semibold text-[#fdf8ee] shadow-xs transition hover:bg-[#991f24]"
                >
                  Ver postal ↻
                </button>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
