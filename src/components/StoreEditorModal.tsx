import { Plus, RotateCcw, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import { CATEGORY_LABELS, CATEGORY_ORDER, COMBO_IMAGE_URL } from '../data/defaultStore';
import { ComboOffer, FeaturedBadge, MenuCategory, MenuItem, StoreConfig } from '../types';

interface StoreEditorModalProps {
  isOpen: boolean;
  config: StoreConfig;
  onClose: () => void;
  onSave: (nextConfig: StoreConfig) => void;
  onResetDefault: () => void;
}

type EditorTab = 'store' | 'menu' | 'combos' | 'reviews';

const VISUAL_MAP: Record<MenuCategory, MenuItem['visualType']> = {
  tradicionais: 'classic',
  especiais: 'special',
  premium: 'premium',
  pasteis: 'pastel',
  acompanhamentos: 'fries',
  bebidas: 'drink',
  sobremesas: 'dessert',
};

const PHOTO_MAP: Partial<Record<MenuCategory, string>> = {
  tradicionais: '/src/assets/images/burger_classic_1796690669961.jpg',
  especiais: '/src/assets/images/burger_special_1796690669385.jpg',
  premium: '/src/assets/images/burger_premium_1796690671451.jpg',
};

export function StoreEditorModal({
  isOpen,
  config,
  onClose,
  onSave,
  onResetDefault,
}: StoreEditorModalProps) {
  const [tab, setTab] = useState<EditorTab>('menu');
  const [draft, setDraft] = useState<StoreConfig>(config);

  if (!isOpen) return null;

  const handleAddMenuItem = () => {
    const newItem: MenuItem = {
      id: `item-${Date.now()}`,
      name: 'Novo Produto DR-BURGUERS',
      category: 'tradicionais',
      description: 'Descreva os sabores e o diferencial deste item.',
      ingredients: ['Pão brioche', 'Blend bovino', 'Queijo'],
      price: 34.9,
      imageUrl: PHOTO_MAP.tradicionais,
      visualType: 'classic',
      isTemplate: false,
    };
    setDraft((prev) => ({
      ...prev,
      menuItems: [newItem, ...prev.menuItems],
    }));
  };

  const handleUpdateMenuItem = (id: string, patch: Partial<MenuItem>) => {
    setDraft((prev) => ({
      ...prev,
      menuItems: prev.menuItems.map((item) => {
        if (item.id !== id) return item;
        const updated = { ...item, ...patch, isTemplate: false };
        if (patch.category) {
          updated.visualType = VISUAL_MAP[patch.category];
          updated.imageUrl = PHOTO_MAP[patch.category];
        }
        return updated;
      }),
    }));
  };

  const handleDeleteMenuItem = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      menuItems: prev.menuItems.filter((item) => item.id !== id),
    }));
  };

  const handleAddCombo = () => {
    const newCombo: ComboOffer = {
      id: `combo-${Date.now()}`,
      name: 'Novo Combo DR-BURGUERS',
      subtitle: 'Hambúrguer + Acompanhamento + Bebida',
      itemsIncluded: ['1x Hambúrguer', '1x Batata Frita', '1x Refrigerante'],
      originalPrice: 58.0,
      promoPrice: 46.9,
      imageUrl: COMBO_IMAGE_URL,
      highlightLabel: 'OFERTA DO DIA',
    };
    setDraft((prev) => ({
      ...prev,
      combos: [newCombo, ...prev.combos],
    }));
  };

  const handleSaveAndClose = () => {
    onSave(draft);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Editor do Cardápio e Loja DR-BURGUERS"
    >
      <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#151515]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div>
            <h2 className="font-display text-2xl font-extrabold uppercase text-[#F5F5F5]">
              Editor da Loja e Cardápio
            </h2>
            <p className="text-xs text-[#A3A3A3]">
              Personalize produtos, preços reais, combos, WhatsApp e endereço da DR-BURGUERS.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar editor"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-[#D4D4D4] hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto border-b border-white/10 bg-[#111111] px-6 py-3">
          {(
            [
              ['menu', `Cardápio (${draft.menuItems.length})`],
              ['combos', `Combos (${draft.combos.length})`],
              ['store', 'Dados da Loja & Mapa'],
              ['reviews', `Avaliações (${draft.reviews.length})`],
            ] as [EditorTab, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap shrink-0 cursor-pointer ${
                tab === key
                  ? 'bg-[#FFBF3F] text-[#111111]'
                  : 'border border-white/10 bg-[#1A1A1A] text-[#CCCCCC] hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {tab === 'menu' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-[#B3B3B3]">
                  Edite ou adicione hambúrgueres, acompanhamentos, bebidas e sobremesas.
                </p>
                <button
                  type="button"
                  onClick={handleAddMenuItem}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#E6392F] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#CC2D24] cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  <span>Novo Produto</span>
                </button>
              </div>

              {draft.menuItems.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-white/10 bg-[#1A1A1A] p-4 space-y-3"
                >
                  <div className="grid gap-3 sm:grid-cols-12">
                    <div className="sm:col-span-5">
                      <label className="block text-[11px] font-semibold uppercase text-[#A3A3A3]">
                        Nome do Produto
                      </label>
                      <input
                        type="text"
                        value={item.name}
                        onChange={(e) => handleUpdateMenuItem(item.id, { name: e.target.value })}
                        className="mt-1 h-10 w-full rounded-lg border border-white/15 bg-[#111111] px-3 text-sm text-[#F5F5F5]"
                      />
                    </div>

                    <div className="sm:col-span-3">
                      <label className="block text-[11px] font-semibold uppercase text-[#A3A3A3]">
                        Categoria
                      </label>
                      <select
                        value={item.category}
                        onChange={(e) =>
                          handleUpdateMenuItem(item.id, {
                            category: e.target.value as MenuCategory,
                          })
                        }
                        className="mt-1 h-10 w-full rounded-lg border border-white/15 bg-[#111111] px-2.5 text-sm text-[#F5F5F5]"
                      >
                        {CATEGORY_ORDER.map((cat) => (
                          <option key={cat} value={cat}>
                            {CATEGORY_LABELS[cat]}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-semibold uppercase text-[#A3A3A3]">
                        Preço (R$)
                      </label>
                      <input
                        type="number"
                        step="0.1"
                        min="0"
                        value={item.price}
                        onChange={(e) =>
                          handleUpdateMenuItem(item.id, {
                            price: Number(e.target.value) || 0,
                          })
                        }
                        className="mt-1 h-10 w-full rounded-lg border border-white/15 bg-[#111111] px-3 text-sm text-[#FFBF3F] tabular-nums"
                      />
                    </div>

                    <div className="sm:col-span-2 flex items-end justify-end gap-2">
                      <select
                        aria-label="Selo de destaque"
                        value={item.featuredBadge ?? ''}
                        onChange={(e) =>
                          handleUpdateMenuItem(item.id, {
                            featuredBadge: (e.target.value || undefined) as
                              | FeaturedBadge
                              | undefined,
                          })
                        }
                        className="h-10 w-full rounded-lg border border-white/15 bg-[#111111] px-2 text-xs text-[#D4D4D4]"
                      >
                        <option value="">Sem selo</option>
                        <option value="MAIS VENDIDO">MAIS VENDIDO</option>
                        <option value="FAVORITO DOS CLIENTES">FAVORITO DOS CLIENTES</option>
                        <option value="EXPERIÊNCIA PREMIUM">EXPERIÊNCIA PREMIUM</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => handleDeleteMenuItem(item.id)}
                        aria-label={`Excluir ${item.name}`}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 text-[#A3A3A3] hover:border-[#E6392F] hover:text-[#E6392F] cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-[11px] font-semibold uppercase text-[#A3A3A3]">
                        Descrição curta
                      </label>
                      <input
                        type="text"
                        value={item.description}
                        onChange={(e) =>
                          handleUpdateMenuItem(item.id, { description: e.target.value })
                        }
                        className="mt-1 h-10 w-full rounded-lg border border-white/15 bg-[#111111] px-3 text-xs text-[#D4D4D4]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold uppercase text-[#A3A3A3]">
                        Ingredientes (separados por vírgula)
                      </label>
                      <input
                        type="text"
                        value={item.ingredients.join(', ')}
                        onChange={(e) =>
                          handleUpdateMenuItem(item.id, {
                            ingredients: e.target.value
                              .split(',')
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                        className="mt-1 h-10 w-full rounded-lg border border-white/15 bg-[#111111] px-3 text-xs text-[#D4D4D4]"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'combos' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-[#B3B3B3]">
                  Configure combos promocionais e a economia real exibida ao cliente.
                </p>
                <button
                  type="button"
                  onClick={handleAddCombo}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#E6392F] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#CC2D24] cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  <span>Novo Combo</span>
                </button>
              </div>

              {draft.combos.map((combo) => (
                <div
                  key={combo.id}
                  className="rounded-xl border border-white/10 bg-[#1A1A1A] p-4 space-y-3"
                >
                  <div className="grid gap-3 sm:grid-cols-12">
                    <div className="sm:col-span-5">
                      <label className="block text-[11px] font-semibold uppercase text-[#A3A3A3]">
                        Nome do Combo
                      </label>
                      <input
                        type="text"
                        value={combo.name}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            combos: prev.combos.map((c) =>
                              c.id === combo.id ? { ...c, name: e.target.value } : c
                            ),
                          }))
                        }
                        className="mt-1 h-10 w-full rounded-lg border border-white/15 bg-[#111111] px-3 text-sm text-[#F5F5F5]"
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <label className="block text-[11px] font-semibold uppercase text-[#A3A3A3]">
                        Preço Original (R$)
                      </label>
                      <input
                        type="number"
                        step="0.1"
                        value={combo.originalPrice}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            combos: prev.combos.map((c) =>
                              c.id === combo.id
                                ? { ...c, originalPrice: Number(e.target.value) || 0 }
                                : c
                            ),
                          }))
                        }
                        className="mt-1 h-10 w-full rounded-lg border border-white/15 bg-[#111111] px-3 text-sm text-[#D4D4D4] tabular-nums"
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <label className="block text-[11px] font-semibold uppercase text-[#A3A3A3]">
                        Preço Promo (R$)
                      </label>
                      <input
                        type="number"
                        step="0.1"
                        value={combo.promoPrice}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            combos: prev.combos.map((c) =>
                              c.id === combo.id
                                ? { ...c, promoPrice: Number(e.target.value) || 0 }
                                : c
                            ),
                          }))
                        }
                        className="mt-1 h-10 w-full rounded-lg border border-white/15 bg-[#111111] px-3 text-sm text-[#FFBF3F] tabular-nums"
                      />
                    </div>
                    <div className="sm:col-span-1 flex items-end justify-end">
                      <button
                        type="button"
                        onClick={() =>
                          setDraft((prev) => ({
                            ...prev,
                            combos: prev.combos.filter((c) => c.id !== combo.id),
                          }))
                        }
                        aria-label={`Excluir ${combo.name}`}
                        className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-[#A3A3A3] hover:border-[#E6392F] hover:text-[#E6392F] cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <input
                    type="text"
                    value={combo.subtitle}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        combos: prev.combos.map((c) =>
                          c.id === combo.id ? { ...c, subtitle: e.target.value } : c
                        ),
                      }))
                    }
                    placeholder="Subtítulo do combo"
                    className="h-10 w-full rounded-lg border border-white/15 bg-[#111111] px-3 text-xs text-[#D4D4D4]"
                  />
                </div>
              ))}
            </div>
          )}

          {tab === 'store' && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold uppercase text-[#A3A3A3]">
                  WhatsApp da Hamburgueria (DDI + DDD + Número)
                </label>
                <input
                  type="text"
                  value={draft.store.whatsappNumber}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      store: { ...prev.store, whatsappNumber: e.target.value },
                    }))
                  }
                  placeholder="5511999999999"
                  className="mt-1.5 h-11 w-full rounded-lg border border-white/15 bg-[#111111] px-3.5 text-sm text-[#F5F5F5]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-[#A3A3A3]">
                  Instagram
                </label>
                <input
                  type="text"
                  value={draft.store.instagramHandle}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      store: { ...prev.store, instagramHandle: e.target.value },
                    }))
                  }
                  className="mt-1.5 h-11 w-full rounded-lg border border-white/15 bg-[#111111] px-3.5 text-sm text-[#F5F5F5]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase text-[#A3A3A3]">
                  Endereço Completo
                </label>
                <input
                  type="text"
                  value={draft.store.address}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      store: { ...prev.store, address: e.target.value },
                    }))
                  }
                  className="mt-1.5 h-11 w-full rounded-lg border border-white/15 bg-[#111111] px-3.5 text-sm text-[#F5F5F5]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-[#A3A3A3]">
                  Bairro
                </label>
                <input
                  type="text"
                  value={draft.store.neighborhood}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      store: { ...prev.store, neighborhood: e.target.value },
                    }))
                  }
                  className="mt-1.5 h-11 w-full rounded-lg border border-white/15 bg-[#111111] px-3.5 text-sm text-[#F5F5F5]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-[#A3A3A3]">
                  Cidade / Estado
                </label>
                <input
                  type="text"
                  value={draft.store.cityState}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      store: { ...prev.store, cityState: e.target.value },
                    }))
                  }
                  className="mt-1.5 h-11 w-full rounded-lg border border-white/15 bg-[#111111] px-3.5 text-sm text-[#F5F5F5]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-[#A3A3A3]">
                  Latitude (Pino no Mapa)
                </label>
                <input
                  type="number"
                  step="0.00001"
                  value={draft.store.coordinates.lat}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      store: {
                        ...prev.store,
                        coordinates: {
                          ...prev.store.coordinates,
                          lat: Number(e.target.value) || 0,
                        },
                      },
                    }))
                  }
                  className="mt-1.5 h-11 w-full rounded-lg border border-white/15 bg-[#111111] px-3.5 text-sm text-[#F5F5F5] tabular-nums"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-[#A3A3A3]">
                  Longitude (Pino no Mapa)
                </label>
                <input
                  type="number"
                  step="0.00001"
                  value={draft.store.coordinates.lng}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      store: {
                        ...prev.store,
                        coordinates: {
                          ...prev.store.coordinates,
                          lng: Number(e.target.value) || 0,
                        },
                      },
                    }))
                  }
                  className="mt-1.5 h-11 w-full rounded-lg border border-white/15 bg-[#111111] px-3.5 text-sm text-[#F5F5F5] tabular-nums"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-[#A3A3A3]">
                  Horários de Funcionamento
                </label>
                <input
                  type="text"
                  value={draft.store.openingHours}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      store: { ...prev.store, openingHours: e.target.value },
                    }))
                  }
                  className="mt-1.5 h-11 w-full rounded-lg border border-white/15 bg-[#111111] px-3.5 text-sm text-[#F5F5F5]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-[#A3A3A3]">
                  Área de Entrega
                </label>
                <input
                  type="text"
                  value={draft.store.deliveryArea}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      store: { ...prev.store, deliveryArea: e.target.value },
                    }))
                  }
                  className="mt-1.5 h-11 w-full rounded-lg border border-white/15 bg-[#111111] px-3.5 text-sm text-[#F5F5F5]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-[#A3A3A3]">
                  Taxa de Entrega (R$)
                </label>
                <input
                  type="number"
                  step="0.5"
                  value={draft.store.deliveryFee}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      store: { ...prev.store, deliveryFee: Number(e.target.value) || 0 },
                    }))
                  }
                  className="mt-1.5 h-11 w-full rounded-lg border border-white/15 bg-[#111111] px-3.5 text-sm text-[#FFBF3F] tabular-nums"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-[#A3A3A3]">
                  Entrega Grátis a Partir de (R$)
                </label>
                <input
                  type="number"
                  step="1"
                  value={draft.store.freeDeliveryThreshold}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      store: {
                        ...prev.store,
                        freeDeliveryThreshold: Number(e.target.value) || 0,
                      },
                    }))
                  }
                  className="mt-1.5 h-11 w-full rounded-lg border border-white/15 bg-[#111111] px-3.5 text-sm text-[#FFBF3F] tabular-nums"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase text-[#A3A3A3]">
                  Link Oficial de Avaliações do Google (Perfil da Empresa)
                </label>
                <input
                  type="url"
                  value={draft.store.googleReviewsUrl}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      store: { ...prev.store, googleReviewsUrl: e.target.value },
                    }))
                  }
                  placeholder="https://g.page/r/..."
                  className="mt-1.5 h-11 w-full rounded-lg border border-white/15 bg-[#111111] px-3.5 text-sm text-[#F5F5F5]"
                />
              </div>
            </div>
          )}

          {tab === 'reviews' && (
            <div className="space-y-4">
              <p className="text-sm text-[#B3B3B3]">
                Gerencie avaliações reais e autorizadas exibidas na página inicial.
              </p>
              {draft.reviews.length === 0 ? (
                <p className="rounded-xl border border-white/10 bg-[#1A1A1A] p-6 text-sm text-[#A3A3A3]">
                  Nenhuma avaliação cadastrada ainda. Use o botão &ldquo;Deixar Avaliação Real&rdquo; na seção de avaliações ou conecte o link do Perfil do Google em Dados da Loja.
                </p>
              ) : (
                draft.reviews.map((r) => (
                  <div
                    key={r.id}
                    className="flex items-start justify-between gap-4 rounded-xl border border-white/10 bg-[#1A1A1A] p-4"
                  >
                    <div>
                      <p className="font-semibold text-sm text-[#F5F5F5]">
                        {r.author} · {r.rating} estrelas
                      </p>
                      <p className="mt-1 text-xs text-[#B8B8B8]">{r.comment}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setDraft((prev) => ({
                          ...prev,
                          reviews: prev.reviews.filter((x) => x.id !== r.id),
                        }))
                      }
                      aria-label={`Remover avaliação de ${r.author}`}
                      className="p-2 text-[#A3A3A3] hover:text-[#E6392F] cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#111111] px-6 py-4">
          <button
            type="button"
            onClick={() => {
              onResetDefault();
              onClose();
            }}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-semibold text-[#B3B3B3] hover:text-white cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Restaurar Modelo</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] rounded-lg border border-white/15 px-4 py-2 text-xs font-semibold text-[#D4D4D4] hover:text-white cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={handleSaveAndClose}
              className="min-h-[42px] rounded-lg bg-[#E6392F] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#CC2D24] cursor-pointer"
            >
              Salvar Alterações
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
