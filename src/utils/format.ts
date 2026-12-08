import { CartItem, FulfillmentType, PaymentMethod, StoreInfo } from '../types';

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function sanitizeWhatsappNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '5511999999999';
  return digits.startsWith('55') ? digits : `55${digits}`;
}

export interface OrderDetailsPayload {
  orderCode: string;
  customerName: string;
  customerPhone: string;
  fulfillment: FulfillmentType;
  streetAddress: string;
  neighborhood: string;
  reference: string;
  paymentMethod: PaymentMethod;
  changeFor: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  store: StoreInfo;
}

export function buildWhatsappOrderMessage(payload: OrderDetailsPayload): string {
  const lines: string[] = [];
  lines.push(`*NOVO PEDIDO — ${payload.store.brandName}* (#${payload.orderCode})`);
  lines.push('');
  lines.push(`*Cliente:* ${payload.customerName.trim()}`);
  if (payload.customerPhone.trim()) {
    lines.push(`*Telefone:* ${payload.customerPhone.trim()}`);
  }
  lines.push(
    `*Modalidade:* ${payload.fulfillment === 'delivery' ? 'Entrega (Delivery)' : 'Retirada no Balcão'}`
  );

  if (payload.fulfillment === 'delivery') {
    lines.push(`*Endereço:* ${payload.streetAddress.trim()}`);
    if (payload.neighborhood.trim()) {
      lines.push(`*Bairro:* ${payload.neighborhood.trim()}`);
    }
    if (payload.reference.trim()) {
      lines.push(`*Complemento / Ref.:* ${payload.reference.trim()}`);
    }
  }

  lines.push('');
  lines.push('*ITENS DO PEDIDO:*');
  payload.items.forEach((item) => {
    const extrasSum = item.selectedExtras.reduce((acc, e) => acc + e.price, 0);
    const lineTotal = (item.unitPrice + extrasSum) * item.quantity;
    lines.push(`• ${item.quantity}x ${item.name} — ${formatBRL(lineTotal)}`);
    if (item.selectedExtras.length > 0) {
      lines.push(`   + Adicionais: ${item.selectedExtras.map((e) => e.name).join(', ')}`);
    }
    if (item.removedIngredients.length > 0) {
      lines.push(`   - Retirar: ${item.removedIngredients.join(', ')}`);
    }
    if (item.notes.trim()) {
      lines.push(`   Obs.: ${item.notes.trim()}`);
    }
  });

  lines.push('');
  lines.push(`*Subtotal:* ${formatBRL(payload.subtotal)}`);
  if (payload.fulfillment === 'delivery') {
    lines.push(
      `*Taxa de entrega:* ${payload.deliveryFee === 0 ? 'Grátis' : formatBRL(payload.deliveryFee)}`
    );
  }
  lines.push(`*TOTAL:* ${formatBRL(payload.total)}`);
  lines.push(`*Forma de pagamento:* ${payload.paymentMethod}`);
  if (payload.paymentMethod === 'Dinheiro' && payload.changeFor.trim()) {
    lines.push(`*Troco para:* ${payload.changeFor.trim()}`);
  }

  return lines.join('\n');
}

export function buildWhatsappUrl(phone: string, text: string): string {
  const cleanPhone = sanitizeWhatsappNumber(phone);
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
}
