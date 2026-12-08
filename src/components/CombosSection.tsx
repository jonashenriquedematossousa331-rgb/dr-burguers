import { Check, ShoppingBag } from 'lucide-react';
import { ComboOffer } from '../types';
import { formatBRL } from '../utils/format';
import { ProductVisual } from './ProductVisual';

interface CombosSectionProps {
  combos: ComboOffer[];
  onOrderCombo: (combo: ComboOffer) => void;
}

export function CombosSection({ combos, onOrderCombo }: CombosSectionProps) {
  if (combos.length === 0) {
    return null;
  }

  return (
    <section
      id="combos"
      className="border-b border-white/10 bg-[#111111] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FFBF3F]">
              Ofertas e Combos
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-[#F5F5F5] sm:text-4xl [text-wrap:balance]">
              SEU PRÓXIMO FAVORITO ESTÁ AQUI!
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#B3B3B3]">
            Hambúrguer, batata crocante e bebida gelada com vantagem real no preço final.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {combos.map((combo) => {
            const savings = Math.max(0, combo.originalPrice - combo.promoPrice);
            return (
              <article
                key={combo.id}
                className="group grid overflow-hidden rounded-xl border border-[#FFBF3F]/30 bg-[#1A1A1A] sm:grid-cols-12 transition-colors hover:border-[#FFBF3F]/70"
              >
                <div className="relative aspect-[4/3] sm:aspect-auto sm:col-span-5 overflow-hidden bg-[#141414]">
                  <ProductVisual
                    imageUrl={combo.imageUrl}
                    visualType="classic"
                    alt={combo.name}
                  />
                  <span className="absolute left-3.5 top-3.5 rounded bg-[#FFBF3F] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#111111]">
                    {combo.highlightLabel}
                  </span>
                </div>

                <div className="flex flex-col justify-between p-6 sm:col-span-7">
                  <div>
                    <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[#F5F5F5]">
                      {combo.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#BDBDBD]">{combo.subtitle}</p>

                    <ul className="mt-4 space-y-1.5 text-xs text-[#D4D4D4]">
                      {combo.itemsIncluded.map((line, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#FFBF3F]" aria-hidden="true" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-white/10 pt-4">
                    <div>
                      {combo.originalPrice > combo.promoPrice && (
                        <div className="flex items-center gap-2 text-xs">
                          <span className="tabular-nums text-[#8E8E8E] line-through">
                            De {formatBRL(combo.originalPrice)}
                          </span>
                          <span className="tabular-nums font-bold text-[#FFBF3F]">
                            Economize {formatBRL(savings)}
                          </span>
                        </div>
                      )}
                      <p className="tabular-nums font-display text-3xl font-extrabold text-[#FFBF3F]">
                        {formatBRL(combo.promoPrice)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOrderCombo(combo)}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#E6392F] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#CC2D24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBF3F] cursor-pointer"
                    >
                      <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>PEDIR COMBO</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
