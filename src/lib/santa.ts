export const MAX_NOMBRE_LENGTH = 80;
export const MAX_CIUDAD_LENGTH = 80;
export const MAX_DESEO_LENGTH = 100;
export const MAX_CARTA_LENGTH = 500;

export type EstiloSantaId = "aleatorio" | "clasico" | "elfos" | "poetico";

export interface OpcionEstiloSanta {
    id: EstiloSantaId;
    etiqueta: string;
}

export const ESTILOS_SANTA_OPCIONES: OpcionEstiloSanta[] = [
    {id: "aleatorio", etiqueta: "Sorpresa (aleatorio)"},
    {id: "clasico", etiqueta: "Clásico y Cálido"},
    {id: "elfos", etiqueta: "Divertido con Elfos"},
    {id: "poetico", etiqueta: "Poético y Mágico"},
];

export function obtenerEtiquetaEstilo(estilo?: string): string | null {
    if (!estilo || estilo === "aleatorio") return null;
    const encontrada = ESTILOS_SANTA_OPCIONES.find((op) => op.id === estilo);
    return encontrada?.etiqueta ?? null;
}

export interface DatosCarta {
    nombre: string;
    ciudad: string;
    carta: string;
    deseo?: string;
    estilo?: EstiloSantaId;
}

export interface CartaResumen {
    id: string;
    nombre: string;
    ciudad: string;
    respuesta: string;
    createdAt: string;
    deseo?: string;
    estilo?: string;
}

export interface CartaGuardada {
    id: string;
    nombre: string;
    ciudad: string;
    carta?: string;
    respuesta: string;
    fecha?: string;
    createdAt?: string;
    deseo?: string;
    estilo?: string;
}

export type ValidacionCartaResult =
    | { ok: true; datos: DatosCarta }
    | { ok: false; error: string };

/**
 * Valida y normaliza los campos de entrada de una carta para Santa.
 */
export function validarDatosCarta(raw: Record<string, unknown>): ValidacionCartaResult {
    const nombre = typeof raw.nombre === "string" ? raw.nombre.trim() : "";
    const ciudad = typeof raw.ciudad === "string" ? raw.ciudad.trim() : "";
    const carta = typeof raw.carta === "string" ? raw.carta.trim() : "";
    const deseo = typeof raw.deseo === "string" ? raw.deseo.trim() : "";
    const estiloRaw = typeof raw.estilo === "string" ? raw.estilo.trim() : "aleatorio";
    const estilo: EstiloSantaId =
        estiloRaw === "clasico" || estiloRaw === "elfos" || estiloRaw === "poetico"
            ? estiloRaw
            : "aleatorio";

    if (!nombre || !ciudad || !carta) {
        return {
            ok: false,
            error:
                "Por favor completa los tres campos: tu nombre, tu ciudad y tu carta para Santa.",
        };
    }

    if (nombre.length > MAX_NOMBRE_LENGTH) {
        return {
            ok: false,
            error: `Tu nombre no puede superar los ${MAX_NOMBRE_LENGTH} caracteres.`,
        };
    }

    if (ciudad.length > MAX_CIUDAD_LENGTH) {
        return {
            ok: false,
            error: `Tu ciudad no puede superar los ${MAX_CIUDAD_LENGTH} caracteres.`,
        };
    }

    if (deseo.length > MAX_DESEO_LENGTH) {
        return {
            ok: false,
            error: `Tu deseo principal no puede superar los ${MAX_DESEO_LENGTH} caracteres.`,
        };
    }

    if (carta.length > MAX_CARTA_LENGTH) {
        return {
            ok: false,
            error: `Tu carta no puede superar los ${MAX_CARTA_LENGTH} caracteres.`,
        };
    }

    return {
        ok: true,
        datos: {
            nombre,
            ciudad,
            carta,
            deseo: deseo || undefined,
            estilo,
        },
    };
}
