import { NextRequest, NextResponse } from "next/server";
import { query } from "@/lib/db";
import { requireAdminSession } from "@/lib/require-admin";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: NextRequest, { params }: RouteParams) {
  const authed = await requireAdminSession(request);
  if (!authed) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const { id } = await params;

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Solicitud inválida" }, { status: 400 });
  }

  const fieldMap: Record<string, string> = {
    name: "name",
    description: "description",
    price: "price",
    category: "category",
    image: "image",
    isNew: "is_new",
    modifierGroups: "modifier_groups",
    sortOrder: "sort_order",
    active: "active",
  };

  const setClauses: string[] = [];
  const values: unknown[] = [];
  let paramIndex = 1;

  for (const [key, column] of Object.entries(fieldMap)) {
    if (key in body) {
      const value = body[key];
      if (key === "modifierGroups") {
        const groups = Array.isArray(value) ? value : [];
        setClauses.push(`${column} = $${paramIndex}::jsonb`);
        values.push(JSON.stringify(groups));
        // allows_extras se deriva automáticamente
        paramIndex++;
        setClauses.push(`allows_extras = $${paramIndex}`);
        values.push(groups.length > 0);
        paramIndex++;
        continue;
      }
      setClauses.push(`${column} = $${paramIndex}`);
      values.push(value);
      paramIndex++;
    }
  }

  if (setClauses.length === 0) {
    return NextResponse.json({ error: "Nada para actualizar" }, { status: 400 });
  }

  setClauses.push(`updated_at = now()`);

  try {
    await query(
      `UPDATE products SET ${setClauses.join(", ")} WHERE id = $${paramIndex}`,
      [...values, id]
    );
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Error actualizando producto:", error);
    return NextResponse.json({ error: "No se pudo actualizar el producto" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
  const authed = await requireAdminSession(request);
  if (!authed) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const { id } = await params;

  try {
    await query("DELETE FROM products WHERE id = $1", [id]);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Error eliminando producto:", error);
    return NextResponse.json({ error: "No se pudo eliminar el producto" }, { status: 500 });
  }
}
