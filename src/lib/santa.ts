export const MAX_CARTA_LENGTH = 500;
const MAX_STORED_CARTAS = 50;

export interface DatosCarta {
    nombre: string;
    ciudad: string;
    carta: string;
}

export interface CartaResumen {
    id: string;
    nombre: string;
    ciudad: string;
    respuesta: string;
    createdAt: string;
}

export interface CartaGuardada {
    id: string;
    nombre: string;
    ciudad: string;
    carta?: string;
    respuesta: string;
    fecha?: string;
    createdAt?: string;
}

type PlantillaRespuesta = (datos: DatosCarta) => string;

const PLANTILLAS_SANTA: PlantillaRespuesta[] = [
    ({nombre, ciudad}) =>
        `Querido/a ${nombre}, ¡jo, jo, jo! Muchas gracias por tu hermosa carta enviada desde ${ciudad}. Esta mañana los elfos la colocaron sobre mi escritorio junto a una taza de chocolate caliente, y no pude evitar sonreír al leerla. Ya estamos preparando el trineo y Rodolfo tiene la nariz más brillante que nunca para guiar nuestro viaje hacia ${ciudad}. Sigue llenando tus días de bondad y alegría. Con todo mi cariño, Santa Claus.`,

    ({nombre, ciudad}) =>
        `¡Hola, ${nombre}! Qué alegría tan grande recibir tu carta desde ${ciudad}. Los elfos del taller detuvieron un momento las máquinas de juguetes para celebrar tus palabras. Gracias por tomarte el tiempo de escribirme; he guardado tu mensaje en mi bolsillo especial antes de revisar las riendas del trineo. Rodolfo y los demás renos ya practican su vuelo nocturno rumbo a ${ciudad}. ¡Feliz Navidad y un abrazo enorme desde el Polo Norte!`,

    ({nombre, ciudad}) =>
        `Mi estimado/a ${nombre} en ${ciudad}: agradezco de corazón la carta que me enviaste. Aquí en el Polo Norte nieva suavemente mientras los elfos envuelven los últimos regalos y cantan villancicos. Tu carta nos dio energía extra para pulir cada detalle del trineo antes de partir. Rodolfo ya preguntó cuándo despegamos hacia ${ciudad} para saludarte desde los cielos. Mantén viva la magia de estas fiestas. Atentamente, Santa.`,

    ({nombre, ciudad}) =>
        `¡Jo, jo, jo! Querido/a ${nombre}, tu carta desde ${ciudad} llegó volando hasta nuestro buzón nevado. Gracias por compartir tus deseos con tanta calidez. Los elfos se emocionaron muchísimo al leerla y me pidieron que te mande un saludo especial desde el taller. Muy pronto subiré al trineo junto a Rodolfo para iluminar la noche sobre ${ciudad}. Nunca dejes de creer en la magia de compartir. Tu amigo, Santa Claus.`,

    ({nombre, ciudad}) =>
        `Saludos muy especiales hasta ${ciudad}, querido/a ${nombre}. Muchas gracias por tu carta tan sincera y festiva. Esta noche estuve revisando el mapa de rutas con Rodolfo y los elfos mientras preparábamos el trineo para la gran travesía. Leer mensajes como el tuyo hace que todo el trabajo del año valga la pena. Te envío mis mejores deseos de paz, risas y unión familiar en ${ciudad}. Con afecto, Santa.`,
];

/**
 * Genera una respuesta cálida y festiva de Santa Claus en español.
 *
 * Punto de extensión: esta función está aislada para poder reemplazarse
 * fácilmente en el futuro por una llamada asíncrona a un modelo de IA.
 */
export function generarRespuesta({nombre, ciudad, carta}: DatosCarta): string {
    const semilla =
        nombre.length +
        ciudad.length +
        carta.length +
        Math.floor(Math.random() * PLANTILLAS_SANTA.length);
    const indice = Math.abs(semilla) % PLANTILLAS_SANTA.length;

    return PLANTILLAS_SANTA[indice]({nombre, ciudad, carta});
}

declare global {
    var __santaCartasStore: CartaGuardada[] | undefined;
}

function getStore(): CartaGuardada[] {
    if (!globalThis.__santaCartasStore) {
        globalThis.__santaCartasStore = [];
    }
    return globalThis.__santaCartasStore;
}

/**
 * Guarda una carta y su respuesta al inicio de la lista en memoria.
 */
export function guardarCarta(datos: DatosCarta, respuesta: string): CartaGuardada {
    const nuevaCarta: CartaGuardada = {
        id: crypto.randomUUID(),
        nombre: datos.nombre,
        ciudad: datos.ciudad,
        carta: datos.carta,
        respuesta,
        fecha: new Date().toISOString(),
    };

    const store = getStore();
    store.unshift(nuevaCarta);
    if (store.length > MAX_STORED_CARTAS) {
        store.length = MAX_STORED_CARTAS;
    }

    return nuevaCarta;
}

/**
 * Devuelve una copia de las cartas recientes almacenadas en memoria.
 */
export function obtenerCartasRecientes(): CartaGuardada[] {
    return [...getStore()];
}
