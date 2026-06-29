import { Category } from "@/lib/types";
import ProductCard from "./ProductCard";

export default function CategorySection({ category }: { category: Category }) {
  return (
    <section id={category.id} className="py-10 px-4 sm:px-6 scroll-mt-28">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center gap-3 mb-1.5">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-dorado/50 to-dorado/50" />
          <h2 className="font-display text-2xl sm:text-3xl text-rosa-deep px-1 text-center">
            {category.label}
          </h2>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent via-dorado/50 to-dorado/50" />
        </div>

        {category.note && (
          <p className="text-center text-xs font-semibold uppercase tracking-wide text-dorado-deep mb-6">
            {category.note}
          </p>
        )}
        {!category.note && <div className="mb-6" />}

        <div className="grid gap-3 sm:grid-cols-2">
          {category.products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {category.addon && (
          <div className="mt-5 rounded-full bg-durazno/60 border border-dorado/30 px-5 py-2.5 text-center text-sm font-medium text-rosa-deep">
            {category.addon}
          </div>
        )}
      </div>
    </section>
  );
}
