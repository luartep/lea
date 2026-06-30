"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AdminProduct, AdminCategory } from "@/lib/admin-types";
import ProductForm from "@/components/admin/ProductForm";
import CategoryForm from "@/components/admin/CategoryForm";
import { formatCLP } from "@/lib/format";

type LoadState = "loading" | "error" | "ready";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [categories, setCategories] = useState<AdminCategory[]>([]);
  const [state, setState] = useState<LoadState>("loading");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [editingProduct, setEditingProduct] = useState<AdminProduct | null>(null);
  const [creatingInCategory, setCreatingInCategory] = useState<string | null>(null);
  const [creatingCategory, setCreatingCategory] = useState(false);
  const [editingCategory, setEditingCategory] = useState<AdminCategory | null>(null);

  async function loadData() {
    setState("loading");
    setErrorMsg(null);
    try {
      const [productsRes, categoriesRes] = await Promise.all([
        fetch("/api/admin/products"),
        fetch("/api/admin/categories"),
      ]);

      if (!productsRes.ok || !categoriesRes.ok) {
        setErrorMsg("No se pudieron cargar los datos. ¿Está conectada la base de datos?");
        setState("error");
        return;
      }

      const productsData = await productsRes.json();
      const categoriesData = await categoriesRes.json();
      setProducts(productsData.products ?? []);
      setCategories(categoriesData.categories ?? []);
      setState("ready");
    } catch {
      setErrorMsg("Error de red al cargar los datos.");
      setState("error");
    }
  }

  useEffect(() => {
    // la lógica de carga vive dentro del efecto: el linter exige que un
    // efecto no llame setState de forma directamente visible en su cuerpo
    // hacia una función externa: lo resolvemos definiendo el fetch inicial
    // directamente aquí en vez de delegar a loadData (que sí se reusa desde
    // reload(), donde no aplica esta regla porque no corre dentro de un efecto)
    let cancelled = false;

    async function initialLoad() {
      setState("loading");
      setErrorMsg(null);
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          fetch("/api/admin/products"),
          fetch("/api/admin/categories"),
        ]);

        if (!productsRes.ok || !categoriesRes.ok) {
          if (!cancelled) {
            setErrorMsg("No se pudieron cargar los datos. ¿Está conectada la base de datos?");
            setState("error");
          }
          return;
        }

        const productsData = await productsRes.json();
        const categoriesData = await categoriesRes.json();

        if (!cancelled) {
          setProducts(productsData.products ?? []);
          setCategories(categoriesData.categories ?? []);
          setState("ready");
        }
      } catch {
        if (!cancelled) {
          setErrorMsg("Error de red al cargar los datos.");
          setState("error");
        }
      }
    }

    initialLoad();
    return () => {
      cancelled = true;
    };
  }, []);

  function reload() {
    setEditingProduct(null);
    setCreatingInCategory(null);
    setCreatingCategory(false);
    setEditingCategory(null);
    loadData();
  }

  async function handleDelete(product: AdminProduct) {
    if (!confirm(`¿Eliminar "${product.name}"? Esta acción no se puede deshacer.`)) return;
    try {
      const res = await fetch(`/api/admin/products/${product.id}`, { method: "DELETE" });
      if (!res.ok) {
        alert("No se pudo eliminar el producto.");
        return;
      }
      setProducts((prev) => prev.filter((p) => p.id !== product.id));
    } catch {
      alert("Error de red al eliminar.");
    }
  }

  async function handleToggleActive(product: AdminProduct) {
    try {
      const res = await fetch(`/api/admin/products/${product.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ active: !product.active }),
      });
      if (!res.ok) return;
      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? { ...p, active: !p.active } : p))
      );
    } catch {
      // si falla, simplemente no se actualiza visualmente; el usuario puede reintentar
    }
  }

  async function handleDeleteCategory(cat: AdminCategory) {
    if (!confirm(`¿Eliminar la categoría "${cat.label}"? Recuerda que debe estar vacía.`)) return;
    try {
      const res = await fetch(`/api/admin/categories/${cat.id}`, { method: "DELETE" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        alert(data.error ?? "No se pudo eliminar la categoría.");
        return;
      }
      reload();
    } catch {
      alert("Error de red al eliminar la categoría.");
    }
  }

  if (state === "loading") {
    return (
      <div className="flex items-center justify-center py-20 text-carbon/50 text-sm">
        Cargando productos...
      </div>
    );
  }

  if (state === "error") {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
        <p className="text-sm text-carbon/60 max-w-sm">{errorMsg}</p>
        <button
          onClick={reload}
          className="rounded-full bg-rosa-deep text-white px-5 py-2 text-sm font-semibold hover:bg-rosa-deep/90"
        >
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl text-rosa-deep">Productos</h1>
        <div className="flex items-center gap-4">
          <span className="text-sm text-carbon/50">{products.length} productos en total</span>
          <button
            onClick={() => {
              setCreatingCategory(true);
              setCreatingInCategory(null);
              setEditingProduct(null);
            }}
            className="text-xs font-semibold text-rosa-deep hover:underline"
          >
            + Agregar categoría
          </button>
        </div>
      </div>

      {creatingCategory && (
        <CategoryForm
          categories={categories}
          onSaved={reload}
          onCancel={() => setCreatingCategory(false)}
        />
      )}

      {categories.map((cat) => {
        const catProducts = products.filter((p) => p.category === cat.id);
        return (
          <section key={cat.id}>
            {editingCategory?.id === cat.id ? (
              <div className="mb-3">
                <CategoryForm
                  category={cat}
                  categories={categories}
                  onSaved={reload}
                  onCancel={() => setEditingCategory(null)}
                />
              </div>
            ) : (
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display text-lg text-carbon">{cat.label}</h2>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      setEditingCategory(cat);
                      setCreatingCategory(false);
                      setCreatingInCategory(null);
                      setEditingProduct(null);
                    }}
                    className="text-xs font-semibold text-carbon/55 hover:text-rosa-deep"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleDeleteCategory(cat)}
                    className="text-xs font-semibold text-red-500 hover:underline"
                  >
                    Eliminar
                  </button>
                  <button
                    onClick={() => {
                      setCreatingInCategory(cat.id);
                      setEditingProduct(null);
                      setEditingCategory(null);
                    }}
                    className="text-xs font-semibold text-rosa-deep hover:underline"
                  >
                    + Agregar producto
                  </button>
                </div>
              </div>
            )}

            {creatingInCategory === cat.id && (
              <div className="mb-3">
                <ProductForm
                  product={null}
                  categories={categories}
                  defaultCategory={cat.id}
                  onSaved={reload}
                  onCancel={() => setCreatingInCategory(null)}
                />
              </div>
            )}

            <div className="space-y-2">
              {catProducts.length === 0 && creatingInCategory !== cat.id && (
                <p className="text-sm text-carbon/40 italic">Sin productos en esta categoría.</p>
              )}

              {catProducts.map((p) =>
                editingProduct?.id === p.id ? (
                  <ProductForm
                    key={p.id}
                    product={p}
                    categories={categories}
                    onSaved={reload}
                    onCancel={() => setEditingProduct(null)}
                  />
                ) : (
                  <div
                    key={p.id}
                    className={`flex items-center gap-3 rounded-xl border px-4 py-3 ${
                      p.active ? "border-dorado/20 bg-white" : "border-dorado/10 bg-carbon/5 opacity-60"
                    }`}
                  >
                    {p.image ? (
                      <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0">
                        <Image src={p.image} alt="" fill className="object-cover" />
                      </div>
                    ) : (
                      <div className="w-12 h-12 rounded-lg bg-dorado/10 shrink-0" />
                    )}

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-display text-base text-carbon truncate">{p.name}</p>
                        {p.is_new && (
                          <span className="rounded-full bg-rosa px-2 py-0.5 text-[0.6rem] font-bold text-white uppercase">
                            Nuevo
                          </span>
                        )}
                        {!p.active && (
                          <span className="rounded-full bg-carbon/20 px-2 py-0.5 text-[0.6rem] font-semibold text-carbon/60 uppercase">
                            Inactivo
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-carbon/55">
                        {p.price !== null ? formatCLP(p.price) : "Consultar"}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <button
                        onClick={() => handleToggleActive(p)}
                        className="text-xs font-semibold text-carbon/55 hover:text-rosa-deep"
                      >
                        {p.active ? "Ocultar" : "Mostrar"}
                      </button>
                      <button
                        onClick={() => {
                          setEditingProduct(p);
                          setCreatingInCategory(null);
                        }}
                        className="text-xs font-semibold text-rosa-deep hover:underline"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => handleDelete(p)}
                        className="text-xs font-semibold text-red-500 hover:underline"
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                )
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
