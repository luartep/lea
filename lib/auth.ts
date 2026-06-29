// Autenticación del panel admin con una sola credencial fija (sin tabla de
// usuarios ni NextAuth). Usamos Web Crypto API (`crypto.subtle`) en vez del
// módulo `crypto` de Node porque es portable entre el runtime de Node y el
// Edge Runtime — Web Crypto funciona en ambos.

const COOKIE_NAME = "lea_admin_session";
const SESSION_DAYS = 7;

function getSecret(): string | null {
  return process.env.ADMIN_SESSION_SECRET ?? null;
}

async function hmac(message: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(message));
  return Buffer.from(signature).toString("hex");
}

export async function createSessionToken(): Promise<string | null> {
  const secret = getSecret();
  if (!secret) return null;

  const expiresAt = Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000;
  const payload = `lea-admin.${expiresAt}`;
  const signature = await hmac(payload, secret);
  return `${payload}.${signature}`;
}

/**
 * Verifica el token de sesión. Nunca lanza una excepción: si la variable de
 * entorno del secreto todavía no está configurada, o el token es inválido o
 * expiró, simplemente devuelve `false` ("no autorizado"), nunca un error 500.
 */
export async function verifySessionToken(token: string | undefined | null): Promise<boolean> {
  try {
    const secret = getSecret();
    if (!secret || !token) return false;

    const parts = token.split(".");
    if (parts.length !== 3) return false;
    const [prefix, expiresAtStr, signature] = parts;
    if (prefix !== "lea-admin") return false;

    const expiresAt = Number(expiresAtStr);
    if (!Number.isFinite(expiresAt) || Date.now() > expiresAt) return false;

    const payload = `${prefix}.${expiresAtStr}`;
    const expectedSignature = await hmac(payload, secret);

    // comparación en tiempo constante
    if (expectedSignature.length !== signature.length) return false;
    let diff = 0;
    for (let i = 0; i < expectedSignature.length; i++) {
      diff |= expectedSignature.charCodeAt(i) ^ signature.charCodeAt(i);
    }
    return diff === 0;
  } catch {
    return false;
  }
}

export function checkCredentials(username: string, password: string): boolean {
  const validUser = process.env.ADMIN_USERNAME;
  const validPass = process.env.ADMIN_PASSWORD;
  if (!validUser || !validPass) return false;
  return username === validUser && password === validPass;
}

export const ADMIN_COOKIE_NAME = COOKIE_NAME;
export const ADMIN_SESSION_MAX_AGE = SESSION_DAYS * 24 * 60 * 60; // segundos
