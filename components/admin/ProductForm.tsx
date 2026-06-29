"use client";

import { useState } from "react";
import Image from "next/image";
import { AdminProduct, AdminCategory } from "@/lib/admin-types";
import { ModifierGroup } from "@/lib/types";
import { fileToCompressedDataUrl } from "@/lib/image-upload";
import ModifierGroupsEditor from "./ModifierGroupsEditor";

interface Props {
  product: AdminProduct | null; // null = creando uno nuevo
  categories: AdminCategory[];
  defaultCategory?: string;
  onSaved: () => void;
  onCancel: () => void;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function ProductForm({ product, categories, defaultCategory, onSaved, onCancel }: Props) {
  const isEditing = product !== null;
  const [name, setName] = useState(product?.name ?? "");
  const [description, setDescription] = useState(product?.description ?? "");
  const [price, setPrice] = useState<string>(product?.price?.toString() ?? "");
  const [consultar, setConsultar] = useState(product?.price === null);
  const [category, setCategory] = useState(product?.category ?? defaultCategory ?? categories[0]?.id ?? "");
  const [image, setImage] = useState<string | null>(product?.image ?? null);
  const [isNew, setIsNew] = useState(product?.is_new ?? false);
  const [active, setActive] = useState(product?.active ?? true);
  const [modifierGroups, setModifierGroups] = useState<ModifierGroup[]>(product?.modifier_groups ?? []);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const dataUrl = await fileToCompressedDataUrl(file);
      setImage(dataUrl);
    } catch {
      setError("No se pudo procesar la imagen. Intenta con otra foto.");
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError("El nombre es obligatorio");
      return;
    }
    if (!category) {
      setError("Selecciona una categoría");
      return;
    }

    setSaving(true);

    const payload = {
      name: name.trim(),
      description: description.trim(),
      price: consultar ? null : Number(price) || 0,
      category,
      image,
      isNew,
      active,
      modifierGroups,
    };

    try {
      let res: Response;
      if (isEditing) {
        res = await fetch(`/api/admin/products/${product!.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } else {
        const id = slugify(name);
        res = await fetch("/api/admin/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...payload, id, sortOrder: 999 }),
        });
      }

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error ?? "No se pudo guardar el producto");
        setSaving(false);
        return;
      }

      onSaved();
    } catch {
      setError("Error de red. Verifica tu conexión e intenta de nuevo.");
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-dorado/30 bg-white p-5 space-y-4"
    >
      <h3 className="font-display text-lg text-rosa-deep">
        {isEditing ? `Editar: ${product!.name}` : "Nuevo producto"}
      </h3>

      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="block text-xs font-semibold text-carbon/60 mb-1">Nombre</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-lg border border-dorado/30 px-3 py-2 text-base"
            required
          />
        </label>

        <label className="block">
          <span className="block text-xs font-semibold text-carbon/60 mb-1">Categoría</span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-lg border border-dorado/30 px-3 py-2 text-base bg-white"
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="block">
        <span className="block text-xs font-semibold text-carbon/60 mb-1">Descripción</span>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
          className="w-full rounded-lg border border-dorado/30 px-3 py-2 text-base"
        />
      </label>

      <div className="flex items-center gap-4">
        <label className="flex-1">
          <span className="block text-xs font-semibold text-carbon/60 mb-1">Precio (CLP)</span>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            disabled={consultar}
            className="w-full rounded-lg border border-dorado/30 px-3 py-2 text-base disabled:bg-carbon/5 disabled:text-carbon/40"
          />
        </label>
        <label className="flex items-center gap-2 text-sm pt-5">
          <input
            type="checkbox"
            checked={consultar}
            onChange={(e) => setConsultar(e.target.checked)}
            className="w-4 h-4"
          />
          &quot;Consultar&quot;
        </label>
      </div>

      <div className="flex items-center gap-6">
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={isNew}
            onChange={(e) => setIsNew(e.target.checked)}
            className="w-4 h-4"
          />
          Marcar como &quot;Nuevo&quot;
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={active}
            onChange={(e) => setActive(e.target.checked)}
            className="w-4 h-4"
          />
          Visible en el menú (activo)
        </label>
      </div>

      <div>
        <span className="block text-xs font-semibold text-carbon/60 mb-2">Foto del producto</span>
        <div className="flex items-center gap-4">
          {image ? (
            <div className="relative w-20 h-20 rounded-xl overflow-hidden border border-dorado/25">
              <Image src={image} alt="" fill className="object-cover" />
            </div>
          ) : (
            <div className="w-20 h-20 rounded-xl border border-dashed border-dorado/40 flex items-center justify-center text-carbon/30 text-xs text-center px-1">
              Sin foto
            </div>
          )}
          <div className="flex flex-col gap-1.5">
            <label className="cursor-pointer text-sm font-semibold text-rosa-deep hover:underline">
              {uploading ? "Procesando..." : image ? "Cambiar foto" : "Subir foto"}
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                disabled={uploading}
                className="hidden"
              />
            </label>
            {image && (
              <button
                type="button"
                onClick={() => setImage(null)}
                className="text-xs text-carbon/50 hover:text-red-600 text-left"
              >
                Quitar foto
              </button>
            )}
          </div>
        </div>
      </div>

      <div>
        <span className="block text-xs font-semibold text-carbon/60 mb-2">
          Grupos de modificadores (opcional)
        </span>
        <ModifierGroupsEditor groups={modifierGroups} onChange={setModifierGroups} />
      </div>

      {error && <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</p>}

      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={saving || uploading}
          className="rounded-full bg-rosa-deep text-white px-5 py-2 text-sm font-semibold hover:bg-rosa-deep/90 disabled:opacity-60"
        >
          {saving ? "Guardando..." : "Guardar"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-full border border-dorado/30 px-5 py-2 text-sm font-semibold text-carbon/60 hover:bg-dorado/10"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}
