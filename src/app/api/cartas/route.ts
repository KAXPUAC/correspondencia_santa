import {connection, NextResponse} from "next/server";
import {obtenerCartasRecientesFirestore} from "@/lib/firestore";

export async function GET() {
    await connection();

    try {
        const cartas = await obtenerCartasRecientesFirestore(20);
        return NextResponse.json({cartas});
    } catch (err) {
        console.error("Error obteniendo cartas recientes de Firestore:", err);
        return NextResponse.json(
            {error: "No pudimos consultar las cartas recientes."},
            {status: 500}
        );
    }
}
