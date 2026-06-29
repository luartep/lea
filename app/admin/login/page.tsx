"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "No se pudo iniciar sesión");
        setLoading(false);
        return;
      }
      router.push("/admin/productos");
      router.refresh();
    } catch {
      setError("Error de red. Intenta de nuevo.");
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-crema px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-3xl border border-dorado/25 bg-white px-7 py-8"
      >
        <div className="flex flex-col items-center mb-6">
          <div className="relative w-14 h-20 mb-3">
            <Image src="/logo-lea.png" alt="Léa Cafetería" fill className="object-contain" />
          </div>
          <h1 className="font-display text-xl text-rosa-deep">Panel de administración</h1>
        </div>

        <label className="block mb-3">
          <span className="block text-xs font-semibold text-carbon/60 mb-1">Usuario</span>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full rounded-xl border border-dorado/30 px-3 py-2.5 text-base focus:outline-none focus:border-rosa"
            autoComplete="username"
            required
          />
        </label>

        <label className="block mb-5">
          <span className="block text-xs font-semibold text-carbon/60 mb-1">Clave</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl border border-dorado/30 px-3 py-2.5 text-base focus:outline-none focus:border-rosa"
            autoComplete="current-password"
            required
          />
        </label>

        {error && (
          <p className="mb-4 text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-rosa-deep text-white py-2.5 text-sm font-semibold hover:bg-rosa-deep/90 transition-colors disabled:opacity-60"
        >
          {loading ? "Ingresando..." : "Ingresar"}
        </button>
      </form>
    </main>
  );
}
