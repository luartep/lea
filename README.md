# Léa Cafetería — Menú Digital + Panel de Administración

Carta digital pública + panel de administración para Léa Cafetería
(Ramón Carrasco 99, Strip Open Lomas, Concepción, Chile), construida con
Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + Neon Postgres.

## Qué incluye esta entrega

- **Menú público** con los 94 productos reales extraídos de la carta en PDF,
  organizados en 13 categorías, con scroll-spy, modificadores, y un
  **"Mi pedido"** flotante para armar la lista antes de hablarle al mesero
  (no envía nada a ningún lado — es solo un recordatorio visual).
- **Carga dinámica desde base de datos** vía `/api/products`, con el catálogo
  hardcodeado original como *fallback* si la base de datos no está conectada
  todavía — el sitio nunca se queda en blanco.
- **Panel de administración** en `/admin` (protegido con usuario y clave fijos)
  para crear, editar, eliminar y ocultar productos sin tocar código, incluyendo:
  - Subida de foto por producto (se guarda como imagen comprimida en la
    propia base de datos, sin necesidad de un servicio de storage externo).
  - Toggle de "Nuevo" (badge) y de "Activo" (visible en el menú público).
  - Editor de grupos de modificadores (agregar/quitar grupos y opciones,
    con su recargo).
  - **Gestión de categorías**: crear categorías nuevas eligiendo manualmente
    en qué posición del menú aparecen (al inicio, o después de cualquier
    categoría existente), con nota y aviso destacado opcionales. Una
    categoría con productos dentro no se puede eliminar hasta vaciarla
    primero, para evitar perder productos por accidente.

## Cómo correrlo localmente

