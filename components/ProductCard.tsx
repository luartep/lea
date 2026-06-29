"use client";

import Image from "next/image";
import { Product } from "@/lib/types";
import { formatCLP } from "@/lib/format";
import { useOrder } from "@/lib/OrderContext";

export default function ProductCard({ product }: { product: Product }) {
  const { lines, add, setQty } = useOrder();
  const line = lines.find((l) => l.product.id === product.id);
  const qty = line?.qty ?? 0;
  const canAdd = product.price !== null; // items "consultar" no se pueden marcar con un precio fijo

  return (
    <article
      className={`relative rounded-2xl border px-5 py-4 transition-colors ${
        qty > 0
          ? "border-rosa/50 bg-white"
          : "border-dorado/25 bg-white/60 hover:border-rosa/40 hover:bg-white"
      }`}
    >
      {product.badge === "NEW" && (
        <span className="absolute -top-2.5 right-4 rounded-full bg-rosa px-2.5 py-0.5 text-[0.6rem] font-bold uppercase tracking-wide text-white shadow-sm">
          Nuevo
        </span>
      )}

      <div className="flex gap-3">
        {product.image && (
          <div className="relative w-16 h-16 shrink-0 rounded-xl overflow-hidden">
            <Image src={product.image} alt={product.name} fill className="object-cover" />
          </div>
        )}

        <div className="flex-1 min-w-0">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-display text-lg text-carbon leading-snug">{product.name}</h3>
            <span className="shrink-0 font-display text-base text-rosa-deep">
              {product.priceLabel ?? (product.price !== null ? formatCLP(product.price) : "Consultar")}
            </span>
          </div>

          {product.description && (
            <p className="mt-1 text-sm text-carbon/60 leading-relaxed">{product.description}</p>
          )}
        </div>
      </div>

      {product.modifierGroups?.map((group) => (
        <div key={group.label} className="mt-2.5 pt-2.5 border-t border-dorado/15">
          <p className="text-[0.7rem] font-semibold uppercase tracking-wide text-dorado-deep">
            {group.label}
          </p>
          <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-0.5">
            {group.options.map((opt) => (
              <li key={opt.name} className="text-xs text-carbon/55">
                {opt.name}
                {opt.price > 0 && (
                  <span className="text-rosa-deep"> · +{formatCLP(opt.price)}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}

      {canAdd && (
        <div className="mt-3 flex justify-end">
          {qty === 0 ? (
            <button
              onClick={() => add(product)}
              className="flex items-center gap-1.5 rounded-full bg-rosa/10 px-3.5 py-1.5 text-xs font-semibold text-rosa-deep hover:bg-rosa/20 transition-colors"
              aria-label={`Agregar ${product.name} a mi pedido`}
            >
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
                <path d="M12 5v14m-7-7h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" fill="none" />
              </svg>
              Agregar
            </button>
          ) : (
            <div className="flex items-center gap-3 rounded-full bg-rosa-deep px-1 py-1">
              <button
                onClick={() => setQty(product.id, qty - 1)}
                className="w-7 h-7 flex items-center justify-center rounded-full text-white hover:bg-white/15 transition-colors"
                aria-label={`Quitar uno de ${product.name}`}
              >
                −
              </button>
              <span className="min-w-[1.2rem] text-center text-sm font-semibold text-white">
                {qty}
              </span>
              <button
                onClick={() => setQty(product.id, qty + 1)}
                className="w-7 h-7 flex items-center justify-center rounded-full text-white hover:bg-white/15 transition-colors"
                aria-label={`Agregar uno más de ${product.name}`}
              >
                +
              </button>
            </div>
          )}
        </div>
      )}
    </article>
  );
}
