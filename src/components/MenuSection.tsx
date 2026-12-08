import { Search, SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CATEGORY_LABELS, CATEGORY_ORDER } from '../data/defaultStore';
import { MenuCategory, MenuItem } from '../types';
import { formatBRL } from '../utils/format';
import { ProductVisual } from './ProductVisual';

interface MenuSectionProps {
  items: MenuItem[];
  onSelectItem: (item: MenuItem) => void;
  onOpenStoreEditor: () => void;
}

export function MenuSection({
  items,
  onSelectItem,
  onOpenStoreEditor,
}: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | MenuCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.ingredients.some((ing) => ing.toLowerCase().includes(q))
      );
    });
  }, [items, activeCategory, searchQuery]);

  const hasTemplates = items.some((i) => i.isTemplate);

  return (
    <section
      id="cardapio"
      className="border-b border-white/10 bg-[#111111] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FFBF3F]">
              Cardápio Interativo
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-[#F5F5F5] sm:text-4xl [text-wrap:balance]">
              ESCOLHA SEU PRÓXIMO HAMBÚRGUER
            </h2>
            {hasTemplates && (
              <p className="mt-2 text-xs sm:text-sm text-[#A3A3A3]">
                Os nomes, ingredientes e preços abaixo são um modelo editável — personalize todo o cardápio da DR-BURGUERS a qualquer momento.
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative min-w-[240px] flex-1 sm:flex-initial">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#888888]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar burger ou ingrediente..."
                aria-label="Buscar no cardápio"
                className="h-11 w-full rounded-lg border border-white/15 bg-[#1A1A1A] pl-10 pr-4 text-sm text-[#F5F5F5] placeholder-[#787878] focus:border-[#FFBF3F] focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={onOpenStoreEditor}
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/15 bg-[#1A1A1A] px-4 text-xs font-semibold uppercase tracking-wider text-[#E5E5E5] whitespace-nowrap shrink-0 transition-colors hover:border-[#FFBF3F] hover:text-[#FFBF3F] cursor-pointer"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Editar Cardápio</span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Categorias do cardápio"
          className="mt-8 flex items-center gap-2 overflow-x-auto pb-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => setActiveCategory('all')}
            className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-bold uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-[#FFBF3F] text-[#111111]'
                : 'border border-white/10 bg-[#1A1A1A] text-[#CCCCCC] hover:border-white/25 hover:text-white'
            }`}
          >
            Todos ({items.length})
          </button>

          {CATEGORY_ORDER.map((cat) => {
            const count = items.filter((i) => i.category === cat).length;
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat)}
                className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-bold uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#FFBF3F] text-[#111111]'
                    : 'border border-white/10 bg-[#1A1A1A] text-[#CCCCCC] hover:border-white/25 hover:text-white'
                }`}
              >
                {CATEGORY_LABELS[cat]} ({count})
              </button>
            );
          })}
        </div>

        {/* Menu Grid */}
        {filteredItems.length === 0 ? (
          <div className="mt-10 rounded-xl border border-white/10 bg-[#1A1A1A] p-10 text-center">
            <p className="text-base font-medium text-[#E5E5E5]">
              Nenhum item encontrado com esse filtro.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="mt-4 inline-flex min-h-[40px] items-center rounded-lg border border-[#FFBF3F]/50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#FFBF3F] hover:bg-[#FFBF3F] hover:text-[#111111] cursor-pointer"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#1A1A1A] transition-all duration-150 hover:-translate-y-0.5 hover:border-white/25"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#141414]">
                  <ProductVisual
                    imageUrl={item.imageUrl}
                    visualType={item.visualType}
                    alt={item.name}
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A3A3A3]">
                      {CATEGORY_LABELS[item.category]}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold uppercase tracking-tight text-[#F5F5F5]">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#BDBDBD]">
                      {item.description}
                    </p>
                    {item.ingredients.length > 0 && (
                      <p className="mt-3 text-xs leading-relaxed text-[#8A8A8A]">
                        Ingredientes: {item.ingredients.join(', ')}
                      </p>
                    )}
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-4 border-t border-white/10 pt-4">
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
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
