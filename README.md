# Léa Cafetería — Menú Digital (Etapa 1)

Carta digital pública para Léa Cafetería (Ramón Carrasco 99, Strip Open Limas, Chile),
construida con Next.js 16 (App Router) + TypeScript + Tailwind CSS v4.

Esta entrega cubre **solo la Etapa 1**: el menú público completo, con el catálogo
real extraído de la carta en PDF como array hardcodeado. El carrito de WhatsApp,
la base de datos (Neon) y el panel de administración quedan para las próximas etapas,
como se acordó.

## Cómo correrlo localmente

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Cómo desplegarlo en Vercel (sin terminal)

1. Sube este proyecto a un repositorio de GitHub (puedes arrastrar el ZIP extraído
   a la interfaz web de GitHub, o usar "Add file → Upload files").
2. En [vercel.com](https://vercel.com), click "Add New → Project" e importa ese repositorio.
3. Vercel detecta Next.js automáticamente — no se necesita configuración adicional
   para esta etapa (todavía no hay base de datos ni variables de entorno).
4. Click "Deploy". Listo.

## Qué incluye esta etapa

- **Navbar fijo** con el logo de Léa (procesado para fondo transparente real) y
  botón directo a WhatsApp.
- **Hero** con la identidad visual de la marca (oso del logo como elemento de fondo sutil).
- **Navegación de categorías** en pills horizontales con scroll-spy y scroll suave —
  13 categorías, en el mismo orden que la carta física.
- **Grid de productos** con 90 productos reales extraídos del PDF, organizados por categoría,
  con descripciones, precios y badges "Nuevo" donde la carta los marca.
- **Modificadores visibles**: el único producto de la carta con variantes de precio explícitas
  (Tostada con Palta y Tomates Cherry, con sus 3 agregados) ya muestra esa estructura en la
  tarjeta — la lógica interactiva de selección se construye en la Etapa 2.
- **Viewport mobile-first** sin zoom (`maximum-scale=1, user-scalable=no`), tal como se pidió.
- **Fuentes autohospedadas** (Fraunces para títulos, Inter para texto) vía `next/font/local`,
  sin dependencia de red en build time.
- **Footer** con dirección, WhatsApp e Instagram reales.

## Decisiones y asunciones tomadas

- **Paleta de color**: no se especificó una paleta en el prompt original (ese prompt
  es genérico/reusable), así que la tomé directamente del PDF y del logo: rosa
  empolvado `#D391A8` (logo), durazno cálido `#F7E8D4` (fondo floral del PDF), dorado
  `#C9A66B` (franjas "Para tomar" y borde circular del logo), crema `#FAF6F0` y
  carbón cálido `#2B2420` para texto. Se agregó `#8B4A5C` (rosa profundo) y
  `#8C6A34` (dorado oscurecido) como variantes de mayor contraste para texto pequeño,
  verificadas contra WCAG AA (mínimo 4.5:1) — los tonos originales más claros se
  reservaron para fondos, bordes y decoración.
- **Tortas individuales sin precio propio**: el PDF lista "Torta Léa", "Torta Eme",
  "Torta Alma", "Torta Isa", "Torta Val" y "Torta Caluga" solo con su descripción,
  bajo el precio general de "Trozo Torta" ($5.100). Se modelaron como productos
  separados (para que cada uno tenga su propia tarjeta con descripción), pero con
  `priceLabel: "$5.100 el trozo"` en vez de un precio propio, dejando claro que
  comparten el precio base. Si prefieres fusionarlas en una sola tarjeta con
  variantes, lo ajustamos en la próxima etapa.
- **Único producto con modificadores reales**: la carta solo tiene un caso explícito
  de variante con recargo — "Tostada con Palta y Tomates Cherry" con sus 3 agregados
  (jamón de pavo +$1.100, jamón serrano +$1.600, carpaccio de salmón +$1.600). El resto
  de la carta no usa esa estructura (son productos de precio fijo). Por eso el sistema
  de modificadores completo (selección interactiva, recargos por exceso, etc.) se
  construye en la Etapa 2, ya que de momento solo hay un caso real que lo necesite.
- **"Akira Snacks" (galletas para mascotas)**: el PDF lo presenta como una nota lateral
  decorativa, no como parte de "Bebidas y Jugos" ni ninguna otra categoría. Se le dio
  su propia categoría pequeña al final, ya que es un producto real con precio ($2.300)
  pero conceptualmente distinto (es para la mascota del cliente, no para la persona).
- **No se encontraron errores de tipeo en los precios** del PDF (a diferencia del
  prompt original, que anticipaba ese escenario) — todos los precios se transcribieron
  tal cual aparecen.
- **No se incluyó el ícono de carrito ni contador de items** en el navbar todavía,
  porque esta etapa es solo la carta visual sin lógica de pedidos — se agrega en la
  Etapa 3 junto con el carrito funcional, para no dejar un botón inerte.
- **Logo**: el PNG original tenía fondo blanco sólido; se procesó con Pillow para
  convertir ese blanco en transparencia real (`public/logo-lea.png`).
- **Fuentes**: Fraunces (display) e Inter (body), descargadas del repositorio oficial
  de Google Fonts en GitHub y autohospedadas vía `next/font/local`, sin depender de
  acceso a Google Fonts en tiempo de build.

## Próximas etapas (cuando quieras seguir)

- **Etapa 2**: sistema de modificadores interactivo (modal de personalización).
- **Etapa 3**: base de datos (Neon + Vercel), carrito de WhatsApp con envío síncrono,
  guardado de pedidos.
- **Etapa 4**: panel de administración `/admin` (solo gestión de productos).

## Estructura del proyecto

```
app/
  layout.tsx       — fuentes, viewport, metadata
  page.tsx         — ensambla la página completa
  globals.css      — tokens de diseño (colores, tipografía)
components/
  Navbar.tsx
  Hero.tsx
  CategoryNav.tsx  — scroll-spy + scroll suave
  CategorySection.tsx
  ProductCard.tsx
  Footer.tsx
lib/
  types.ts         — tipos de Producto / Categoría
  products.ts       — catálogo completo (90 productos, 13 categorías)
  format.ts         — formato de precios en CLP
  fonts.ts          — configuración de next/font/local
public/
  logo-lea.png      — logo con transparencia real
  fonts/            — Fraunces.ttf, Inter.ttf
```
