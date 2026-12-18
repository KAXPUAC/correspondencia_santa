# SPEC — La Correspondencia de Santa

## 1. Objetivo

**La Correspondencia de Santa** es una aplicación web interactiva con temática navideña (*Oficina Postal Mágica del Polo Norte*) en la que cualquier persona puede escribir una carta dirigida a Santa Claus indicando su nombre, ciudad y mensaje, recibir de inmediato una respuesta personalizada generada con IA en formato de postal doble cara del Polo Norte, descargarla en PNG y consultar las cartas enviadas recientemente.

El proyecto está diseñado con una arquitectura limpia y contenedorizada para ejecutarse tanto en desarrollo local como en producción sobre **Google Cloud Run**.

---

## 2. Stack técnico

- **Framework**: Next.js `16.5.1` (App Router, `output: "standalone"`)
- **Lenguaje**: TypeScript `^5`
- **UI**: React `19.3.1` y Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`)
- **IA Generativa**: `@google/genai` `^3.9.0` (Vertex AI, `location: "global"`, modelo `gemini-3.8-flash`)
- **Base de datos**: Cloud Firestore (`@google-cloud/firestore` `^9.4.1`, colección `cartas`)
- **Pruebas**: Runner nativo de Node.js (`node --test` vía `pnpm test`)
- **Audio**: Web Audio API nativo (sin archivos MP3 ni librerías externas)
- **Gestor de paquetes**: `pnpm` (`pnpm@12.14.0`, con `pnpm-workspace.yaml` configurando `allowBuilds` incluyendo `protobufjs: false`)
- **Runtime / Contenedor**: Node.js (`node:22-alpine` en producción, puerto `8080`, `HOSTNAME="0.0.0.0"`)
- **Despliegue**: Google Cloud Run (servicio `correspondencia-santa`, región `us-central1`, proyecto `gdp-event-tpibkc`)

---

## 3. Funcionalidades

### Encabezado, Switch Día/Noche y Audio
- Barra superior ([src/components/FairyLightsHeader.tsx](src/components/FairyLightsHeader.tsx)) con guirnalda de luces animadas, estado en vivo de la oficina postal y **cuenta regresiva a Navidad**.
- **Switch Taller de Día / Noche Polar**: cambia en tiempo real el paisaje, iluminación y contraste de la interfaz.
- **Controles de Música y Sonido** ([src/lib/sound.ts](src/lib/sound.ts)): música navideña ambiental estilo caja de música (*Jingle Bells*), sonido de máquina de escribir vintage al teclear, clic de papel, sello de lacre y campanillas al recibir la postal.

### Formulario de envío (Pergamino)
- Ubicado en el panel izquierdo de [src/app/page.tsx](src/app/page.tsx) con diseño táctil de papel pergamino rayado y sello de lacre ([src/components/WaxSeal.tsx](src/components/WaxSeal.tsx)).
- Incluye tres campos obligatorios (`Tu nombre` y `Tu ciudad` hasta 80 caracteres cada uno, y `Tu carta para Santa` hasta 500 caracteres con contador en vivo `X/500`, barra de progreso y botón **Limpiar**).
- Incluye dos campos opcionales alineados en fila: **Deseo principal** (hasta 100 caracteres) y **Estilo de respuesta de Santa** (`Sorpresa (aleatorio)`, `Clásico y Cálido`, `Divertido con Elfos`, `Poético y Mágico`).
- Incluye **estampillas de inspiración rápida** (*Paz y alegría*, *Libro y chocolate*, *Salud y magia*, *Saludo a Rodolfo*) que insertan o complementan el texto de la carta sin exceder el límite de 500 caracteres.
- Botón **"Sellar y enviar al Polo Norte"** con animación táctil de sello de lacre, control de tasa por IP (rate limiting) y validación compartida en cliente y servidor (`POST /api/carta`).

### Entrega Animada y Postal 3D de Santa
- Durante el envío, [src/components/EnvelopeDelivery.tsx](src/components/EnvelopeDelivery.tsx) muestra un sobre aéreo flotante con animación táctil de sello de lacre y un rastreador en 3 etapas.
- Al llegar la respuesta, se dispara una ráfaga de chispas doradas ([src/components/GoldenSparkles.tsx](src/components/GoldenSparkles.tsx)) y se muestra la postal doble cara en [src/components/InteractivePostcard.tsx](src/components/InteractivePostcard.tsx):
  - **Frente**: Borde de correo aéreo navideño, matasellos del Polo Norte, estampilla perforada, insignia con el estilo aplicado, código de rastreo (`NP-2026-XXXX`), texto generado por Santa en tipografía `Playfair Display`, firma caligráfica en `Caveat`, sello de lacre y botones **Copiar** / **Descargar PNG** (incluye el deseo si fue indicado) / **Voltear postal**.
  - **Reverso**: Certificado de la **Lista Oficial de los Buenos** con nombre, ciudad, código de rastreo y fecha (`dd/mm/yyyy`, 24h).

### Cartas recientes
- Ubicada en la pestaña **"Cartas recientes"** del buzón postal navideño (con contador tipo píldora).
- Se alimenta al cargar la página mediante `GET /api/cartas` (con botón de reintento ante errores de carga) y se actualiza automáticamente al enviar nuevas cartas.
- Incluye búsqueda por texto y filtro por estilo de Santa.
- Muestra tarjetas tipo archivador postal ligeramente inclinadas con avatar de inicial, nombre, ciudad, fecha (`dd/mm/yyyy`, 24h), extracto de la carta e indicador de postal abierta.

### Ambientación Día / Noche
- Paisaje invernal adaptable ([src/components/WinterLandscape.tsx](src/components/WinterLandscape.tsx)) para modo `night` (crepúsculo estrellado, luna, aurora boreal y estrellas fugaces) y modo `day` (cielo invernal luminoso con sol cálido), con renos a color, muñeco de nieve y lago congelado.
- Capa de nieve atmosférica translúcida ([src/components/Snowfall.tsx](src/components/Snowfall.tsx)) que respeta `prefers-reduced-motion: reduce`.

---

## 4. Estructura de archivos

```text
.
├── .dockerignore              # Exclusiones para builds de Docker
├── .gcloudignore              # Exclusiones para despliegues en Google Cloud
├── .gitignore                 # Exclusiones estándar de Next.js y archivos .env*
├── Dockerfile                 # Build multi-etapa con pnpm y salida standalone (puerto 8080)
├── next.config.ts             # Configuración de Next.js con output: "standalone"
├── package.json               # Dependencias y scripts del proyecto
├── pnpm-lock.yaml             # Lockfile de pnpm
├── pnpm-workspace.yaml        # Política allowBuilds de pnpm (incluye protobufjs: false)
├── public/                    # Activos estáticos
└── src/
    ├── app/
    │   ├── api/
    │   │   ├── carta/
    │   │   │   └── route.ts   # Endpoints GET y POST /api/carta (Vertex AI + Firestore + rate limit)
    │   │   └── cartas/
    │   │       └── route.ts   # Endpoint GET /api/cartas (consulta dinámica de cartas recientes)
    │   ├── favicon.ico        # Ícono navideño multi-resolución
    │   ├── globals.css        # Estilos de pergamino, correo aéreo, giro 3D y animaciones
    │   ├── layout.tsx         # Layout raíz (lang="es", Geist, Playfair Display y Caveat)
    │   └── page.tsx           # Interfaz principal Oficina Postal del Polo Norte
    ├── components/
    │   ├── EnvelopeDelivery.tsx    # Secuencia animada de sobre aéreo al enviar
    │   ├── FairyLightsHeader.tsx   # Luces, cuenta regresiva, switch Día/Noche y audio
    │   ├── GoldenSparkles.tsx      # Ráfaga de chispas doradas al abrir la postal
    │   ├── InteractivePostcard.tsx # Postal 3D doble cara con descarga en PNG
    │   ├── Snowfall.tsx            # Nieve atmosférica translúcida en CSS
    │   ├── WaxSeal.tsx             # Sello de lacre rojo 3D en SVG
    │   └── WinterLandscape.tsx     # Paisaje navideño SVG + CSS (Día y Noche)
    └── lib/
        ├── __tests__/
        │   ├── rate-limit.test.ts  # Pruebas unitarias de rate limiting
        │   └── santa.test.ts       # Pruebas unitarias de validación y estilos de cartas
        ├── firestore.ts       # Cliente y operaciones CRUD en Cloud Firestore
        ├── rate-limit.ts      # Limitador de tasa en memoria por IP
        ├── santa.ts           # Tipos, constantes, estilos y validación compartida
        └── sound.ts           # Sintetizador Web Audio API (música, tecleo, sello y chimes)
