import { Flame } from 'lucide-react';
import { CRAVING_IMAGE_URL } from '../data/defaultStore';

interface CravingSectionProps {
  onOrderNow: () => void;
}

export function CravingSection({ onOrderNow }: CravingSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#141414]">
      <div className="mx-auto grid max-w-7xl items-stretch lg:grid-cols-12">
        <div className="relative min-h-[280px] sm:min-h-[380px] lg:col-span-7 lg:min-h-[460px]">
          <img
            src={CRAVING_IMAGE_URL}
            alt="Hambúrguer artesanal cortado ao meio mostrando carne suculenta e queijo derretido"
            referrerPolicy="no-referrer"
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent lg:bg-gradient-to-l lg:from-[#141414] lg:via-[#141414]/25 lg:to-transparent"
          />
        </div>

        <div className="flex flex-col justify-center px-4 py-12 sm:px-6 lg:col-span-5 lg:py-20 lg:pl-8 lg:pr-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FFBF3F]">
            Sabor que marca
          </p>
          <h2 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.98] tracking-tight text-[#F5F5F5] sm:text-5xl [text-wrap:balance]">
            BATEU A FOME? A GENTE RESOLVE.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#CCCCCC]">
            Carne suculenta, queijo derretendo, ingredientes selecionados e aquele sabor que faz você querer repetir. Na DR-BURGUERS, cada mordida tem personalidade.
          </p>
          <div className="mt-8">
            <button
              type="button"
              onClick={onOrderNow}
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-[#E6392F] px-6 py-3 text-sm font-bold uppercase tracking-wider text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#CC2D24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBF3F] cursor-pointer"
            >
              <Flame className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>ESCOLHER MEU BURGER</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
