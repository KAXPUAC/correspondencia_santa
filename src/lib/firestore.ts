import {FieldValue, Firestore, Timestamp} from "@google-cloud/firestore";
import type {CartaResumen, DatosCarta} from "@/lib/santa";

const PROJECT_ID = process.env.GOOGLE_CLOUD_PROJECT ?? "gdp-event-tpibkc";
const COLLECTION_CARTAS = "cartas";

declare global {
    var __santaFirestore: Firestore | undefined;
}

function getFirestoreClient(): Firestore {
    if (!globalThis.__santaFirestore) {
        // Usa Application Default Credentials (ADC), sin API keys ni archivos JSON.
        globalThis.__santaFirestore = new Firestore({
            projectId: PROJECT_ID,
        });
    }
    return globalThis.__santaFirestore;
}

function formatCreatedAt(value: unknown): string {
    if (value instanceof Timestamp) {
        return value.toDate().toISOString();
    }
    if (value instanceof Date) {
        return value.toISOString();
    }
    if (typeof value === "string") {
        return value;
    }
    return "";
}

/**
 * Guarda una carta y la respuesta de Santa en la colección `cartas` de Firestore.
 */
export async function guardarCartaEnFirestore(
    datos: DatosCarta & { respuesta: string }
): Promise<string> {
    const db = getFirestoreClient();
    const docData: Record<string, unknown> = {
        nombre: datos.nombre,
        ciudad: datos.ciudad,
        carta: datos.carta,
        respuesta: datos.respuesta,
        createdAt: FieldValue.serverTimestamp(),
    };

    if (datos.deseo) {
        docData.deseo = datos.deseo;
    }
    if (datos.estilo) {
        docData.estilo = datos.estilo;
    }

    const docRef = await db.collection(COLLECTION_CARTAS).add(docData);
    return docRef.id;
}

/**
 * Obtiene las cartas más recientes de Firestore ordenadas por `createdAt` descendente.
 * Devuelve únicamente `id`, `nombre`, `ciudad`, `respuesta` y `createdAt`.
 */
export async function obtenerCartasRecientesFirestore(
    limite = 20
): Promise<CartaResumen[]> {
    const db = getFirestoreClient();
    const snapshot = await db
        .collection(COLLECTION_CARTAS)
        .orderBy("createdAt", "desc")
        .limit(limite)
        .get();

    return snapshot.docs.map((doc) => {
        const data = doc.data();
        const item: CartaResumen = {
            id: doc.id,
            nombre: typeof data.nombre === "string" ? data.nombre : "",
            ciudad: typeof data.ciudad === "string" ? data.ciudad : "",
            respuesta: typeof data.respuesta === "string" ? data.respuesta : "",
            createdAt: formatCreatedAt(data.createdAt),
        };
        if (typeof data.deseo === "string" && data.deseo.trim()) {
            item.deseo = data.deseo.trim();
        }
        if (typeof data.estilo === "string" && data.estilo.trim()) {
            item.estilo = data.estilo.trim();
        }
        return item;
    });
}