```

---

## 5. Cómo correr en local

### Requisitos previos
- Node.js 22 o superior
- `pnpm` habilitado
- Credenciales ADC de Google Cloud configuradas para Vertex AI y Cloud Firestore (`gcloud auth application-default login`) y roles `roles/aiplatform.user` y `roles/datastore.user` en el proyecto.

### Pasos
1. Instalar dependencias:
   ```bash
   pnpm install
   ```
2. Iniciar el servidor de desarrollo:
   ```bash
   pnpm dev
   ```
3. Abrir `http://localhost:3000` en el navegador.

### Verificación de producción local (`standalone`)
```bash
pnpm test
pnpm lint
pnpm build
PORT=8080 HOSTNAME=0.0.0.0 node .next/standalone/server.js
```
Luego abrir `http://localhost:8080`.

---

## 6. Cómo desplegar en Cloud Run

El proyecto incluye `output: "standalone"` en `next.config.ts`, un `Dockerfile` multi-etapa que escucha en `0.0.0.0:8080`, y los archivos `.dockerignore` y `.gcloudignore`. La cuenta de servicio de Cloud Run requiere los roles `roles/aiplatform.user` y `roles/datastore.user`.

### Despliegue directo desde el código fuente
```bash
gcloud run deploy correspondencia-santa \
  --source=. \
  --platform=managed \
  --region=us-central1 \
  --project=gdp-event-tpibkc \
  --allow-unauthenticated \
  --port=8080
```

