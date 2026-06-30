import { NextRequest, NextResponse } from "next/server";
import { query } from "@/lib/db";
import { requireAdminSession } from "@/lib/require-admin";

interface CategoryRow {
  id: string;
  label: string;
  note: string | null;
  addon: string | null;
  sort_order: number;
}

export async function GET(request: NextRequest) {
  const authed = await requireAdminSession(request);
  if (!authed) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  try {
    const rows = await query<CategoryRow>(
      "SELECT id, label, note, addon, sort_order FROM categories ORDER BY sort_order ASC"
    );
    return NextResponse.json({ categories: rows });
  } catch (error) {
    console.error("Error listando categorías admin:", error);
    return NextResponse.json({ error: "No se pudo conectar a la base de datos" }, { status: 503 });
  }
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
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

  const { label, note = null, addon = null, sortOrder } = body as Record<string, unknown>;

  if (!label || typeof label !== "string" || !label.trim()) {
    return NextResponse.json({ error: "El nombre de la categoría es requerido" }, { status: 400 });
  }

  const id = slugify(label);
  if (!id) {
    return NextResponse.json({ error: "No se pudo generar un id válido para ese nombre" }, { status: 400 });
  }

  // si no se especifica posición, va al final de la lista actual
  let resolvedSortOrder: number;
  try {
    if (typeof sortOrder === "number" && Number.isFinite(sortOrder)) {
      resolvedSortOrder = sortOrder;
      // desplazamos +1 todo lo que ya estaba en esa posición o después,
      // para no generar empates de sort_order con la categoría existente
      await query("UPDATE categories SET sort_order = sort_order + 1 WHERE sort_order >= $1", [
        resolvedSortOrder,
      ]);
    } else {
      const rows = await query<{ max: number | null }>(
        "SELECT MAX(sort_order) as max FROM categories"
      );
      resolvedSortOrder = (rows[0]?.max ?? -1) + 1;
    }
  } catch (error) {
    console.error("Error calculando posición de categoría:", error);
    return NextResponse.json({ error: "No se pudo conectar a la base de datos" }, { status: 503 });
  }

  try {
    await query(
      "INSERT INTO categories (id, label, note, addon, sort_order) VALUES ($1, $2, $3, $4, $5)",
      [id, label.trim(), note, addon, resolvedSortOrder]
    );
    return NextResponse.json({ ok: true, id }, { status: 201 });
  } catch (error: unknown) {
    const message =
      error && typeof error === "object" && "code" in error && error.code === "23505"
        ? "Ya existe una categoría con un nombre muy similar (mismo id generado). Prueba con otro nombre."
        : "No se pudo crear la categoría";
    console.error("Error creando categoría:", error);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
