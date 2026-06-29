import { NextRequest, NextResponse } from "next/server";
import { query } from "@/lib/db";
import { requireAdminSession } from "@/lib/require-admin";

interface ProductRow {
  id: string;
  name: string;
  description: string;
  price: number | null;
  category: string;
  image: string | null;
  is_new: boolean;
  allows_extras: boolean;
  modifier_groups: unknown;
  sort_order: number;
  active: boolean;
}

export async function GET(request: NextRequest) {
  const authed = await requireAdminSession(request);
  if (!authed) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  try {
    const rows = await query<ProductRow>(
      `SELECT id, name, description, price, category, image, is_new, allows_extras, modifier_groups, sort_order, active
       FROM products
       ORDER BY category ASC, sort_order ASC`
    );
    return NextResponse.json({ products: rows });
  } catch (error) {
    console.error("Error listando productos admin:", error);
    return NextResponse.json({ error: "No se pudo conectar a la base de datos" }, { status: 503 });
  }
}

export async function POST(request: NextRequest) {
  const authed = await requireAdminSession(request);
  if (!authed) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Solicitud inválida" }, { status: 400 });
  }

  const {
    id,
    name,
    description = "",
    price = null,
    category,
    image = null,
    isNew = false,
    modifierGroups = [],
    sortOrder = 0,
    active = true,
  } = body as Record<string, unknown>;

  if (!id || !name || !category) {
    return NextResponse.json({ error: "id, name y category son requeridos" }, { status: 400 });
  }

  const allowsExtras = Array.isArray(modifierGroups) && modifierGroups.length > 0;

  try {
    await query(
      `INSERT INTO products (id, name, description, price, category, image, is_new, allows_extras, modifier_groups, sort_order, active)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb, $10, $11)`,
      [
        id,
        name,
        description,
        price,
        category,
        image,
        Boolean(isNew),
        allowsExtras,
        JSON.stringify(modifierGroups ?? []),
        sortOrder,
        Boolean(active),
      ]
    );
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("Error creando producto:", error);
    return NextResponse.json({ error: "No se pudo crear el producto" }, { status: 500 });
  }
}
