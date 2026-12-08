import { Menu, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import { formatBRL } from '../utils/format';

interface HeaderProps {
  brandName: string;
  cartCount: number;
  cartSubtotal: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: '#favoritos', label: 'Favoritos' },
  { href: '#cardapio', label: 'Cardápio' },
  { href: '#combos', label: 'Combos' },
  { href: '#avaliacoes', label: 'Avaliações' },
  { href: '#localizacao', label: 'Onde Estamos' },
];

export function Header({
  brandName,
  cartCount,
  cartSubtotal,
  onOpenCart,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#111111]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#topo"
          className="font-display text-2xl font-extrabold tracking-wider text-[#F5F5F5] whitespace-nowrap shrink-0 transition-colors hover:text-[#FFBF3F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFBF3F]"
        >
          {brandName}
        </a>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#D4D4D4]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#F5F5F5] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#FFBF3F] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFBF3F]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex min-h-[42px] items-center gap-2.5 rounded-lg bg-[#E6392F] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#CC2D24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBF3F] cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{cartCount > 0 ? 'Ver Pedido' : 'Fazer Pedido'}</span>
            {cartCount > 0 && (
              <span className="tabular-nums rounded bg-black/25 px-1.5 py-0.5 text-xs font-bold text-[#FFBF3F]">
                {cartCount} · {formatBRL(cartSubtotal)}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 text-[#F5F5F5] md:hidden hover:bg-white/5 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Menu mobile"
          className="border-t border-white/10 bg-[#151515] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-[#E5E5E5] hover:bg-white/5 hover:text-[#FFBF3F]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
