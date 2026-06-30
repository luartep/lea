"use client";

import { useState } from "react";
import { AdminCategory } from "@/lib/admin-types";

interface Props {
  category?: AdminCategory;          // undefined = crear, definido = editar
  categories: AdminCategory[];       // lista completa (excluye la que se edita al calcular posición)
  onSaved: () => void;
  onCancel: () => void;
}

export default function CategoryForm({ category, categories, onSaved, onCancel }: Props) {
  const isEditing = category !== undefined;

  // al editar, excluimos la propia categoría de la lista de referencia para posicionamiento
  const otherCats = categories.filter((c) => c.id !== category?.id);

  // posición actual de la categoría que se edita (en cuánto lugar queda en la lista completa)
  const currentIndex = isEditing
    ? categories.findIndex((c) => c.id === category!.id)
    : categories.length;

  const [label, setLabel] = useState(category?.label ?? "");
  const [note, setNote] = useState(category?.note ?? "");
  const [addon, setAddon] = useState(category?.addon ?? "");
  // posición expresada como "índice dentro de otherCats después del cual queda"
  // 0 = al inicio; n = después del n-ésimo elemento de otherCats
  const [position, setPosition] = useState<number>(
    isEditing ? Math.min(currentIndex, otherCats.length) : otherCats.length
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!label.trim()) {
      setError("El nombre de la categoría es obligatorio");
      return;
    }

    setSaving(true);
    try {
      // el sort_order que enviamos es el sort_order del elemento de otherCats
      // que queda ANTES de la posición elegida, +0.5 (el backend lo redondea/reordena)
      // Más simple: enviamos el índice de inserción como sortOrder y el backend
      // reordena correctamente haciendo UPDATE ... WHERE sort_order >= $1
      const sortOrder = position;

      let res: Response;
      if (isEditing) {
        res = await fetch(`/api/admin/categories/${category!.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            label: label.trim(),
            note: note.trim() || null,
            addon: addon.trim() || null,
            sortOrder,
          }),
        });
      } else {
        res = await fetch("/api/admin/categories", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            label: label.trim(),
            note: note.trim() || null,
            addon: addon.trim() || null,
            sortOrder,
          }),
        });
      }

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error ?? "No se pudo guardar la categoría");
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
        {isEditing ? `Editar: ${category!.label}` : "Nueva categoría"}
      </h3>

      <label className="block">
        <span className="block text-xs font-semibold text-carbon/60 mb-1">Nombre</span>
        <input
          type="text"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder="Ej. Postres de Temporada"
          className="w-full rounded-lg border border-dorado/30 px-3 py-2 text-base"
          required
        />
      </label>

      <label className="block">
        <span className="block text-xs font-semibold text-carbon/60 mb-1">
          Posición en el menú
        </span>
        <select
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="w-full rounded-lg border border-dorado/30 px-3 py-2 text-base bg-white"
        >
          <option value={0}>
            Al inicio{otherCats[0] ? `, antes de "${otherCats[0].label}"` : ""}
          </option>
          {otherCats.map((cat, i) => (
            <option key={cat.id} value={i + 1}>
              Después de &quot;{cat.label}&quot;
            </option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className="block text-xs font-semibold text-carbon/60 mb-1">
          Nota (opcional, ej. horario)
        </span>
        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Ej. Horario de 7:45 a 12:00 hrs"
          className="w-full rounded-lg border border-dorado/30 px-3 py-2 text-base"
        />
      </label>

      <label className="block">
        <span className="block text-xs font-semibold text-carbon/60 mb-1">
          Aviso destacado (opcional)
        </span>
        <input
          type="text"
          value={addon}
          onChange={(e) => setAddon(e.target.value)}
          placeholder="Ej. + $1.100 agrega leche a tu café"
          className="w-full rounded-lg border border-dorado/30 px-3 py-2 text-base"
        />
      </label>

      {error && <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</p>}

      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={saving}
          className="rounded-full bg-rosa-deep text-white px-5 py-2 text-sm font-semibold hover:bg-rosa-deep/90 disabled:opacity-60"
        >
          {saving ? "Guardando..." : isEditing ? "Guardar cambios" : "Crear categoría"}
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
