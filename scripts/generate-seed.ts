/**
 * Genera db/seed.sql a partir de lib/products.ts y lib/types.ts.
 * Uso: npx tsx scripts/generate-seed.ts
 *
 * Esto evita transcribir 90+ productos a mano (riesgo de error de copy-paste).
 * El SQL generado es idempotente: TRUNCATE antes de los INSERT.
 */
import { categories } from "../lib/products";
import { writeFileSync } from "fs";
import { join } from "path";

function esc(value: string | null | undefined): string {
  if (value === null || value === undefined) return "NULL";
  return "'" + value.replace(/'/g, "''") + "'";
}

function sqlBool(value: boolean): string {
  return value ? "true" : "false";
}

function sqlNum(value: number | null | undefined): string {
  return value === null || value === undefined ? "NULL" : String(value);
}

const lines: string[] = [];

lines.push("-- Léa Cafetería — Seed generado programáticamente desde lib/products.ts");
lines.push("-- NO editar a mano: regenerar con `npx tsx scripts/generate-seed.ts`");
lines.push("");
lines.push("TRUNCATE TABLE products, categories RESTART IDENTITY CASCADE;");
lines.push("");

// Categorías
lines.push("INSERT INTO categories (id, label, note, addon, sort_order) VALUES");
const catRows = categories.map((cat, i) => {
  return `  (${esc(cat.id)}, ${esc(cat.label)}, ${esc(cat.note)}, ${esc(cat.addon)}, ${i})`;
});
lines.push(catRows.join(",\n") + ";");
lines.push("");

// Productos
lines.push(
  "INSERT INTO products (id, name, description, price, category, image, is_new, allows_extras, modifier_groups, sort_order, active) VALUES"
);
const prodRows: string[] = [];
categories.forEach((cat) => {
  cat.products.forEach((p, i) => {
    const hasExtras = !!(p.modifierGroups && p.modifierGroups.length > 0);
    const modifierGroupsJson = esc(JSON.stringify(p.modifierGroups ?? []));
    prodRows.push(
      `  (${esc(p.id)}, ${esc(p.name)}, ${esc(p.description ?? "")}, ${sqlNum(p.price)}, ${esc(
        cat.id
      )}, ${esc(p.image ?? null)}, ${sqlBool(p.badge === "NEW")}, ${sqlBool(
        hasExtras
      )}, ${modifierGroupsJson}::jsonb, ${i}, ${sqlBool(p.active ?? true)})`
    );
  });
});
lines.push(prodRows.join(",\n") + ";");
lines.push("");

const outPath = join(__dirname, "..", "db", "seed.sql");
writeFileSync(outPath, lines.join("\n"));
console.log(`Seed generado: ${outPath}`);
console.log(`${categories.length} categorías, ${prodRows.length} productos.`);
