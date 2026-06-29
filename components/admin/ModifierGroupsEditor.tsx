"use client";

import { ModifierGroup } from "@/lib/types";

interface Props {
  groups: ModifierGroup[];
  onChange: (groups: ModifierGroup[]) => void;
}

export default function ModifierGroupsEditor({ groups, onChange }: Props) {
  function updateGroup(index: number, updated: Partial<ModifierGroup>) {
    const next = groups.map((g, i) => (i === index ? { ...g, ...updated } : g));
    onChange(next);
  }

  function removeGroup(index: number) {
    onChange(groups.filter((_, i) => i !== index));
  }

  function addGroup() {
    onChange([...groups, { label: "Nuevo grupo", options: [] }]);
  }

  function updateOption(groupIndex: number, optIndex: number, field: "name" | "price", value: string) {
    const group = groups[groupIndex];
    const options = group.options.map((opt, i) =>
      i === optIndex ? { ...opt, [field]: field === "price" ? Number(value) || 0 : value } : opt
    );
    updateGroup(groupIndex, { options });
  }

  function removeOption(groupIndex: number, optIndex: number) {
    const group = groups[groupIndex];
    updateGroup(groupIndex, { options: group.options.filter((_, i) => i !== optIndex) });
  }

  function addOption(groupIndex: number) {
    const group = groups[groupIndex];
    updateGroup(groupIndex, { options: [...group.options, { name: "", price: 0 }] });
  }

  return (
    <div className="space-y-4">
      {groups.map((group, gi) => (
        <div key={gi} className="rounded-xl border border-dorado/25 bg-durazno/20 p-3">
          <div className="flex items-center gap-2 mb-2">
            <input
              type="text"
              value={group.label}
              onChange={(e) => updateGroup(gi, { label: e.target.value })}
              placeholder="Nombre del grupo (ej. Agregados)"
              className="flex-1 rounded-lg border border-dorado/30 px-2.5 py-1.5 text-sm bg-white"
            />
            <button
              type="button"
              onClick={() => removeGroup(gi)}
              className="text-xs text-red-600 hover:underline shrink-0"
            >
              Eliminar grupo
            </button>
          </div>

          <div className="space-y-1.5">
            {group.options.map((opt, oi) => (
              <div key={oi} className="flex items-center gap-2">
                <input
                  type="text"
                  value={opt.name}
                  onChange={(e) => updateOption(gi, oi, "name", e.target.value)}
                  placeholder="Opción (ej. Jamón serrano)"
                  className="flex-1 rounded-lg border border-dorado/25 px-2.5 py-1.5 text-sm bg-white"
                />
                <span className="text-xs text-carbon/50">+$</span>
                <input
                  type="number"
                  value={opt.price}
                  onChange={(e) => updateOption(gi, oi, "price", e.target.value)}
                  className="w-20 rounded-lg border border-dorado/25 px-2 py-1.5 text-sm bg-white"
                />
                <button
                  type="button"
                  onClick={() => removeOption(gi, oi)}
                  className="text-carbon/40 hover:text-red-600 shrink-0"
                  aria-label="Quitar opción"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => addOption(gi)}
            className="mt-2 text-xs font-semibold text-rosa-deep hover:underline"
          >
            + Agregar opción
          </button>
        </div>
      ))}

      <button
        type="button"
        onClick={addGroup}
        className="text-sm font-semibold text-rosa-deep hover:underline"
      >
        + Agregar grupo de modificadores
      </button>
    </div>
  );
}
