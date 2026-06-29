import { Product } from "@/lib/types";
import { formatCLP } from "@/lib/format";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="relative rounded-2xl border border-dorado/25 bg-white/60 px-5 py-4 transition-colors hover:border-rosa/40 hover:bg-white">
      {product.badge === "NEW" && (
        <span className="absolute -top-2.5 right-4 rounded-full bg-rosa px-2.5 py-0.5 text-[0.6rem] font-bold uppercase tracking-wide text-white shadow-sm">
          Nuevo
        </span>
      )}

      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-display text-lg text-carbon leading-snug">{product.name}</h3>
        <span className="shrink-0 font-display text-base text-rosa-deep">
          {product.priceLabel ?? (product.price !== null ? formatCLP(product.price) : "Consultar")}
        </span>
      </div>

      {product.description && (
        <p className="mt-1 text-sm text-carbon/60 leading-relaxed">{product.description}</p>
      )}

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
    </article>
  );
}
