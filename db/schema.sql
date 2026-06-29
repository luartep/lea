-- Léa Cafetería — Schema de base de datos (Neon Postgres)
-- Alcance: catálogo de productos editable + registro de pedidos.
-- No incluye módulo de caja, turnos, arqueo ni punto de venta de mostrador.

CREATE TABLE IF NOT EXISTS categories (
  id          TEXT PRIMARY KEY,
  label       TEXT NOT NULL,
  note        TEXT,                 -- ej. horario de Desayunos
  addon       TEXT,                 -- ej. "+ $1.100 agrega leche a tu café"
  sort_order  INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS products (
  id              TEXT PRIMARY KEY,
  name            TEXT NOT NULL,
  description     TEXT NOT NULL DEFAULT '',
  price           INTEGER,                          -- NULL = "Consultar"
  category        TEXT NOT NULL REFERENCES categories(id),
  image           TEXT,                              -- data URL (base64) o URL externa
  is_new          BOOLEAN NOT NULL DEFAULT false,     -- badge "Nuevo"
  allows_extras   BOOLEAN NOT NULL DEFAULT false,
  modifier_groups JSONB NOT NULL DEFAULT '[]'::jsonb,
  sort_order      INTEGER NOT NULL DEFAULT 0,
  active          BOOLEAN NOT NULL DEFAULT true,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);

CREATE TABLE IF NOT EXISTS orders (
  id              SERIAL PRIMARY KEY,
  customer_name   TEXT NOT NULL,
  order_type      TEXT NOT NULL,                      -- 'delivery' | 'retiro'
  address          TEXT,
  items           JSONB NOT NULL,
  total           INTEGER NOT NULL,
  prep_status     TEXT NOT NULL DEFAULT 'en_preparacion', -- en_preparacion | en_reparto | entregado
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);
