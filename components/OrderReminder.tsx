"use client";

import { useState } from "react";
import { useOrder } from "@/lib/OrderContext";
import { formatCLP } from "@/lib/format";

export default function OrderReminder() {
  const { lines, totalItems, totalPrice, setQty, remove, clear } = useOrder();
  const [open, setOpen] = useState(false);

  if (totalItems === 0 && !open) return null;

  return (
    <>
      {/* floating pill button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-rosa-deep px-5 py-3.5 text-white shadow-lg shadow-rosa-deep/30 hover:bg-rosa-deep/90 transition-colors"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
            <path d="M3 4h2l.4 2M7 13h10l3-7H6.4M7 13L5.4 6M7 13l-1.5 3H18M9 19a1 1 0 100 2 1 1 0 000-2zm8 0a1 1 0 100 2 1 1 0 000-2z" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-sm font-semibold">Mi pedido</span>
          <span className="flex items-center justify-center min-w-[1.4rem] h-5 rounded-full bg-white text-rosa-deep text-xs font-bold px-1">
            {totalItems}
          </span>
        </button>
      )}

      {/* drawer overlay */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center sm:justify-center">
          <div
            className="absolute inset-0 bg-carbon/40"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />

          <div className="relative w-full sm:max-w-md sm:rounded-3xl rounded-t-3xl bg-crema max-h-[80vh] flex flex-col shadow-2xl">
            <div className="flex items-center justify-between px-5 pt-5 pb-3 border-b border-dorado/20">
              <div>
                <h2 className="font-display text-xl text-rosa-deep">Mi pedido</h2>
                <p className="text-xs text-carbon/55">
                  Para recordar qué pedirle al mesero — esto no envía nada todavía
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-dorado/10 text-carbon/60"
                aria-label="Cerrar"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-3">
              {lines.length === 0 ? (
                <p className="text-sm text-carbon/55 text-center py-8">
                  Todavía no agregaste nada. Toca &quot;Agregar&quot; en cualquier producto del
                  menú.
                </p>
              ) : (
                <ul className="space-y-3">
                  {lines.map(({ product, qty }) => (
                    <li key={product.id} className="flex items-center gap-3">
                      <div className="flex-1 min-w-0">
                        <p className="font-display text-base text-carbon leading-snug truncate">
                          {product.name}
                        </p>
                        {product.price !== null && (
                          <p className="text-xs text-carbon/55">
                            {formatCLP(product.price)} c/u
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2 rounded-full bg-white border border-dorado/25 px-1 py-1">
                        <button
                          onClick={() => setQty(product.id, qty - 1)}
                          className="w-6 h-6 flex items-center justify-center rounded-full text-rosa-deep hover:bg-rosa/10"
                          aria-label={`Quitar uno de ${product.name}`}
                        >
                          −
                        </button>
                        <span className="min-w-[1.1rem] text-center text-sm font-semibold">
                          {qty}
                        </span>
                        <button
                          onClick={() => setQty(product.id, qty + 1)}
                          className="w-6 h-6 flex items-center justify-center rounded-full text-rosa-deep hover:bg-rosa/10"
                          aria-label={`Agregar uno más de ${product.name}`}
                        >
                          +
                        </button>
                      </div>

                      <span className="w-20 text-right text-sm font-semibold text-rosa-deep shrink-0">
                        {product.price !== null ? formatCLP(product.price * qty) : ""}
                      </span>

                      <button
                        onClick={() => remove(product.id)}
                        className="text-carbon/35 hover:text-rosa-deep shrink-0"
                        aria-label={`Quitar ${product.name} del pedido`}
                      >
                        ✕
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {lines.length > 0 && (
              <div className="px-5 py-4 border-t border-dorado/20">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-semibold text-carbon/70">Total estimado</span>
                  <span className="font-display text-xl text-rosa-deep">
                    {formatCLP(totalPrice)}
                  </span>
                </div>
                <button
                  onClick={clear}
                  className="w-full rounded-full border border-rosa-deep/30 py-2.5 text-sm font-semibold text-rosa-deep hover:bg-rosa/10 transition-colors"
                >
                  Vaciar lista
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
