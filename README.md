# La Correspondencia de Santa

Aplicación web interactiva con temática navideña (*Oficina Postal Mágica del Polo Norte*) donde cualquier persona puede escribir una carta a Santa Claus, elegir su deseo principal y el estilo de respuesta, recibir al instante una postal personalizada generada con IA, descargarla en PNG y consultar las cartas recientes.

- **App en vivo (Cloud Run):** https://correspondencia-santa-nry57blvhq-uc.a.run.app
- **Especificación técnica:** [SPEC.md](./SPEC.md)

## Stack técnico

- **Frontend y API:** Next.js `16.5.1` (App Router, `output: "standalone"`), React `19.3.1`, TypeScript, Tailwind CSS `4.3.3`
- **IA Generativa:** `@google/genai` sobre **Vertex AI** (`gemini-3.8-flash`, `location: "global"`)
- **Base de datos:** **Google Cloud Firestore** (`@google-cloud/firestore`, colección `cartas`)
- **Audio y gráficos:** Web Audio API nativo y HTML5 Canvas (descarga de postal en PNG)
- **Despliegue:** Google Cloud Run (`node:22-alpine`, puerto `8080`)

## Funcionalidades principales

- **Formulario de pergamino:** Nombre, ciudad, carta (hasta 500 caracteres), deseo principal opcional (hasta 100 caracteres), selector de estilo de Santa (*Sorpresa*, *Clásico y Cálido*, *Divertido con Elfos*, *Poético y Mágico*) y estampillas de inspiración rápida.
- **Entrega animada y postal 3D:** Sobre aéreo con animación táctil de sello de lacre, chispas doradas, postal doble cara con giro 3D, copia al portapapeles y descarga en PNG.
- **Cartas recientes:** Historial persistido en Cloud Firestore (`GET /api/cartas`) con búsqueda por texto y filtro por estilo.
- **Ambientación Día / Noche y audio:** Paisaje invernal adaptable (*Taller de Día* / *Noche Polar*), nieve animada y efectos de sonido/música generados con Web Audio API.
- **Seguridad y validación:** Validación compartida en cliente y servidor (`src/lib/santa.ts`), aislamiento del texto del usuario en `<carta_recibida>` y rate limiting por IP (`10` solicitudes por minuto).

## Desarrollo local

Requisitos: Node.js 22+, `pnpm` y credenciales ADC de Google Cloud (`gcloud auth application-default login`) con permisos de Vertex AI (`roles/aiplatform.user`) y Firestore (`roles/datastore.user`).

```bash
pnpm install
pnpm dev
```

Abre `http://localhost:3000`.

### Verificación

```bash
pnpm test
pnpm lint
pnpm build
```
