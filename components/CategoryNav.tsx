"use client";

import { useEffect, useRef, useState } from "react";
import { Category } from "@/lib/types";

export default function CategoryNav({ categories }: { categories: Category[] }) {
  const [active, setActive] = useState(categories[0]?.id ?? "");
  const railRef = useRef<HTMLDivElement>(null);

  // valor mostrado: si todavía no hay "active" (categorías recién llegaron
  // de la API), cae al primero sin necesitar un setState extra en un efecto
  const displayActive = active || categories[0]?.id || "";

  useEffect(() => {
    const sections = categories
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        // pick the entry closest to the top among those currently intersecting
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          const top = visible.reduce((a, b) =>
            a.boundingClientRect.top < b.boundingClientRect.top ? a : b
          );
          setActive(top.target.id);
        }
      },
      { rootMargin: "-120px 0px -65% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [categories]);

  useEffect(() => {
    const btn = railRef.current?.querySelector<HTMLElement>(`[data-id="${displayActive}"]`);
    btn?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [displayActive]);

  function handleClick(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 108;
    window.scrollTo({ top: y, behavior: "smooth" });
  }

  return (
    <div className="sticky top-16 z-40 bg-crema/95 backdrop-blur-md border-b border-rosa/15">
      <div
        ref={railRef}
        className="no-scrollbar mx-auto max-w-5xl flex gap-2 overflow-x-auto px-4 sm:px-6 py-3"
      >
        {categories.map((c) => (
          <button
            key={c.id}
            data-id={c.id}
            onClick={() => handleClick(c.id)}
            className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium whitespace-nowrap transition-colors ${
              displayActive === c.id
                ? "bg-rosa-deep text-white shadow-sm"
                : "bg-white text-carbon/65 border border-dorado/30 hover:border-rosa/40 hover:text-rosa-deep"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>
    </div>
  );
}