```bash
npm install
cp .env.example .env.local   # completa DATABASE_URL y las credenciales
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) para la carta pública,
y [http://localhost:3000/admin](http://localhost:3000/admin) para el panel.

## Cómo conectar la base de datos (Neon + Vercel)

1. En tu proyecto de Vercel, ve a la pestaña **Storage** → **Create Database**
   → elige **Neon (Postgres)** → sigue el flujo de creación.
2. Vercel inyecta automáticamente la variable `DATABASE_URL` en tu proyecto
   — no necesitas copiarla a mano en producción.
3. Abre el **SQL Editor** de Neon (desde el dashboard de Neon, o el botón
   "Open in Neon" desde Vercel → Storage) y ejecuta, en este orden:
   - El contenido completo de `db/schema.sql` (crea las tablas).
   - El contenido completo de `db/seed.sql` (carga los 94 productos reales).
4. El `seed.sql` es **idempotente**: hace `TRUNCATE` antes de insertar, así
   que puedes volver a correrlo sin duplicar datos si necesitas resetear
   el catálogo a su estado original.
5. Si en algún momento cambias `lib/products.ts` (el catálogo hardcodeado)
   y quieres regenerar el seed automáticamente en vez de editar el SQL a
   mano, corre:
   ```bash
   npx tsx scripts/generate-seed.ts
   ```
   Esto sobreescribe `db/seed.sql` a partir del array de productos.

## Variables de entorno necesarias

Copia `.env.example` a `.env.local` (en local) o configúralas en
Vercel → Settings → Environment Variables (en producción):

| Variable | Descripción |
|---|---|
| `DATABASE_URL` | La inyecta Vercel automáticamente al conectar Neon. En local, tu connection string de Neon. |
| `ADMIN_USERNAME` | Usuario para entrar a `/admin`. |
| `ADMIN_PASSWORD` | Clave para entrar a `/admin`. |
| `ADMIN_SESSION_SECRET` | Clave secreta para firmar las cookies de sesión. Genera una propia con `openssl rand -hex 32` — no uses la del `.env.example`. |

**Credenciales configuradas para esta entrega:** usuario `leacafeteria`,
clave `leacafeteria123`. Puedes cambiarlas cuando quieras editando las
variables de entorno en Vercel (no requiere tocar código ni redesplegar
el catálogo).

## Cómo desplegar en Vercel

1. Sube este proyecto a un repositorio de GitHub.
2. En [vercel.com](https://vercel.com), "Add New → Project" e importa el repo.
3. Antes del primer deploy (o después, y luego redeploy), agrega las 4
   variables de entorno de la tabla anterior en Settings → Environment Variables.
4. Conecta Neon desde Storage (ver sección anterior) y corre `schema.sql` +
   `seed.sql` en el SQL Editor de Neon.
5. Deploy.

## Decisiones y correcciones tomadas en esta etapa

- **Tortas individuales**: antes existía un producto genérico "Trozo Torta"
  ($5.100) separado de las 6 tortas con nombre (Léa, Eme, Alma, Isa, Val,
  Caluga). Se eliminó ese ítem duplicado — ahora cada torta individual tiene
  directamente el precio normal de $5.100, sin texto adicional tipo "el trozo".
- **Corrección de dirección**: el local queda en **Strip Open Lomas** (no
  "Limas") y está en **Concepción** (no Coronel, que es donde Sebastián
  tiene otros proyectos pero no este).
- **"Mi pedido" / recordatorio de menú**: se agregó un botón flotante con
  contador que abre un resumen de los productos marcados, con cantidades y
  total estimado — pensado para armar el pedido mientras se lee la carta y
  no olvidar nada al hablarle al mesero. No envía nada por WhatsApp ni a
  ningún backend; es solo un estado en memoria del navegador (se pierde al
  recargar la página). El envío real por WhatsApp queda para cuando lo pidas.
- **Fotos de producto**: se implementó subida de archivo directo desde el
  panel admin (sin URLs externas). La imagen se comprime y redimensiona en
  el navegador (máx. 800px, calidad 80%) antes de convertirla a base64 y
  guardarla directamente en la columna `image` de Postgres — no se necesita
  un servicio de storage externo (S3, Vercel Blob, etc.) para esta etapa.
  Si el catálogo crece mucho con fotos, eso es algo que se puede migrar a
  Vercel Blob más adelante sin tocar el resto de la arquitectura.
- **Badge "Nuevo"**: ahora es un campo editable (`is_new`) desde el panel
  admin, en vez de estar fijo en el código.
- **Crear categorías desde el admin**: al elegir "después de X categoría" o
  "al inicio", el sistema reordena automáticamente las posiciones (`sort_order`)
  de todas las categorías afectadas, para que nunca queden dos categorías
  con la misma posición — eso evitaría que el orden en el menú público
  dependiera de algo impredecible. Una categoría no se puede eliminar si
  todavía tiene productos dentro (el sistema te avisa cuántos productos
  tiene); hay que mover o borrar esos productos primero.
- **Versión de Next.js**: el proyecto usa Next.js 16.2.9 (la versión estable
  más reciente al momento de crear el proyecto). Por eso el archivo de
  protección de rutas se llama `proxy.ts` (no `middleware.ts`, que fue
  renombrado a partir de Next.js 16) y la función exportada se llama `proxy`.

## Limitación conocida de verificación en este entorno

El driver `@neondatabase/serverless` (`Pool`/`Client`) se conecta a Neon vía
**WebSocket**, no por el protocolo TCP estándar de Postgres — esto es
intencional, para funcionar en runtimes serverless/edge. Por eso, **no es
posible probarlo contra un Postgres genérico sin levantar también el proxy
WebSocket de Neon** (`wsproxy`), que requiere Docker o compilar un binario en
Go — ninguno de los dos estaba disponible en el entorno donde se construyó
este proyecto.

Para compensar esto, se verificó exhaustivamente lo que sí se podía verificar
sin depender de ese transporte:
- El **schema y el seed SQL** se probaron de punta a punta contra un
  Postgres real (instalado en el entorno de desarrollo): las tablas se
  crean correctamente, el seed carga los 94 productos sin errores, y es
  idempotente (correrlo dos veces no duplica datos).
- La **lógica de cada endpoint** (transformación de filas a JSON, manejo de
  modificadores en JSONB, INSERT/UPDATE/DELETE con parámetros posicionales)
  se verificó replicando exactamente las mismas queries con el driver
  estándar `pg` contra ese mismo Postgres real — `@neondatabase/serverless`
  es, según su propia documentación, un *drop-in replacement* de `pg` con
  idéntica interfaz (`pool.query(text, params)`), por lo que solo cambia
  el transporte interno, no la forma en que el código construye y usa las
  queries.
- El **flujo de autenticación completo** (login con credenciales correctas
  e incorrectas, protección de `/admin/*` vía `proxy.ts`, verificación
  independiente de sesión en cada endpoint de API, manejo seguro cuando
  falta `ADMIN_SESSION_SECRET`, rechazo de tokens alterados o expirados)
  se probó en vivo contra un servidor Next.js real corriendo en este
  entorno, ya que esa parte no depende del driver de base de datos.

**Lo único que no se pudo probar end-to-end en este entorno es la conexión
real a un proyecto Neon en la nube.** Si al conectar tu Neon real algo no
funciona como se espera, dilo en la próxima sesión y lo ajustamos — pero
el código sigue exactamente el patrón oficial documentado por Neon para
Next.js (`Pool` desde `@neondatabase/serverless`, parámetros posicionales).

## Estructura del proyecto

```
app/
  layout.tsx              — fuentes, viewport, metadata, OrderProvider
  page.tsx                — carta pública (carga desde /api/products, fallback hardcodeado)
  proxy.ts (en la raíz)   — protege /admin/* (Next.js 16+, antes "middleware.ts")
  api/
    products/route.ts      — GET público del catálogo activo
    categories/route.ts     — GET público de categorías
    admin/
      login/route.ts        — POST login (usuario/clave + cookie firmada)
      logout/route.ts        — POST logout
      products/route.ts       — GET lista todo (admin) / POST crea producto
      products/[id]/route.ts   — PATCH edita / DELETE elimina
      categories/route.ts       — GET lista todo (admin) / POST crea categoría
      categories/[id]/route.ts   — PATCH edita / DELETE elimina (si no tiene productos)
  admin/
    layout.tsx              — header del panel + logout
    login/page.tsx           — formulario de login
    productos/page.tsx        — CRUD de productos y categorías agrupado por categoría
components/
  Navbar.tsx, Hero.tsx, CategoryNav.tsx, CategorySection.tsx,
  ProductCard.tsx, Footer.tsx, OrderReminder.tsx ("Mi pedido")
  admin/
    ProductForm.tsx          — formulario crear/editar con subida de foto
    ModifierGroupsEditor.tsx  — editor de grupos de modificadores
    CategoryForm.tsx           — formulario crear categoría con selector de posición
lib/
  types.ts, admin-types.ts   — tipos compartidos
  products.ts                 — catálogo hardcodeado (fallback + fuente del seed)
  db.ts                        — conexión a Neon (@neondatabase/serverless)
  auth.ts                       — sesión admin con Web Crypto API (HMAC-SHA256)
  require-admin.ts               — verificación de sesión por endpoint
  image-upload.ts                 — compresión de fotos en el navegador
  OrderContext.tsx                 — estado de "Mi pedido" (en memoria)
  format.ts, fonts.ts                — utilidades
db/
  schema.sql                — tablas: categories, products, orders
  seed.sql                   — generado programáticamente desde lib/products.ts
scripts/
  generate-seed.ts           — regenera db/seed.sql desde el catálogo
public/
  logo-lea.png               — logo con transparencia real
  fonts/                      — Fraunces.ttf, Inter.ttf (autohospedadas)
```

## Próximos pasos pendientes (cuando quieras seguir)

- Envío real del pedido por WhatsApp (con el formato de mensaje agrupado
  por categoría de modificador) y guardado en la tabla `orders`.
- Selección de modalidad (Delivery/Retiro) y datos del cliente en el carrito.
