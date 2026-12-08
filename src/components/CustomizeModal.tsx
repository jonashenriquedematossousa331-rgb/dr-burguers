import { Minus, Plus, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ExtraOption, MenuItem } from '../types';
import { formatBRL } from '../utils/format';
import { ProductVisual } from './ProductVisual';

interface CustomizeModalProps {
  item: MenuItem | null;
  extras: ExtraOption[];
  onClose: () => void;
  onConfirm: (payload: {
    item: MenuItem;
    quantity: number;
    selectedExtras: ExtraOption[];
    removedIngredients: string[];
    notes: string;
  }) => void;
}

export function CustomizeModal({
  item,
  extras,
  onClose,
  onConfirm,
}: CustomizeModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedExtraIds, setSelectedExtraIds] = useState<string[]>([]);
  const [removedIngredients, setRemovedIngredients] = useState<string[]>([]);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    setQuantity(1);
    setSelectedExtraIds([]);
    setRemovedIngredients([]);
    setNotes('');
  }, [item]);

  if (!item) return null;

  const isBurger =
    item.category === 'tradicionais' ||
    item.category === 'especiais' ||
    item.category === 'premium';

  const selectedExtras = extras.filter((e) => selectedExtraIds.includes(e.id));
  const extrasTotal = selectedExtras.reduce((sum, e) => sum + e.price, 0);
  const totalPrice = (item.price + extrasTotal) * quantity;

  const toggleExtra = (id: string) => {
    setSelectedExtraIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleRemovedIngredient = (ingredient: string) => {
    setRemovedIngredients((prev) =>
      prev.includes(ingredient)
        ? prev.filter((x) => x !== ingredient)
        : [...prev, ingredient]
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customize-modal-title"
    >
      <div className="flex max-h-[92vh] w-full max-w-xl flex-col overflow-hidden rounded-t-2xl border border-white/15 bg-[#181818] sm:rounded-2xl">
        {/* Top Media Header */}
        <div className="relative h-48 w-full shrink-0 bg-[#111111]">
          <ProductVisual
            imageUrl={item.imageUrl}
            visualType={item.visualType}
            alt={item.name}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181818] via-black/30 to-transparent"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar personalização"
            className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white hover:bg-[#E6392F] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 pb-6 pt-2">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2
                id="customize-modal-title"
                className="font-display text-2xl font-extrabold uppercase text-[#F5F5F5]"
              >
                {item.name}
              </h2>
              <p className="mt-1 text-sm text-[#B8B8B8]">{item.description}</p>
            </div>
            <span className="tabular-nums font-display text-2xl font-bold text-[#FFBF3F] shrink-0">
              {formatBRL(item.price)}
            </span>
          </div>

          {isBurger && extras.length > 0 && (
            <div className="mt-6 border-t border-white/10 pt-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#FFBF3F]">
                Turbinar com Adicionais
              </h3>
              <div className="mt-3 space-y-2">
                {extras.map((extra) => {
                  const checked = selectedExtraIds.includes(extra.id);
                  return (
                    <label
                      key={extra.id}
                      className={`flex min-h-[44px] cursor-pointer items-center justify-between rounded-lg border px-3.5 py-2 text-sm transition-colors ${
                        checked
                          ? 'border-[#FFBF3F] bg-[#FFBF3F]/10 text-[#F5F5F5]'
                          : 'border-white/10 bg-[#121212] text-[#D4D4D4] hover:border-white/25'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleExtra(extra.id)}
                          className="h-4 w-4 accent-[#FFBF3F]"
                        />
                        <span>{extra.name}</span>
                      </span>
                      <span className="tabular-nums font-semibold text-[#FFBF3F]">
                        + {formatBRL(extra.price)}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          {item.ingredients.length > 0 && (
            <div className="mt-6 border-t border-white/10 pt-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#A3A3A3]">
                Retirar algum ingrediente?
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {item.ingredients.map((ing) => {
                  const removed = removedIngredients.includes(ing);
                  return (
                    <button
                      key={ing}
                      type="button"
                      onClick={() => toggleRemovedIngredient(ing)}
                      className={`min-h-[36px] rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        removed
                          ? 'border-[#E6392F] bg-[#E6392F]/15 text-[#FFB4AE] line-through'
                          : 'border-white/10 bg-[#121212] text-[#D4D4D4] hover:border-white/25'
                      }`}
                    >
                      {removed ? `Sem ${ing}` : ing}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="mt-6 border-t border-white/10 pt-5">
            <label
              htmlFor="item-notes"
              className="block text-xs font-bold uppercase tracking-wider text-[#A3A3A3]"
            >
              Observações para a cozinha (opcional)
            </label>
            <textarea
              id="item-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ex.: Ponto da carne ao ponto, molho à parte..."
              className="mt-2 w-full rounded-lg border border-white/15 bg-[#121212] p-3 text-sm text-[#F5F5F5] placeholder-[#737373] focus:border-[#FFBF3F] focus:outline-none"
            />
          </div>
        </div>

        {/* Sticky Footer Actions */}
        <div className="flex items-center justify-between gap-4 border-t border-white/10 bg-[#141414] px-6 py-4">
          <div className="flex items-center rounded-lg border border-white/15 bg-[#1A1A1A]">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Diminuir quantidade"
              className="flex h-11 w-10 items-center justify-center text-[#F5F5F5] hover:text-[#FFBF3F] cursor-pointer"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="tabular-nums w-8 text-center text-sm font-bold text-[#F5F5F5]">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="Aumentar quantidade"
              className="flex h-11 w-10 items-center justify-center text-[#F5F5F5] hover:text-[#FFBF3F] cursor-pointer"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() =>
              onConfirm({
                item,
                quantity,
                selectedExtras,
                removedIngredients,
                notes,
              })
            }
            className="flex min-h-[44px] flex-1 items-center justify-between gap-3 rounded-lg bg-[#E6392F] px-5 py-2.5 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#CC2D24] cursor-pointer"
          >
            <span>ADICIONAR</span>
            <span className="tabular-nums">{formatBRL(totalPrice)}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
