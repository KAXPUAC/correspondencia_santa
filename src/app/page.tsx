"use client";

import {useEffect, useRef, useState} from "react";
import {EnvelopeDelivery} from "@/components/EnvelopeDelivery";
import {
    FairyLightsHeader,
    type TemaPoloNorte,
} from "@/components/FairyLightsHeader";
import {GoldenSparkles} from "@/components/GoldenSparkles";
import {InteractivePostcard} from "@/components/InteractivePostcard";
import {Snowfall} from "@/components/Snowfall";
import {WaxSeal} from "@/components/WaxSeal";
import {WinterLandscape} from "@/components/WinterLandscape";
import {
    ESTILOS_SANTA_OPCIONES,
    MAX_CARTA_LENGTH,
    MAX_CIUDAD_LENGTH,
    MAX_DESEO_LENGTH,
    MAX_NOMBRE_LENGTH,
    type CartaGuardada,
    type EstiloSantaId,
} from "@/lib/santa";
import {
    playPaperTap,
    playSleighChime,
    playTypewriterKey,
    playWaxStamp,
    startBackgroundMusic,
    stopBackgroundMusic,
} from "@/lib/sound";

type TabActiva = "postal" | "recientes";

interface SugerenciaRapida {
    etiqueta: string;
    texto: string;
}

const SUGERENCIAS_CARTA: SugerenciaRapida[] = [
    {
        etiqueta: "Paz y alegría",
        texto:
            "Este año me esforcé mucho y deseo paz y alegría para toda mi familia.",
    },
    {
        etiqueta: "Libro y chocolate",
        texto:
            "Me encantaría recibir un libro de aventuras y compartir chocolate caliente en casa.",
    },
    {
        etiqueta: "Salud y magia",
        texto:
            "Pido salud para mis seres queridos y mucha magia navideña para mi ciudad.",
    },
    {
        etiqueta: "Saludo a Rodolfo",
        texto:
            "Gracias por la alegría de cada Navidad. ¡Mándale un saludo a Rodolfo!",
    },
];

const AVATAR_COLORS = [
    "bg-[#b8292f] text-[#fdf8ee]",
    "bg-[#194a38] text-[#fdf8ee]",
    "bg-[#9a6b24] text-[#fdf8ee]",
    "bg-[#334e68] text-[#fdf8ee]",
];

function obtenerColorAvatar(nombre: string): string {
    const codigo = nombre.trim().charCodeAt(0) || 0;
    return AVATAR_COLORS[codigo % AVATAR_COLORS.length];
}

function formatearFecha(iso: string): string {
    try {
        return new Intl.DateTimeFormat("es-MX", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
            hourCycle: "h23",
        }).format(new Date(iso));
    } catch {
        return iso;
    }
}

