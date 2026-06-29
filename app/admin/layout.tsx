"use client";

import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-crema">
      <header className="bg-white border-b border-dorado/20 px-5 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="relative w-7 h-10">
            <Image src="/logo-lea.png" alt="Léa" fill className="object-contain" />
          </div>
          <span className="font-display text-base text-rosa-deep">Panel Léa Cafetería</span>
        </div>
        <button
          onClick={handleLogout}
          className="text-sm font-medium text-carbon/60 hover:text-rosa-deep transition-colors"
        >
          Cerrar sesión
        </button>
      </header>
      <main className="px-4 sm:px-6 py-6 max-w-5xl mx-auto">{children}</main>
    </div>
  );
}
