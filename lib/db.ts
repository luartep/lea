import { Pool } from "@neondatabase/serverless";

// Usamos siempre db.query("SELECT ... WHERE x = $1", [valor]) con parámetros
// posicionales — nunca el tagged-template `sql\`...\`` — para no mezclar
// las dos formas de llamar al cliente, lo que rompe los tipos.

let pool: Pool | null = null;

export function getDb(): Pool {
  if (!pool) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      throw new Error("DATABASE_URL no está configurada");
    }
    pool = new Pool({ connectionString });
  }
  return pool;
}

export async function query<T = unknown>(text: string, params: unknown[] = []): Promise<T[]> {
  const db = getDb();
  const result = await db.query(text, params);
  return result.rows as T[];
}
