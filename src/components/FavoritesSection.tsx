import { motion } from 'motion/react';
import { MenuItem } from '../types';
import { formatBRL } from '../utils/format';
import { ProductVisual } from './ProductVisual';

interface FavoritesSectionProps {
  items: MenuItem[];
  onSelectItem: (item: MenuItem) => void;
}

export function FavoritesSection({ items, onSelectItem }: FavoritesSectionProps) {
  const featuredItems = items.filter((item) => Boolean(item.featuredBadge)).slice(0, 3);

  if (featuredItems.length === 0) {
    return null;
  }

  return (
    <section
      id="favoritos"
      className="border-b border-white/10 bg-[#151515] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FFBF3F]">
              Destaques da Casa
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-[#F5F5F5] sm:text-4xl [text-wrap:balance]">
              OS FAVORITOS DA GALERA!
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#B3B3B3]">
            As combinações mais pedidas na DR-BURGUERS — escolha o seu e personalize os adicionais em segundos.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredItems.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#1A1A1A] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#FFBF3F]/40"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#111111]">
                <ProductVisual
                  imageUrl={item.imageUrl}
                  visualType={item.visualType}
                  alt={item.name}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25"
                />
                {item.featuredBadge && (
                  <span className="absolute left-4 top-4 rounded bg-[#FFBF3F] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#111111]">
                    {item.featuredBadge}
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[#F5F5F5]">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#B8B8B8]">
                    {item.description}
                  </p>
                  {item.ingredients.length > 0 && (
                    <p className="mt-3 text-xs leading-relaxed text-[#8E8E8E]">
                      {item.ingredients.join(' · ')}
                    </p>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-4">
                  <span className="tabular-nums font-display text-2xl font-bold text-[#FFBF3F]">
                    {formatBRL(item.price)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectItem(item)}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#E6392F] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#CC2D24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBF3F] cursor-pointer"
                  >
                    QUERO ESSE!
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
