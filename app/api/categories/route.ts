import { NextResponse } from "next/server";
import { query } from "@/lib/db";

interface CategoryRow {
  id: string;
  label: string;
  sort_order: number;
}

export async function GET() {
  try {
    const rows = await query<CategoryRow>(
      "SELECT id, label, sort_order FROM categories ORDER BY sort_order ASC"
    );
    return NextResponse.json({ categories: rows });
  } catch (error) {
    console.error("Error cargando categorías:", error);
    return NextResponse.json({ error: "No se pudo conectar a la base de datos" }, { status: 503 });
  }
}
