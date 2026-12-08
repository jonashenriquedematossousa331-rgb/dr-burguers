import {
  AdvancedMarker,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { Clock, ExternalLink, Instagram, MapPin, MessageCircle, Truck } from 'lucide-react';
import { useState } from 'react';
import { StoreInfo } from '../types';
import { buildWhatsappUrl, formatBRL } from '../utils/format';

interface LocationSectionProps {
  store: StoreInfo;
  onOpenStoreEditor: () => void;
}

function StoreMarker({ store }: { store: StoreInfo }) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={store.coordinates}
        title={store.brandName}
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin background="#E6392F" borderColor="#111111" glyphColor="#FFBF3F" scale={1.15} />
      </AdvancedMarker>
      {infoOpen && marker && (
        <InfoWindow anchor={marker} onCloseClick={() => setInfoOpen(false)}>
          <div className="p-1 text-[#111111]">
            <p className="font-bold text-sm">{store.brandName}</p>
            <p className="text-xs text-neutral-700 mt-0.5">{store.address}</p>
            <p className="text-[11px] text-neutral-600 mt-1">{store.openingHours}</p>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function LocationSection({ store, onOpenStoreEditor }: LocationSectionProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const whatsappChatUrl = buildWhatsappUrl(
    store.whatsappNumber,
    `Olá ${store.brandName}! Gostaria de tirar uma dúvida sobre o cardápio / delivery.`
  );
  const instagramClean = store.instagramHandle.replace(/^@/, '');
  const instagramUrl = `https://instagram.com/${instagramClean}`;
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${store.coordinates.lat},${store.coordinates.lng}`;

  return (
    <section
      id="localizacao"
      className="border-b border-white/10 bg-[#111111] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FFBF3F]">
              Localização &amp; Contato
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-[#F5F5F5] sm:text-4xl [text-wrap:balance]">
              VENHA VISITAR OU PEÇA NO DELIVERY
            </h2>
          </div>

          <a
            href={whatsappChatUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-lg bg-[#E6392F] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#CC2D24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBF3F]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>FALE COM A DR-BURGUERS</span>
          </a>
        </div>

        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Store Info Column */}
          <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#1A1A1A] p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-6">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#FFBF3F]" aria-hidden="true" />
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#A3A3A3]">
                    Endereço
                  </h3>
                  <p className="mt-1 text-base font-medium text-[#F5F5F5]">{store.address}</p>
                  <p className="text-sm text-[#B3B3B3]">
                    {store.neighborhood} · {store.cityState}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#FFBF3F]" aria-hidden="true" />
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#A3A3A3]">
                    Horários de Funcionamento
                  </h3>
                  <p className="mt-1 text-base font-medium text-[#F5F5F5]">
                    {store.openingHours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Truck className="mt-0.5 h-5 w-5 shrink-0 text-[#FFBF3F]" aria-hidden="true" />
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#A3A3A3]">
                    Área de Entrega
                  </h3>
                  <p className="mt-1 text-base font-medium text-[#F5F5F5]">{store.deliveryArea}</p>
                  <p className="mt-1 text-xs text-[#B3B3B3] tabular-nums">
                    Taxa base: {formatBRL(store.deliveryFee)} · Entrega grátis acima de{' '}
                    {formatBRL(store.freeDeliveryThreshold)}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 border-t border-white/10 pt-5 sm:grid-cols-2">
                <a
                  href={whatsappChatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#141414] px-4 py-2 text-xs font-semibold text-[#F5F5F5] transition-colors hover:border-[#FFBF3F] hover:text-[#FFBF3F]"
                >
                  <MessageCircle className="h-4 w-4 text-[#FFBF3F]" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>

                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#141414] px-4 py-2 text-xs font-semibold text-[#F5F5F5] transition-colors hover:border-[#FFBF3F] hover:text-[#FFBF3F]"
                >
                  <Instagram className="h-4 w-4 text-[#FFBF3F]" aria-hidden="true" />
                  <span>{store.instagramHandle}</span>
                </a>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#FFBF3F] hover:underline"
              >
                <span>Abrir rotas no Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onOpenStoreEditor}
                className="text-[#A3A3A3] underline hover:text-[#F5F5F5] cursor-pointer"
              >
                Atualizar endereço e coordenadas
              </button>
            </div>
          </div>

          {/* Interactive Google Map Column */}
          <div className="flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#1A1A1A] lg:col-span-7">
            <div className="relative h-[340px] w-full sm:h-[400px] lg:h-full lg:min-h-[400px]">
              {apiKey ? (
                <APIProvider apiKey={apiKey} libraries={['marker']} language="pt-BR" region="BR">
                  <GoogleMap
                    mapId="DEMO_MAP_ID"
                    defaultCenter={store.coordinates}
                    center={store.coordinates}
                    defaultZoom={15}
                    gestureHandling="cooperative"
                    internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                    style={{ width: '100%', height: '100%' }}
                  >
                    <StoreMarker store={store} />
                  </GoogleMap>
                </APIProvider>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[#161616] p-8 text-center">
                  <MapPin className="h-8 w-8 text-[#FFBF3F]" aria-hidden="true" />
                  <p className="mt-3 font-display text-xl font-bold uppercase text-[#F5F5F5]">
                    {store.brandName}
                  </p>
                  <p className="mt-1 text-sm text-[#B3B3B3]">{store.address}</p>
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#E6392F] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white"
                  >
                    <span>Ver no Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
            <p className="border-t border-white/10 bg-[#141414] px-4 py-2 text-[11px] text-[#8A8A8A]">
              Mapa integrado com Google Maps · Sujeito aos Termos de Serviço do Google Maps.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
