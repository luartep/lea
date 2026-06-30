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

  try {
    // Si viene un sortOrder, reordenamos primero las demás categorías para evitar empates.
    // Estrategia:
    //   1. Obtenemos el sort_order actual de la categoría que se mueve.
    //   2. "Sacamos" esa categoría asignándole un valor temporal muy alto.
    //   3. Compactamos los sort_order de las demás (eliminando el hueco).
    //   4. Desplazamos +1 las que quedan >= al nuevo sort_order.
    //   5. Asignamos el nuevo sort_order definitivo.
    // Así garantizamos que siempre haya un orden limpio sin empates.
    if ("sortOrder" in body && typeof body.sortOrder === "number") {
      const newSortOrder = body.sortOrder as number;

      // paso 1: obtener sort_order actual
      const current = await query<{ sort_order: number }>(
        "SELECT sort_order FROM categories WHERE id = $1",
        [id]
      );
      if (current.length === 0) {
        return NextResponse.json({ error: "Categoría no encontrada" }, { status: 404 });
      }
      const oldSortOrder = current[0].sort_order;

      // paso 2: sacar la categoría con valor temporal
      await query("UPDATE categories SET sort_order = 99999 WHERE id = $1", [id]);

      // paso 3: compactar el hueco que quedó (cerrar el gap)
      await query(
        "UPDATE categories SET sort_order = sort_order - 1 WHERE sort_order > $1 AND sort_order < 99999",
        [oldSortOrder]
      );

      // paso 4: desplazar +1 todo lo que va a quedar en o después de la nueva posición
      await query(
        "UPDATE categories SET sort_order = sort_order + 1 WHERE sort_order >= $1 AND sort_order < 99999",
        [newSortOrder]
      );

      // paso 5: asignar el nuevo sort_order definitivo
      await query("UPDATE categories SET sort_order = $1 WHERE id = $2", [newSortOrder, id]);
    }

    // actualizar los campos de texto si vienen
    const textFields: Record<string, string> = { label: "label", note: "note", addon: "addon" };
    const setClauses: string[] = [];
    const values: unknown[] = [];
    let paramIndex = 1;

    for (const [key, column] of Object.entries(textFields)) {
      if (key in body) {
        setClauses.push(`${column} = $${paramIndex}`);
        values.push(body[key]);
        paramIndex++;
      }
    }

    if (setClauses.length > 0) {
      await query(`UPDATE categories SET ${setClauses.join(", ")} WHERE id = $${paramIndex}`, [
        ...values,
        id,
      ]);
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Error actualizando categoría:", error);
    return NextResponse.json({ error: "No se pudo actualizar la categoría" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
  const authed = await requireAdminSession(request);
  if (!authed) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const { id } = await params;

  try {
    const [{ count }] = await query<{ count: string }>(
      "SELECT COUNT(*)::text as count FROM products WHERE category = $1",
      [id]
    );
    if (Number(count) > 0) {
      return NextResponse.json(
        {
          error: `Esta categoría tiene ${count} producto(s) dentro. Mueve o elimina esos productos antes de borrar la categoría.`,
        },
        { status: 409 }
      );
    }

    await query("DELETE FROM categories WHERE id = $1", [id]);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Error eliminando categoría:", error);
    return NextResponse.json({ error: "No se pudo eliminar la categoría" }, { status: 500 });
  }
}
