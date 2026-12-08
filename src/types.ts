export type MenuCategory =
  | 'tradicionais'
  | 'especiais'
  | 'premium'
  | 'pasteis'
  | 'acompanhamentos'
  | 'bebidas'
  | 'sobremesas';

export type FeaturedBadge =
  | 'MAIS VENDIDO'
  | 'FAVORITO DOS CLIENTES'
  | 'EXPERIÊNCIA PREMIUM';

export interface ExtraOption {
  id: string;
  name: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  ingredients: string[];
  price: number;
  imageUrl?: string;
  visualType?: 'classic' | 'special' | 'premium' | 'pastel' | 'fries' | 'drink' | 'dessert';
  featuredBadge?: FeaturedBadge;
  isTemplate?: boolean;
}

export interface ComboOffer {
  id: string;
  name: string;
  subtitle: string;
  itemsIncluded: string[];
  originalPrice: number;
  promoPrice: number;
  imageUrl: string;
  highlightLabel: string;
}

export interface CustomerReview {
  id: string;
  author: string;
  rating: number;
  comment: string;
  dateLabel: string;
  source: 'Google' | 'Cliente Verificado';
}

export interface StoreInfo {
  brandName: string;
  whatsappNumber: string; // Digits only with country code e.g. 5511999999999
  instagramHandle: string;
  address: string;
  neighborhood: string;
  cityState: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  openingHours: string;
  deliveryArea: string;
  deliveryFee: number;
  freeDeliveryThreshold: number;
  googleReviewsUrl: string;
}

export interface StoreConfig {
  store: StoreInfo;
  menuItems: MenuItem[];
  combos: ComboOffer[];
  extras: ExtraOption[];
  reviews: CustomerReview[];
}

export interface CartItem {
  cartItemId: string;
  productId: string;
  name: string;
  unitPrice: number;
  quantity: number;
  imageUrl?: string;
  visualType?: MenuItem['visualType'];
  selectedExtras: ExtraOption[];
  removedIngredients: string[];
  notes: string;
  isCombo?: boolean;
}

export type FulfillmentType = 'delivery' | 'pickup';
export type PaymentMethod = 'Pix' | 'Cartão na Entrega' | 'Dinheiro';
