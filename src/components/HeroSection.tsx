import { Flame, UtensilsCrossed } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_IMAGE_URL } from '../data/defaultStore';

interface HeroSectionProps {
  onOpenCart: () => void;
}

export function HeroSection({ onOpenCart }: HeroSectionProps) {
  return (
    <section
      id="topo"
      className="relative overflow-hidden bg-[#111111] border-b border-white/10"
    >
      <div className="mx-auto grid max-w-7xl items-stretch lg:grid-cols-12">
        {/* Left Editorial Column */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 flex flex-col justify-center px-4 py-14 sm:px-6 lg:col-span-6 lg:py-24 lg:pl-8 lg:pr-10"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#FFBF3F]">
            DR-BURGUERS · Hamburgueria Artesanal
          </p>

          <h1 className="font-display text-4xl font-extrabold uppercase leading-[0.98] tracking-tight text-[#F5F5F5] sm:text-5xl lg:text-[3.75rem] [text-wrap:balance]">
            NÃO É SÓ HAMBÚRGUER. É UMA EXPERIÊNCIA.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#CFCFCF] sm:text-lg">
            Prepare-se para conhecer o verdadeiro sabor de um hambúrguer feito para marcar seu paladar.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#cardapio"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-[#E6392F] px-6 py-3 text-sm font-bold uppercase tracking-wide text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#CC2D24] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBF3F]"
            >
              <UtensilsCrossed className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>VER NOSSO CARDÁPIO</span>
            </a>

            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg border border-[#FFBF3F]/70 bg-[#FFBF3F]/10 px-6 py-3 text-sm font-bold uppercase tracking-wide text-[#FFBF3F] whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#FFBF3F] hover:text-[#111111] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBF3F] cursor-pointer"
            >
              <Flame className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>FAZER MEU PEDIDO</span>
            </button>
          </div>

          <div className="mt-10 border-t border-white/10 pt-6">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm font-medium text-[#A8A8A8]">
              <span>Ingredientes selecionados</span>
              <span aria-hidden="true" className="text-[#FFBF3F]">·</span>
              <span>Hambúrgueres preparados com qualidade</span>
              <span aria-hidden="true" className="text-[#FFBF3F]">·</span>
              <span>Sabor que surpreende</span>
            </p>
          </div>
        </motion.div>

        {/* Right Hero Photography */}
        <motion.div
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative min-h-[300px] sm:min-h-[420px] lg:col-span-6 lg:min-h-[560px]"
        >
          <img
            src={HERO_IMAGE_URL}
            alt="Hambúrguer artesanal duplo da DR-BURGUERS com queijo cheddar derretendo, pão brioche e carne grelhada"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#111111] lg:via-[#111111]/25 lg:to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
