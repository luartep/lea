import { NextResponse } from "next/server";
import { query } from "@/lib/db";

interface ProductRow {
  id: string;
  name: string;
  description: string;
  price: number | null;
  category: string;
  image: string | null;
  is_new: boolean;
  modifier_groups: { label: string; options: { name: string; price: number }[] }[];
  sort_order: number;
  active: boolean;
}

interface CategoryRow {
  id: string;
  label: string;
  note: string | null;
  addon: string | null;
  sort_order: number;
}

export async function GET() {
  try {
    const categoryRows = await query<CategoryRow>(
      "SELECT id, label, note, addon, sort_order FROM categories ORDER BY sort_order ASC"
    );
    const productRows = await query<ProductRow>(
      `SELECT id, name, description, price, category, image, is_new, modifier_groups, sort_order, active
       FROM products
       WHERE active = true
       ORDER BY category ASC, sort_order ASC`
    );

    const categories = categoryRows.map((cat) => ({
      id: cat.id,
      label: cat.label,
      note: cat.note ?? undefined,
      addon: cat.addon ?? undefined,
      products: productRows
        .filter((p) => p.category === cat.id)
        .map((p) => ({
          id: p.id,
          name: p.name,
          description: p.description || undefined,
          price: p.price,
          badge: p.is_new ? ("NEW" as const) : undefined,
          image: p.image ?? undefined,
          modifierGroups: p.modifier_groups?.length ? p.modifier_groups : undefined,
        })),
    }));

    return NextResponse.json({ categories });
  } catch (error) {
    console.error("Error cargando productos:", error);
    return NextResponse.json(
      { error: "No se pudo conectar a la base de datos" },
      { status: 503 }
    );
  }
}
