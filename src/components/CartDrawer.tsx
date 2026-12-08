import { Check, Copy, ExternalLink, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { CartItem, FulfillmentType, PaymentMethod, StoreInfo } from '../types';
import { buildWhatsappOrderMessage, buildWhatsappUrl, formatBRL } from '../utils/format';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  store: StoreInfo;
  onClose: () => void;
  onUpdateQty: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  store,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [fulfillment, setFulfillment] = useState<FulfillmentType>('delivery');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [reference, setReference] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Pix');
  const [changeFor, setChangeFor] = useState('');
  const [submittedOrder, setSubmittedOrder] = useState<{
    orderCode: string;
    message: string;
    whatsappUrl: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => {
    const extrasSum = item.selectedExtras.reduce((eSum, ex) => eSum + ex.price, 0);
    return sum + (item.unitPrice + extrasSum) * item.quantity;
  }, 0);

  const isFreeDelivery =
    fulfillment === 'pickup' || subtotal >= store.freeDeliveryThreshold;
  const deliveryFee = fulfillment === 'delivery' && !isFreeDelivery ? store.deliveryFee : 0;
  const total = subtotal + deliveryFee;

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    const orderCode = String(Math.floor(1000 + Math.random() * 9000));
    const message = buildWhatsappOrderMessage({
      orderCode,
      customerName,
      customerPhone,
      fulfillment,
      streetAddress,
      neighborhood,
      reference,
      paymentMethod,
      changeFor,
      items,
      subtotal,
      deliveryFee,
      total,
      store,
    });
    const whatsappUrl = buildWhatsappUrl(store.whatsappNumber, message);
    setSubmittedOrder({ orderCode, message, whatsappUrl });
  };

  const handleCopyMessage = async () => {
    if (!submittedOrder) return;
    try {
      await navigator.clipboard.writeText(submittedOrder.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleStartNewOrder = () => {
    setSubmittedOrder(null);
    onClearCart();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Seu Pedido na DR-BURGUERS"
    >
      <div className="flex h-full w-full max-w-lg flex-col border-l border-white/15 bg-[#141414]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#FFBF3F]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-extrabold uppercase text-[#F5F5F5]">
              {submittedOrder ? `Pedido #${submittedOrder.orderCode}` : 'Seu Pedido'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar carrinho"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-[#D4D4D4] hover:border-white/25 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        {submittedOrder ? (
          <div className="flex flex-1 flex-col justify-between overflow-y-auto p-6">
            <div>
              <div className="rounded-xl border border-[#FFBF3F]/40 bg-[#1A1A1A] p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#FFBF3F]">
                  Resumo Pronto para Envio
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#D4D4D4]">
                  Clique no botão abaixo para abrir o WhatsApp da {store.brandName} com todos os itens e valores já preenchidos.
                </p>
              </div>

              <pre className="mt-5 max-h-72 overflow-y-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-[#111111] p-4 font-sans text-xs leading-relaxed text-[#E5E5E5]">
                {submittedOrder.message}
              </pre>
            </div>

            <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
              <a
                href={submittedOrder.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#E6392F] px-5 py-3 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#CC2D24]"
              >
                <span>ENVIAR NO WHATSAPP AGORA</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#1A1A1A] px-3 py-2 text-xs font-semibold text-[#F5F5F5] hover:border-[#FFBF3F] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#FFBF3F]" />
                      <span>Copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copiar Resumo</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleStartNewOrder}
                  className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-white/15 bg-[#1A1A1A] px-3 py-2 text-xs font-semibold text-[#B8B8B8] hover:text-white cursor-pointer"
                >
                  Limpar e Voltar
                </button>
              </div>
            </div>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
            <ShoppingBag className="h-12 w-12 text-[#4A4A4A]" aria-hidden="true" />
            <p className="mt-4 font-display text-2xl font-bold uppercase text-[#F5F5F5]">
              Seu carrinho está vazio
            </p>
            <p className="mt-2 max-w-xs text-sm text-[#A3A3A3]">
              Escolha seus hambúrgueres ou combos no cardápio e finalize o pedido em poucos cliques.
            </p>
            <a
              href="#cardapio"
              onClick={onClose}
              className="mt-6 inline-flex min-h-[44px] items-center rounded-lg bg-[#E6392F] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#CC2D24]"
            >
              Ver Cardápio
            </a>
          </div>
        ) : (
          <form onSubmit={handleCheckoutSubmit} className="flex flex-1 flex-col overflow-hidden">
            <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">
              {/* Items List */}
              <div className="space-y-3">
                {items.map((item) => {
                  const extrasSum = item.selectedExtras.reduce((s, e) => s + e.price, 0);
                  const lineTotal = (item.unitPrice + extrasSum) * item.quantity;

                  return (
                    <div
                      key={item.cartItemId}
                      className="rounded-xl border border-white/10 bg-[#1A1A1A] p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-semibold text-sm text-[#F5F5F5]">{item.name}</h3>
                          {item.selectedExtras.length > 0 && (
                            <p className="mt-1 text-xs text-[#FFBF3F]">
                              + {item.selectedExtras.map((e) => e.name).join(', ')}
                            </p>
                          )}
                          {item.removedIngredients.length > 0 && (
                            <p className="mt-0.5 text-xs text-[#A3A3A3]">
                              Sem: {item.removedIngredients.join(', ')}
                            </p>
                          )}
                          {item.notes && (
                            <p className="mt-0.5 text-xs italic text-[#9E9E9E]">
                              Obs.: {item.notes}
                            </p>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.cartItemId)}
                          aria-label={`Remover ${item.name}`}
                          className="p-1.5 text-[#888888] hover:text-[#E6392F] cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
                        <div className="flex items-center rounded-md border border-white/15 bg-[#121212]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.cartItemId, -1)}
                            aria-label="Diminuir quantidade"
                            className="flex h-8 w-8 items-center justify-center text-[#D4D4D4] hover:text-white cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="tabular-nums w-7 text-center text-xs font-bold text-[#F5F5F5]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.cartItemId, 1)}
                            aria-label="Aumentar quantidade"
                            className="flex h-8 w-8 items-center justify-center text-[#D4D4D4] hover:text-white cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <span className="tabular-nums text-sm font-bold text-[#FFBF3F]">
                          {formatBRL(lineTotal)}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Delivery vs Pickup */}
              <div className="border-t border-white/10 pt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#A3A3A3]">
                  Como deseja receber?
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-2 rounded-lg border border-white/10 bg-[#1A1A1A] p-1">
                  <button
                    type="button"
                    onClick={() => setFulfillment('delivery')}
                    className={`min-h-[40px] rounded-md text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      fulfillment === 'delivery'
                        ? 'bg-[#FFBF3F] text-[#111111]'
                        : 'text-[#BDBDBD] hover:text-white'
                    }`}
                  >
                    Entrega (Delivery)
                  </button>
                  <button
                    type="button"
                    onClick={() => setFulfillment('pickup')}
                    className={`min-h-[40px] rounded-md text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      fulfillment === 'pickup'
                        ? 'bg-[#FFBF3F] text-[#111111]'
                        : 'text-[#BDBDBD] hover:text-white'
                    }`}
                  >
                    Retirar no Local
                  </button>
                </div>

                {fulfillment === 'delivery' && subtotal < store.freeDeliveryThreshold && (
                  <p className="mt-2 text-xs text-[#B3B3B3] tabular-nums">
                    Falta {formatBRL(store.freeDeliveryThreshold - subtotal)} para entrega grátis.
                  </p>
                )}
              </div>

              {/* Customer & Address Form */}
              <div className="space-y-3 border-t border-white/10 pt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#A3A3A3]">
                  Seus Dados
                </p>

                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Seu nome *"
                    aria-label="Seu nome"
                    className="h-11 rounded-lg border border-white/15 bg-[#1A1A1A] px-3.5 text-sm text-[#F5F5F5] placeholder-[#787878] focus:border-[#FFBF3F] focus:outline-none"
                  />
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="Seu WhatsApp"
                    aria-label="Seu WhatsApp"
                    className="h-11 rounded-lg border border-white/15 bg-[#1A1A1A] px-3.5 text-sm text-[#F5F5F5] placeholder-[#787878] focus:border-[#FFBF3F] focus:outline-none"
                  />
                </div>

                {fulfillment === 'delivery' && (
                  <div className="space-y-3">
                    <input
                      type="text"
                      required
                      value={streetAddress}
                      onChange={(e) => setStreetAddress(e.target.value)}
                      placeholder="Rua e número *"
                      aria-label="Rua e número"
                      className="h-11 w-full rounded-lg border border-white/15 bg-[#1A1A1A] px-3.5 text-sm text-[#F5F5F5] placeholder-[#787878] focus:border-[#FFBF3F] focus:outline-none"
                    />
                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        required
                        value={neighborhood}
                        onChange={(e) => setNeighborhood(e.target.value)}
                        placeholder="Bairro *"
                        aria-label="Bairro"
                        className="h-11 rounded-lg border border-white/15 bg-[#1A1A1A] px-3.5 text-sm text-[#F5F5F5] placeholder-[#787878] focus:border-[#FFBF3F] focus:outline-none"
                      />
                      <input
                        type="text"
                        value={reference}
                        onChange={(e) => setReference(e.target.value)}
                        placeholder="Complemento / Ref."
                        aria-label="Complemento ou referência"
                        className="h-11 rounded-lg border border-white/15 bg-[#1A1A1A] px-3.5 text-sm text-[#F5F5F5] placeholder-[#787878] focus:border-[#FFBF3F] focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#A3A3A3]">
                    Forma de Pagamento
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {(['Pix', 'Cartão na Entrega', 'Dinheiro'] as PaymentMethod[]).map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        className={`min-h-[40px] rounded-lg border px-2 text-xs font-semibold transition-colors cursor-pointer ${
                          paymentMethod === method
                            ? 'border-[#FFBF3F] bg-[#FFBF3F]/15 text-[#FFBF3F]'
                            : 'border-white/15 bg-[#1A1A1A] text-[#CCCCCC] hover:border-white/30'
                        }`}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                  {paymentMethod === 'Dinheiro' && (
                    <input
                      type="text"
                      value={changeFor}
                      onChange={(e) => setChangeFor(e.target.value)}
                      placeholder="Precisa de troco para quanto? (ex.: R$ 100)"
                      className="mt-2.5 h-10 w-full rounded-lg border border-white/15 bg-[#1A1A1A] px-3.5 text-xs text-[#F5F5F5] placeholder-[#787878] focus:border-[#FFBF3F] focus:outline-none"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Footer Totals & Submit */}
            <div className="border-t border-white/10 bg-[#111111] px-6 py-4">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-[#B3B3B3]">
                  <span>Subtotal</span>
                  <span className="tabular-nums">{formatBRL(subtotal)}</span>
                </div>
                {fulfillment === 'delivery' && (
                  <div className="flex justify-between text-[#B3B3B3]">
                    <span>Taxa de entrega</span>
                    <span className="tabular-nums">
                      {deliveryFee === 0 ? 'Grátis' : formatBRL(deliveryFee)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between border-t border-white/10 pt-2 text-base font-bold text-[#F5F5F5]">
                  <span>Total</span>
                  <span className="tabular-nums text-lg text-[#FFBF3F]">{formatBRL(total)}</span>
                </div>
              </div>

              <button
                type="submit"
                className="mt-4 flex min-h-[48px] w-full items-center justify-center rounded-lg bg-[#E6392F] px-5 py-3 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#CC2D24] cursor-pointer"
              >
                FINALIZAR PELO WHATSAPP
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