export default function HomePage() {
    const [tema, setTema] = useState<TemaPoloNorte>("night");
    const [sonidoActivo, setSonidoActivo] = useState(true);
    const [musicaActiva, setMusicaActiva] = useState(false);
    const [nombre, setNombre] = useState("");
    const [ciudad, setCiudad] = useState("");
    const [deseo, setDeseo] = useState("");
    const [estilo, setEstilo] = useState<EstiloSantaId>("aleatorio");
    const [carta, setCarta] = useState("");
    const [tabActiva, setTabActiva] = useState<TabActiva>("postal");
    const [enviando, setEnviando] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [postalActual, setPostalActual] = useState<CartaGuardada | null>(null);
    const [mostrarChispas, setMostrarChispas] = useState(false);
    const [cartasRecientes, setCartasRecientes] = useState<CartaGuardada[]>([]);
    const [cargandoRecientes, setCargandoRecientes] = useState(true);
    const [errorRecientes, setErrorRecientes] = useState<string | null>(null);
    const [busquedaRecientes, setBusquedaRecientes] = useState("");
    const [filtroEstilo, setFiltroEstilo] = useState<
        "todos" | Exclude<EstiloSantaId, "aleatorio">
    >("todos");
    const tabPostalRef = useRef<HTMLButtonElement>(null);
    const tabRecientesRef = useRef<HTMLButtonElement>(null);

    const isDay = tema === "day";

    function manejarTecladoTabs(e: React.KeyboardEvent<HTMLDivElement>) {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            const siguiente: TabActiva = tabActiva === "postal" ? "recientes" : "postal";
            setTabActiva(siguiente);
            playPaperTap(sonidoActivo);
            if (siguiente === "postal") {
                tabPostalRef.current?.focus();
            } else {
                tabRecientesRef.current?.focus();
            }
        } else if (e.key === "Home") {
            e.preventDefault();
            setTabActiva("postal");
            tabPostalRef.current?.focus();
        } else if (e.key === "End") {
            e.preventDefault();
            setTabActiva("recientes");
            tabRecientesRef.current?.focus();
        }
    }

    useEffect(() => {
        if (musicaActiva) {
            startBackgroundMusic();
        } else {
            stopBackgroundMusic();
        }
        return () => {
            stopBackgroundMusic();
        };
    }, [musicaActiva]);

    async function fetchCartasRecientes(): Promise<{
        cartas: CartaGuardada[] | null;
        error: string | null;
    }> {
        try {
            const res = await fetch("/api/cartas", {cache: "no-store"});
            if (!res.ok) {
                return {
                    cartas: null,
                    error: "No pudimos consultar el archivador del Polo Norte.",
                };
            }
            const data = (await res.json()) as { cartas?: CartaGuardada[] };
            return {
                cartas: Array.isArray(data.cartas) ? data.cartas : null,
                error: null,
            };
        } catch {
            return {
                cartas: null,
                error: "No pudimos conectar con el archivador del Polo Norte.",
            };
        }
    }

    async function cargarCartasRecientes() {
        setCargandoRecientes(true);
        const {cartas, error: fetchError} = await fetchCartasRecientes();
        if (cartas) {
            setCartasRecientes(cartas);
        }
        setErrorRecientes(fetchError);
        setCargandoRecientes(false);
    }

    useEffect(() => {
        let cancelado = false;

        async function inicializarCartas() {
            const {cartas, error: fetchError} = await fetchCartasRecientes();
            if (!cancelado) {
                if (cartas) {
                    setCartasRecientes(cartas);
                }
                setErrorRecientes(fetchError);
                setCargandoRecientes(false);
            }
        }

        void inicializarCartas();

        return () => {
            cancelado = true;
        };
    }, []);

    function aplicarSugerencia(texto: string) {
        setError(null);
        playPaperTap(sonidoActivo);
        setCarta((actual) => {
            const base = actual.trim();
            if (!base) {
                return texto.slice(0, MAX_CARTA_LENGTH);
            }
            if (base.includes(texto)) {
                return actual;
            }
            const combinado = `${base} ${texto}`;
            return combinado.slice(0, MAX_CARTA_LENGTH);
        });
    }

    async function manejarEnvio(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError(null);

        const nombreLimpio = nombre.trim();
        const ciudadLimpia = ciudad.trim();
        const deseoLimpio = deseo.trim();
        const cartaLimpia = carta.trim();

        if (!nombreLimpio || !ciudadLimpia || !cartaLimpia) {
            setError(
                "Por favor completa los tres campos: tu nombre, tu ciudad y tu carta para Santa."
            );
            return;
        }

        if (nombreLimpio.length > MAX_NOMBRE_LENGTH) {
            setError(
                `Tu nombre no puede superar los ${MAX_NOMBRE_LENGTH} caracteres.`
            );
            return;
        }

        if (ciudadLimpia.length > MAX_CIUDAD_LENGTH) {
            setError(
                `Tu ciudad no puede superar los ${MAX_CIUDAD_LENGTH} caracteres.`
            );
            return;
        }

        if (deseoLimpio.length > MAX_DESEO_LENGTH) {
            setError(
                `Tu deseo principal no puede superar los ${MAX_DESEO_LENGTH} caracteres.`
            );
            return;
        }

        if (cartaLimpia.length > MAX_CARTA_LENGTH) {
            setError(
                `Tu carta no puede superar los ${MAX_CARTA_LENGTH} caracteres.`
            );
            return;
        }

        playWaxStamp(sonidoActivo);
        setEnviando(true);
        setTabActiva("postal");

        try {
            const res = await fetch("/api/carta", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({
                    nombre: nombreLimpio,
                    ciudad: ciudadLimpia,
                    deseo: deseoLimpio || undefined,
                    estilo,
                    carta: cartaLimpia,
                }),
            });

            const data = (await res.json()) as {
                respuesta?: string;
                carta?: CartaGuardada;
                error?: string;
            };

            const cartaRecibida: CartaGuardada | null =
                data.carta ??
                (typeof data.respuesta === "string" && data.respuesta.trim()
                    ? {
                        id: crypto.randomUUID(),
                        nombre: nombreLimpio,
                        ciudad: ciudadLimpia,
                        carta: cartaLimpia,
                        respuesta: data.respuesta.trim(),
                        fecha: new Date().toISOString(),
                    }
                    : null);

            if (!res.ok || !cartaRecibida) {
                setError(
                    data.error ?? "No pudimos entregar tu carta. Inténtalo de nuevo."
                );
                return;
            }

            setPostalActual(cartaRecibida);
            setCartasRecientes((prev) => [
                cartaRecibida,
                ...prev.filter((item) => item.id !== cartaRecibida.id),
            ]);
            setDeseo("");
            setCarta("");
            playSleighChime(sonidoActivo);
            setMostrarChispas(true);
            setTimeout(() => setMostrarChispas(false), 1500);
        } catch {
            setError(
                "Ocurrió un problema de conexión con el Polo Norte. Intenta nuevamente."
            );
        } finally {
            setEnviando(false);
        }
    }

    function manejarSonidoTecla(e: React.KeyboardEvent<HTMLElement>) {
        if (
            e.key === "Shift" ||
            e.key === "Control" ||
            e.key === "Alt" ||
            e.key === "Meta" ||
            e.key === "Tab" ||
            e.key === "Escape"
        ) {
            return;
        }
        playTypewriterKey(sonidoActivo, e.key === "Enter");
    }

    function seleccionarCartaReciente(item: CartaGuardada) {
        playPaperTap(sonidoActivo);
        setPostalActual(item);
        setTabActiva("postal");
    }

    const porcentajeCarta = Math.min(
        100,
        Math.round((carta.length / MAX_CARTA_LENGTH) * 100)
    );

    const terminoBusqueda = busquedaRecientes.trim().toLowerCase();
    const cartasFiltradas = cartasRecientes.filter((item) => {
        if (filtroEstilo !== "todos" && item.estilo !== filtroEstilo) {
            return false;
        }
        if (!terminoBusqueda) return true;
        return (
            item.nombre.toLowerCase().includes(terminoBusqueda) ||
            item.ciudad.toLowerCase().includes(terminoBusqueda) ||
            (item.deseo?.toLowerCase().includes(terminoBusqueda) ?? false)
        );
    });

    return (
        <>
            <WinterLandscape tema={tema}/>
            <Snowfall/>

            <FairyLightsHeader
                tema={tema}
                onToggleTema={() => {
                    playPaperTap(sonidoActivo);
                    setTema((prev) => (prev === "night" ? "day" : "night"));
                }}
                sonidoActivo={sonidoActivo}
                onToggleSonido={() => setSonidoActivo((prev) => !prev)}
                musicaActiva={musicaActiva}
                onToggleMusica={() => setMusicaActiva((prev) => !prev)}
            />

            <main
                className="relative z-10 mx-auto w-full max-w-6xl flex-1 px-4 pt-5 pb-10 sm:px-6 lg:px-8 lg:pt-7 lg:pb-14">
                {/* Encabezado Editorial */}
                <header className="mb-8 text-center lg:mb-10">
                    <h1
                        className={`font-serif text-3xl font-extrabold tracking-tight transition-colors duration-500 sm:text-5xl ${
                            isDay
                                ? "text-[#2b2118] drop-shadow-[0_2px_10px_rgba(255,255,255,0.7)]"
                                : "bg-gradient-to-b from-[#fffaf0] via-[#f8eedb] to-[#e4caa0] bg-clip-text text-transparent drop-shadow-[0_4px_18px_rgba(8,14,30,0.65)]"
                        }`}
                    >
                        La Correspondencia de Santa
                    </h1>

                    <p
                        className={`mx-auto mt-2.5 max-w-2xl text-sm leading-relaxed transition-colors duration-500 sm:text-base ${
                            isDay
                                ? "font-medium text-[#4a3623]"
                                : "text-slate-100/90 drop-shadow-[0_1px_8px_rgba(9,17,34,0.7)]"
                        }`}
                    >
                        Escribe tu carta en papel del Polo Norte, séllala con lacre y recibe
                        una postal personalizada firmada por Santa Claus.
                    </p>
                </header>

                {/* Dos paneles táctiles */}
                <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
                    {/* Panel izquierdo: Hoja de Pergamino */}
                    <section
                        aria-labelledby="titulo-formulario"
                        className="parchment-card rounded-3xl p-5 sm:p-7 lg:col-span-5"
                    >
                        <div
                            className="mb-5 flex items-center justify-between border-b border-dashed border-[#9a7644]/35 pb-4">
                            <div>
                                <p className="text-[10px] font-bold tracking-[0.2em] text-[#b8292f] uppercase">
                                    Papel Oficial de Solicitud
                                </p>
                                <h2
                                    id="titulo-formulario"
                                    className="mt-0.5 font-serif text-xl font-bold tracking-tight text-[#2b2118] sm:text-2xl"
                                >
                                    Escribe tu carta
                                </h2>
                            </div>
                            <WaxSeal size={46}/>
                        </div>

                        <form onSubmit={manejarEnvio} className="space-y-4" noValidate>
                            {/* Nombre y Ciudad */}
                            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                                <div>
                                    <label
                                        htmlFor="nombre"
                                        className="mb-1.5 block text-xs font-bold tracking-wide text-[#4a3623] uppercase"
                                    >
                                        Tu nombre
                                    </label>
                                    <input
                                        id="nombre"
                                        name="nombre"
                                        type="text"
                                        required
                                        maxLength={MAX_NOMBRE_LENGTH}
                                        value={nombre}
                                        onKeyDown={manejarSonidoTecla}
                                        onChange={(e) => {
                                            setNombre(e.target.value);
                                            if (error) setError(null);
                                        }}
                                        placeholder="Ej. Sofía Vanegas"
                                        className="parchment-inset w-full rounded-xl px-3.5 py-2.5 text-sm text-[#2b2118] placeholder:text-[#8f7455] transition focus:border-[#b8292f] focus:ring-2 focus:ring-[#b8292f]/20 focus:outline-none"
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="ciudad"
                                        className="mb-1.5 block text-xs font-bold tracking-wide text-[#4a3623] uppercase"
                                    >
                                        Tu ciudad
                                    </label>
                                    <input
                                        id="ciudad"
                                        name="ciudad"
                                        type="text"
                                        required
                                        maxLength={MAX_CIUDAD_LENGTH}
                                        value={ciudad}
                                        onKeyDown={manejarSonidoTecla}
                                        onChange={(e) => {
                                            setCiudad(e.target.value);
                                            if (error) setError(null);
                                        }}
                                        placeholder="Ej. Ciudad de México"
                                        className="parchment-inset w-full rounded-xl px-3.5 py-2.5 text-sm text-[#2b2118] placeholder:text-[#8f7455] transition focus:border-[#b8292f] focus:ring-2 focus:ring-[#b8292f]/20 focus:outline-none"
                                    />
                                </div>
                            </div>

                            {/* Deseo principal + Estilo de Santa */}
                            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                                <div className="flex flex-col">
                                    <div className="mb-1.5 flex min-h-4 items-center justify-between gap-2">
                                        <label
                                            htmlFor="deseo"
                                            className="truncate text-xs font-bold tracking-wide text-[#4a3623] uppercase"
                                        >
                                            Deseo{" "}
                                            <span className="font-normal text-[#8f7455] lowercase">
                                                (opcional)
                                            </span>
                                        </label>
                                        <span className="shrink-0 font-mono text-[11px] font-semibold tabular-nums text-[#6b533b]">
                                            {deseo.length}/{MAX_DESEO_LENGTH}
                                        </span>
                                    </div>
                                    <input
                                        id="deseo"
                                        name="deseo"
                                        type="text"
                                        maxLength={MAX_DESEO_LENGTH}
                                        value={deseo}
                                        onKeyDown={manejarSonidoTecla}
                                        onChange={(e) => {
                                            setDeseo(e.target.value);
                                            if (error) setError(null);
                                        }}
                                        placeholder="Ej. Un telescopio para ver estrellas"
                                        className="parchment-inset mt-auto h-[42px] w-full rounded-xl px-3.5 text-sm text-[#2b2118] placeholder:text-[#8f7455] transition focus:border-[#b8292f] focus:ring-2 focus:ring-[#b8292f]/20 focus:outline-none"
                                    />
                                </div>

                                <div className="flex flex-col">
                                    <div className="mb-1.5 flex min-h-4 items-center justify-between gap-2">
                                        <label
                                            htmlFor="estilo"
                                            className="truncate text-xs font-bold tracking-wide text-[#4a3623] uppercase"
                                        >
                                            Estilo de Santa
                                        </label>
                                    </div>
                                    <select
                                        id="estilo"
                                        name="estilo"
                                        value={estilo}
                                        onChange={(e) => {
                                            setEstilo(e.target.value as EstiloSantaId);
                                            playPaperTap(sonidoActivo);
                                        }}
                                        className="parchment-inset mt-auto h-[42px] w-full cursor-pointer rounded-xl px-3.5 text-sm text-[#2b2118] transition focus:border-[#b8292f] focus:ring-2 focus:ring-[#b8292f]/20 focus:outline-none"
                                    >
                                        {ESTILOS_SANTA_OPCIONES.map((op) => (
                                            <option key={op.id} value={op.id}>
                                                {op.etiqueta}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Carta rayada */}
                            <div>
                                <div className="mb-1.5 flex items-center justify-between gap-2">
                                    <label
                                        htmlFor="carta"
                                        className="block text-xs font-bold tracking-wide text-[#4a3623] uppercase"
                                    >
                                        Tu carta para Santa
                                    </label>
                                    <div className="flex items-center gap-2.5">
                                        {carta.length > 0 && (
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setCarta("");
                                                    playPaperTap(sonidoActivo);
                                                }}
                                                className="cursor-pointer text-xs font-semibold text-[#b8292f] underline-offset-2 hover:underline"
                                            >
                                                Limpiar
                                            </button>
                                        )}
                                        <span className="font-mono text-xs font-semibold tabular-nums text-[#6b533b]">
                      {carta.length}/{MAX_CARTA_LENGTH}
                    </span>
                                    </div>
                                </div>

                                <textarea
                                    id="carta"
                                    name="carta"
                                    required
                                    rows={5}
                                    maxLength={MAX_CARTA_LENGTH}
                                    value={carta}
                                    onKeyDown={manejarSonidoTecla}
                                    onChange={(e) => {
                                        setCarta(e.target.value);
                                        if (error) setError(null);
                                    }}
                                    placeholder="Querido Santa, este año quiero compartir..."
                                    className="parchment-inset parchment-ruled w-full resize-y rounded-xl px-3.5 py-2 text-sm text-[#2b2118] placeholder:text-[#8f7455] transition focus:border-[#b8292f] focus:ring-2 focus:ring-[#b8292f]/20 focus:outline-none"
                                />

                                {/* Barra de progreso */}
                                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#9a7644]/20">
                                    <div
                                        className="h-full rounded-full bg-gradient-to-r from-[#194a38] via-[#d4a34a] to-[#b8292f] transition-all duration-200"
                                        style={{width: `${porcentajeCarta}%`}}
                                    />
                                </div>
                            </div>

                            {/* Estampillas de ideas rápidas */}
                            <div>
                                <p className="mb-2 text-[11px] font-bold tracking-wide text-[#6b533b] uppercase">
                                    Estampillas de inspiración rápida:
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {SUGERENCIAS_CARTA.map((sugerencia) => (
                                        <button
                                            key={sugerencia.etiqueta}
                                            type="button"
                                            onClick={() => aplicarSugerencia(sugerencia.texto)}
                                            className="stamp-chip cursor-pointer rounded-lg px-2.5 py-1 text-xs font-semibold"
                                        >
                                            ✦ {sugerencia.etiqueta}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {error && (
                                <div
                                    role="alert"
                                    className="rounded-xl border border-[#b8292f]/35 bg-[#b8292f]/10 px-3.5 py-2.5 text-xs font-semibold text-[#8f1d22]"
                                >
                                    {error}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={enviando}
                                className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-b from-[#c93238] to-[#9b1c22] px-5 py-3.5 text-sm font-bold text-[#fdf8ee] shadow-[0_12px_24px_-8px_rgba(155,28,34,0.55),inset_0_1px_0_rgba(255,255,255,0.3)] transition hover:from-[#d4393f] hover:to-[#a81f26] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-65"
                            >
                                {enviando ? (
                                    <>
                                        <span
                                            className="h-4 w-4 animate-spin rounded-full border-2 border-[#fdf8ee]/35 border-t-[#fdf8ee]"/>
                                        <span>Sellando y enviando...</span>
                                    </>
                                ) : (
                                    <>
                                        <span aria-hidden="true">✉️</span>
                                        <span>Sellar y enviar al Polo Norte</span>
                                    </>
                                )}
                            </button>
                        </form>
                    </section>

                    {/* Panel derecho: Buzón Postal y Archivo */}
                    <section className="lg:col-span-7">
                        {/* Barra de pestañas */}
                        <div
                            className={`mb-4 flex flex-col gap-3 rounded-2xl border p-4 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between ${
                                isDay
                                    ? "border-amber-900/20 bg-[#fdf8ee]/85 text-[#2b2118] shadow-sm"
                                    : "border-white/20 bg-slate-950/55 text-white"
                            }`}
                        >
                            <div>
                                <h2 className="font-serif text-lg font-bold tracking-tight sm:text-xl">
                                    Buzón Postal Navideño
                                </h2>
                                <p
                                    className={`text-xs ${
                                        isDay ? "text-[#6b533b]" : "text-slate-200/85"
                                    }`}
                                >
                                    Abre tu postal o explora las cartas recientes
                                </p>
                            </div>

                            <div
                                role="tablist"
                                aria-label="Opciones del buzón"
                                onKeyDown={manejarTecladoTabs}
                                className={`inline-flex self-start rounded-full border p-1 sm:self-auto ${
                                    isDay
                                        ? "border-amber-900/20 bg-[#efe2c8]/80"
                                        : "border-white/20 bg-slate-900/70"
                                }`}
                            >
                                <button
                                    ref={tabPostalRef}
                                    id="tab-postal"
                                    type="button"
                                    role="tab"
                                    aria-selected={tabActiva === "postal"}
                                    aria-controls="panel-postal"
                                    tabIndex={tabActiva === "postal" ? 0 : -1}
                                    onClick={() => {
                                        setTabActiva("postal");
                                        playPaperTap(sonidoActivo);
                                    }}
                                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition sm:text-sm ${
                                        tabActiva === "postal"
                                            ? "bg-[#b8292f] text-[#fdf8ee] shadow-sm"
                                            : isDay
                                                ? "text-[#4a3623] hover:text-[#2b2118]"
                                                : "text-slate-200 hover:text-white"
                                    }`}
                                >
                                    Postal de Santa
                                </button>
                                <button
                                    ref={tabRecientesRef}
                                    id="tab-recientes"
                                    type="button"
                                    role="tab"
                                    aria-selected={tabActiva === "recientes"}
                                    aria-controls="panel-recientes"
                                    tabIndex={tabActiva === "recientes" ? 0 : -1}
                                    onClick={() => {
                                        setTabActiva("recientes");
                                        playPaperTap(sonidoActivo);
                                        void cargarCartasRecientes();
                                    }}
                                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition sm:text-sm ${
                                        tabActiva === "recientes"
                                            ? "bg-[#194a38] text-[#fdf8ee] shadow-sm"
                                            : isDay
                                                ? "text-[#4a3623] hover:text-[#2b2118]"
                                                : "text-slate-200 hover:text-white"
                                    }`}
                                >
                                    Cartas recientes
                                    <span
                                        className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${
                                            tabActiva === "recientes"
                                                ? "bg-white/20 text-white"
                                                : isDay
                                                    ? "bg-[#9a7644]/20 text-[#3c2817]"
                                                    : "bg-white/15 text-white"
                                        }`}
                                    >
                    {cartasRecientes.length}
                  </span>
                                </button>
                            </div>
                        </div>

                        {/* Tab 1: Postal de Santa */}
                        {tabActiva === "postal" && (
                            <div
                                id="panel-postal"
                                role="tabpanel"
                                aria-labelledby="tab-postal"
                                className="relative"
                            >
                                {mostrarChispas && <GoldenSparkles/>}
                                {enviando ? (
                                    <EnvelopeDelivery/>
                                ) : postalActual ? (
                                    <InteractivePostcard
                                        key={postalActual.id}
                                        postal={postalActual}
                                        formatearFecha={formatearFecha}
                                        onFlipSound={() => playPaperTap(sonidoActivo)}
                                        onDownloadSound={() => playPaperTap(sonidoActivo)}
                                    />
                                ) : (
                                    <div className="airmail-frame">
                                        <div
                                            className="parchment-card flex min-h-[360px] flex-col items-center justify-center rounded-[1.1rem] p-8 text-center">
                                            <WaxSeal size={66} className="mb-4"/>
                                            <h3 className="font-serif text-xl font-bold text-[#2b2118] sm:text-2xl">
                                                Tu postal del Polo Norte aparecerá aquí
                                            </h3>
                                            <p className="mt-2 max-w-md text-sm leading-relaxed text-[#6b533b]">
                                                Completa tu carta en el pergamino de la izquierda y
                                                presiona{" "}
                                                <strong className="font-semibold text-[#b8292f]">
                                                    Sellar y enviar al Polo Norte
                                                </strong>{" "}
                                                para recibir una postal doble cara firmada por Santa.
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Tab 2: Archivo de Cartas Recientes */}
                        {tabActiva === "recientes" && (
                            <div
                                id="panel-recientes"
                                role="tabpanel"
                                aria-labelledby="tab-recientes"
                                className="animate-card-enter"
                            >
                                {cargandoRecientes ? (
                                    <div
                                        className="parchment-card flex min-h-[300px] items-center justify-center rounded-2xl p-8 text-sm font-medium text-[#6b533b]">
                                        Consultando el archivador postal del Polo Norte...
                                    </div>
                                ) : errorRecientes && cartasRecientes.length === 0 ? (
                                    <div
                                        className="parchment-card flex min-h-[300px] flex-col items-center justify-center rounded-2xl p-8 text-center">
                                        <p className="font-serif text-lg font-bold text-[#2b2118]">
                                            {errorRecientes}
                                        </p>
                                        <button
                                            type="button"
                                            onClick={() => void cargarCartasRecientes()}
                                            className="mt-4 cursor-pointer rounded-full bg-[#194a38] px-4 py-2 text-xs font-semibold text-[#fdf8ee] transition hover:bg-[#133a2c]"
                                        >
                                            Reintentar
                                        </button>
                                    </div>
                                ) : cartasRecientes.length === 0 ? (
                                    <div
                                        className="parchment-card flex min-h-[300px] flex-col items-center justify-center rounded-2xl p-8 text-center">
                    <span aria-hidden="true" className="mb-3 text-3xl">
                      📮
                    </span>
                                        <p className="font-serif text-lg font-bold text-[#2b2118]">
                                            Aún no hay cartas archivadas
                                        </p>
                                        <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-[#6b533b]">
                                            Sé el primero en enviar una carta al taller de Santa para
                                            inaugurar el buzón de hoy.
                                        </p>
                                    </div>
                                ) : (
                                    <div className="space-y-3.5">
                                        {/* Buscador y filtros por estilo */}
                                        <div className="parchment-card flex flex-col gap-2.5 rounded-2xl p-3 sm:flex-row sm:items-center sm:justify-between">
                                            <input
                                                type="search"
                                                aria-label="Buscar cartas por nombre, ciudad o deseo"
                                                value={busquedaRecientes}
                                                onChange={(e) => setBusquedaRecientes(e.target.value)}
                                                placeholder="Buscar por nombre, ciudad o deseo..."
                                                className="parchment-inset h-9 w-full rounded-xl px-3 text-xs text-[#2b2118] placeholder:text-[#8f7455] focus:border-[#b8292f] focus:ring-2 focus:ring-[#b8292f]/20 focus:outline-none sm:max-w-xs"
                                            />
                                            <div className="flex flex-wrap items-center gap-1.5">
                                                {(
                                                    [
                                                        {id: "todos", label: "Todos"},
                                                        {id: "clasico", label: "Clásico"},
                                                        {id: "elfos", label: "Elfos"},
                                                        {id: "poetico", label: "Poético"},
                                                    ] as const
                                                ).map((op) => {
                                                    const activo = filtroEstilo === op.id;
                                                    return (
                                                        <button
                                                            key={op.id}
                                                            type="button"
                                                            onClick={() => {
                                                                setFiltroEstilo(op.id);
                                                                playPaperTap(sonidoActivo);
                                                            }}
                                                            className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                                                                activo
                                                                    ? "bg-[#194a38] text-[#fdf8ee] shadow-xs"
                                                                    : "border border-[#9a7644]/30 bg-[#fffaf0]/80 text-[#4a3623] hover:bg-[#f7ebd4]"
                                                            }`}
                                                        >
                                                            {op.label}
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </div>

                                        {cartasFiltradas.length === 0 ? (
                                            <div className="parchment-card flex min-h-[220px] flex-col items-center justify-center rounded-2xl p-6 text-center">
                                                <p className="font-serif text-base font-bold text-[#2b2118]">
                                                    No hay cartas que coincidan con tu búsqueda
                                                </p>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setBusquedaRecientes("");
                                                        setFiltroEstilo("todos");
                                                        playPaperTap(sonidoActivo);
                                                    }}
                                                    className="mt-3 cursor-pointer rounded-full bg-[#194a38] px-4 py-1.5 text-xs font-semibold text-[#fdf8ee] transition hover:bg-[#133a2c]"
                                                >
                                                    Limpiar filtros
                                                </button>
                                            </div>
                                        ) : (
                                            <ul className="paper-scroll grid max-h-[540px] grid-cols-1 gap-3.5 overflow-y-auto p-1 sm:grid-cols-2">
                                                {cartasFiltradas.map((item, idx) => {
                                            const seleccionada = postalActual?.id === item.id;
                                            const tiltClass =
                                                idx % 2 === 0 ? "-rotate-[0.6deg]" : "rotate-[0.6deg]";
                                            return (
                                                <li key={item.id}>
                                                    <button
                                                        type="button"
                                                        onClick={() => seleccionarCartaReciente(item)}
                                                        className={`parchment-card w-full cursor-pointer rounded-2xl p-4 text-left transition duration-200 hover:rotate-0 hover:-translate-y-0.5 ${tiltClass} ${
                                                            seleccionada
                                                                ? "ring-2 ring-[#b8292f]"
                                                                : ""
                                                        }`}
                                                    >
                                                        <div className="flex items-start justify-between gap-2.5">
                                                            <div className="flex min-w-0 items-center gap-2.5">
                                <span
                                    aria-hidden="true"
                                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold shadow-xs ${obtenerColorAvatar(item.nombre)}`}
                                >
                                  {item.nombre.charAt(0).toUpperCase()}
                                </span>
                                                                <div className="min-w-0">
                                                                    <p className="truncate font-serif text-sm font-bold text-[#2b2118]">
                                                                        {item.nombre}
                                                                    </p>
                                                                    <p className="truncate text-xs text-[#6b533b]">
                                                                        {item.ciudad}
                                                                    </p>
                                                                </div>
                                                            </div>

                                                            <span
                                                                className="shrink-0 font-mono text-[10px] font-semibold text-[#7c5832]">
                                {formatearFecha(item.createdAt ?? item.fecha ?? "")}
                              </span>
                                                        </div>

                                                        <p className="mt-3 line-clamp-2 font-script text-base leading-snug text-[#4a3623]">
                                                            &ldquo;{item.carta ?? item.respuesta}&rdquo;
                                                        </p>

                                                        {item.deseo && (
                                                            <p className="mt-2 truncate rounded-lg border border-[#9a7644]/25 bg-[#fffaf0]/70 px-2.5 py-1 text-[11px] font-semibold text-[#6b533b]">
                                                                ✦ Deseo: {item.deseo}
                                                            </p>
                                                        )}

                                                        <div
                                                            className="mt-3 flex items-center justify-between border-t border-dashed border-[#9a7644]/30 pt-2">
                              <span className="text-[11px] font-bold text-[#194a38]">
                                {seleccionada
                                    ? "Postal abierta ✓"
                                    : "Abrir postal →"}
                              </span>
                                                            <span className="text-xs" aria-hidden="true">
                                💌
                              </span>
                                                        </div>
                                                    </button>
                                                </li>
                                            );
                                        })}
                                            </ul>
                                        )}
                                    </div>
                                )}
                            </div>
                        )}
                    </section>
                </div>
            </main>
        </>
    );
}
