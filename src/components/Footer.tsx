import { StoreInfo } from '../types';
import { buildWhatsappUrl } from '../utils/format';

interface FooterProps {
  store: StoreInfo;
  onOpenStoreEditor: () => void;
}

export function Footer({ store, onOpenStoreEditor }: FooterProps) {
  const whatsappUrl = buildWhatsappUrl(
    store.whatsappNumber,
    `Olá ${store.brandName}! Gostaria de fazer um pedido.`
  );
  const instagramUrl = `https://instagram.com/${store.instagramHandle.replace(/^@/, '')}`;

  return (
    <footer className="bg-[#0C0C0C] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 border-b border-white/10 pb-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-3xl font-extrabold uppercase tracking-wider text-[#F5F5F5]">
              {store.brandName}
            </p>
            <p className="mt-1.5 text-sm text-[#9E9E9E]">
              {store.address} · {store.openingHours}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[#CCCCCC]">
            <a href="#favoritos" className="hover:text-[#FFBF3F]">
              Favoritos
            </a>
            <a href="#cardapio" className="hover:text-[#FFBF3F]">
              Cardápio
            </a>
            <a href="#combos" className="hover:text-[#FFBF3F]">
              Combos
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FFBF3F]"
            >
              WhatsApp
            </a>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FFBF3F]"
            >
              Instagram
            </a>
            <button
              type="button"
              onClick={onOpenStoreEditor}
              className="text-[#FFBF3F] hover:underline cursor-pointer"
            >
              Editar Cardápio e Loja
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 text-xs text-[#7D7D7D] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {store.brandName}. Todos os direitos reservados.</p>
          <p>
            Mapa integrado com Google Maps ·{' '}
            <a
              href="https://maps.google.com/help/terms_maps/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-[#B3B3B3]"
            >
              Termos do Google Maps
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