---

## 7. Decisiones tomadas

- **Vertex AI con `@google/genai` y `gemini-3.8-flash`**: En [src/app/api/carta/route.ts](src/app/api/carta/route.ts), el endpoint `POST /api/carta` usa `GoogleGenAI` con `vertexai: true`, `location: "global"`, `systemInstruction` aislado de la entrada del usuario (`<carta_recibida>`), `thinkingBudget: 0` (para respuestas rápidas y completas sin truncar tokens visibles) y selección aleatoria entre 3 estilos de Santa (*Clásico y Cálido*, *Divertido con Elfos* y *Poético y Mágico*).
- **Audio y descarga PNG sin dependencias externas**: Toda la música, efectos de tecleo y generación de postal en PNG se implementaron con Web Audio API y HTML5 Canvas nativos para mantener el contenedor ligero y sin recursos externos.
- **Persistencia en Cloud Firestore**: Las cartas y respuestas se almacenan en la colección `cartas` mediante [src/lib/firestore.ts](src/lib/firestore.ts) usando Application Default Credentials (ADC), conservando las 20 más recientes ordenadas por `createdAt` descendente.
- **Rate limiting por IP**: En [src/lib/rate-limit.ts](src/lib/rate-limit.ts), `POST /api/carta` limita las solicitudes a 10 por minuto por IP (`status: 429` con cabecera `Retry-After`) para proteger la cuota de Vertex AI.
- **Validación estricta en API y cliente**: Tanto el formulario como `POST /api/carta` comparten `validarDatosCarta` en [src/lib/santa.ts](src/lib/santa.ts), exigiendo nombre, ciudad (máx. 80 caracteres) y carta (máx. 500 caracteres), más deseo opcional (máx. 100 caracteres) y estilo.

---

## 8. Pendientes

- **Pruebas de integración para la API**: Añadir pruebas de integración para `GET` / `POST /api/carta` y `GET /api/cartas` (actualmente existen pruebas unitarias para `santa.ts` y `rate-limit.ts`).
- **Despliegue de la versión actual en Cloud Run**: Verificar `pnpm build` y desplegar en Cloud Run los cambios posteriores al despliegue inicial (Firestore, campos `deseo`/`estilo`, filtros y mejoras visuales).
