interface Snowflake {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  opacity: number;
  blur: string;
  mobileVisible: boolean;
}

const SNOWFLAKES: Snowflake[] = [
  { id: 1, left: "4%", size: 6, duration: "13s", delay: "-2s", opacity: 0.65, blur: "0px", mobileVisible: true },
  { id: 2, left: "9%", size: 4, duration: "17s", delay: "-7s", opacity: 0.45, blur: "0.5px", mobileVisible: false },
  { id: 3, left: "14%", size: 9, duration: "12s", delay: "-5s", opacity: 0.5, blur: "1.5px", mobileVisible: true },
  { id: 4, left: "19%", size: 5, duration: "18s", delay: "-11s", opacity: 0.45, blur: "0px", mobileVisible: false },
  { id: 5, left: "24%", size: 7, duration: "14s", delay: "-3s", opacity: 0.6, blur: "0.5px", mobileVisible: true },
  { id: 6, left: "29%", size: 4, duration: "19s", delay: "-9s", opacity: 0.4, blur: "0px", mobileVisible: false },
  { id: 7, left: "34%", size: 10, duration: "11.5s", delay: "-6s", opacity: 0.45, blur: "2px", mobileVisible: true },
  { id: 8, left: "39%", size: 5, duration: "16s", delay: "-1s", opacity: 0.55, blur: "0px", mobileVisible: false },
  { id: 9, left: "44%", size: 7, duration: "13.5s", delay: "-8s", opacity: 0.6, blur: "0.5px", mobileVisible: true },
  { id: 10, left: "49%", size: 4, duration: "17.5s", delay: "-4s", opacity: 0.42, blur: "0px", mobileVisible: false },
  { id: 11, left: "54%", size: 8, duration: "12.5s", delay: "-10s", opacity: 0.58, blur: "1px", mobileVisible: true },
  { id: 12, left: "59%", size: 4, duration: "18.5s", delay: "-2.5s", opacity: 0.45, blur: "0px", mobileVisible: false },
  { id: 13, left: "64%", size: 6, duration: "14.5s", delay: "-7.5s", opacity: 0.6, blur: "0.5px", mobileVisible: true },
  { id: 14, left: "69%", size: 5, duration: "16.5s", delay: "-12s", opacity: 0.48, blur: "0px", mobileVisible: false },
  { id: 15, left: "74%", size: 9, duration: "12s", delay: "-4.5s", opacity: 0.46, blur: "1.5px", mobileVisible: true },
  { id: 16, left: "79%", size: 4, duration: "17s", delay: "-9.5s", opacity: 0.42, blur: "0px", mobileVisible: false },
  { id: 17, left: "84%", size: 7, duration: "13.5s", delay: "-1.5s", opacity: 0.6, blur: "0.5px", mobileVisible: true },
  { id: 18, left: "89%", size: 4, duration: "19s", delay: "-6.5s", opacity: 0.45, blur: "0px", mobileVisible: false },
  { id: 19, left: "94%", size: 8, duration: "12.5s", delay: "-8.5s", opacity: 0.52, blur: "1px", mobileVisible: true },
  { id: 20, left: "97%", size: 5, duration: "16s", delay: "-3.5s", opacity: 0.48, blur: "0px", mobileVisible: false },
];

/**
 * Capa decorativa de nieve suave con profundidad bokeh en CSS puro.
 * Usa `translate3d` para animarse en GPU y reduce la densidad en móvil.
 */
export function Snowfall() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {SNOWFLAKES.map((flake) => (
        <span
          key={flake.id}
          className={`snowflake ${flake.mobileVisible ? "block" : "hidden sm:block"}`}
          style={{
            left: flake.left,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            opacity: flake.opacity,
            filter: flake.blur !== "0px" ? `blur(${flake.blur})` : undefined,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
          }}
        />
      ))}
    </div>
  );
}
