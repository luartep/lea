import { NextRequest } from "next/server";
import { verifySessionToken, ADMIN_COOKIE_NAME } from "./auth";

/**
 * Cada endpoint de /api/admin/* debe llamar esto por su cuenta — no basta con
 * que proxy.ts proteja la ruta a nivel de routing, porque un endpoint de API
 * podría ser alcanzado de otras formas (rewrites, llamadas directas, etc.).
 */
export async function requireAdminSession(request: NextRequest): Promise<boolean> {
  const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}
