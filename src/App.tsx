import { ShoppingBag } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { CombosSection } from './components/CombosSection';
import { CravingSection } from './components/CravingSection';
import { CustomizeModal } from './components/CustomizeModal';
import { FavoritesSection } from './components/FavoritesSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LocationSection } from './components/LocationSection';
import { MenuSection } from './components/MenuSection';
import { ReviewsSection } from './components/ReviewsSection';
import { StoreEditorModal } from './components/StoreEditorModal';
import { DEFAULT_STORE_CONFIG } from './data/defaultStore';
import { CartItem, ComboOffer, CustomerReview, ExtraOption, MenuItem, StoreConfig } from './types';
import { formatBRL } from './utils/format';

const STORE_STORAGE_KEY = 'dr_burguers_store_v2';
const CART_STORAGE_KEY = 'dr_burguers_cart_v1';

function loadInitialStore(): StoreConfig {
  try {
    const saved = localStorage.getItem(STORE_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as Partial<StoreConfig>;
      return {
        store: { ...DEFAULT_STORE_CONFIG.store, ...parsed.store },
        menuItems: parsed.menuItems ?? DEFAULT_STORE_CONFIG.menuItems,
        combos: parsed.combos ?? DEFAULT_STORE_CONFIG.combos,
        extras: parsed.extras ?? DEFAULT_STORE_CONFIG.extras,
        reviews: parsed.reviews ?? DEFAULT_STORE_CONFIG.reviews,
      };
    }
  } catch {
    // Fallback to default config
  }
  return DEFAULT_STORE_CONFIG;
}

function loadInitialCart(): CartItem[] {
  try {
    const saved = localStorage.getItem(CART_STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved) as CartItem[];
    }
  } catch {
    // Fallback to empty cart
  }
  return [];
}

export default function App() {
  const [storeConfig, setStoreConfig] = useState<StoreConfig>(loadInitialStore);
  const [cartItems, setCartItems] = useState<CartItem[]>(loadInitialCart);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [toastLabel, setToastLabel] = useState<string | null>(null);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORE_STORAGE_KEY, JSON.stringify(storeConfig));
    } catch {
      // Ignore storage quota errors
    }
  }, [storeConfig]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  const showToast = (label: string) => {
    setToastLabel(label);
    setTimeout(() => setToastLabel(null), 2800);
  };

  const handleConfirmCustomize = (payload: {
    item: MenuItem;
    quantity: number;
    selectedExtras: ExtraOption[];
    removedIngredients: string[];
    notes: string;
  }) => {
    const cartItem: CartItem = {
      cartItemId: `${payload.item.id}-${Date.now()}`,
      productId: payload.item.id,
      name: payload.item.name,
      unitPrice: payload.item.price,
      quantity: payload.quantity,
      imageUrl: payload.item.imageUrl,
      visualType: payload.item.visualType,
      selectedExtras: payload.selectedExtras,
      removedIngredients: payload.removedIngredients,
      notes: payload.notes,
    };

    setCartItems((prev) => [...prev, cartItem]);
    setSelectedItem(null);
    showToast(`${payload.item.name} adicionado ao pedido`);
  };

  const handleOrderCombo = (combo: ComboOffer) => {
    const cartItem: CartItem = {
      cartItemId: `${combo.id}-${Date.now()}`,
      productId: combo.id,
      name: combo.name,
      unitPrice: combo.promoPrice,
      quantity: 1,
      imageUrl: combo.imageUrl,
      selectedExtras: [],
      removedIngredients: [],
      notes: combo.itemsIncluded.join(' + '),
      isCombo: true,
    };

    setCartItems((prev) => [...prev, cartItem]);
    setCartOpen(true);
  };

  const handleUpdateQty = (cartItemId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartItemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const handleAddReview = (review: Omit<CustomerReview, 'id' | 'dateLabel'>) => {
    const newReview: CustomerReview = {
      ...review,
      id: `rev-${Date.now()}`,
      dateLabel: new Date().toLocaleDateString('pt-BR', {
        month: 'short',
        year: 'numeric',
      }),
    };
    setStoreConfig((prev) => ({
      ...prev,
      reviews: [newReview, ...prev.reviews],
    }));
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cartItems.reduce((sum, item) => {
    const extrasSum = item.selectedExtras.reduce((eSum, ex) => eSum + ex.price, 0);
    return sum + (item.unitPrice + extrasSum) * item.quantity;
  }, 0);

  return (
    <div className="min-h-screen bg-[#111111] text-[#F5F5F5]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header
        brandName={storeConfig.store.brandName}
        cartCount={cartCount}
        cartSubtotal={cartSubtotal}
        onOpenCart={() => setCartOpen(true)}
      />

      <main>
        <HeroSection onOpenCart={() => setCartOpen(true)} />

        <FavoritesSection
          items={storeConfig.menuItems}
          onSelectItem={(item) => setSelectedItem(item)}
        />

        <MenuSection
          items={storeConfig.menuItems}
          onSelectItem={(item) => setSelectedItem(item)}
          onOpenStoreEditor={() => setEditorOpen(true)}
        />

        <CravingSection
          onOrderNow={() => {
            const el = document.getElementById('cardapio');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        <CombosSection
          combos={storeConfig.combos}
          onOrderCombo={handleOrderCombo}
        />

        <ReviewsSection
          reviews={storeConfig.reviews}
          googleReviewsUrl={storeConfig.store.googleReviewsUrl}
          onAddReview={handleAddReview}
          onOpenStoreEditor={() => setEditorOpen(true)}
        />

        <LocationSection
          store={storeConfig.store}
          onOpenStoreEditor={() => setEditorOpen(true)}
        />
      </main>

      <Footer
        store={storeConfig.store}
        onOpenStoreEditor={() => setEditorOpen(true)}
      />

      {/* Mobile Sticky Bottom Cart Bar (compact <= 52px, only when cart has items) */}
      {cartCount > 0 && !cartOpen && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-white/15 bg-[#141414]/95 px-4 py-2 backdrop-blur-md md:hidden">
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="flex h-11 w-full items-center justify-between rounded-lg bg-[#E6392F] px-4 text-xs font-bold uppercase tracking-wider text-white cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span className="tabular-nums">Ver Pedido ({cartCount})</span>
            </span>
            <span className="tabular-nums text-[#FFBF3F]">{formatBRL(cartSubtotal)}</span>
          </button>
        </div>
      )}

      {/* Subtle Add-to-Cart Toast */}
      {toastLabel && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-16 right-4 z-40 flex items-center gap-3 rounded-lg border border-[#FFBF3F]/50 bg-[#1A1A1A] px-4 py-3 text-xs font-medium text-[#F5F5F5] shadow-xl md:bottom-6"
        >
          <span>{toastLabel}</span>
          <button
            type="button"
            onClick={() => {
              setToastLabel(null);
              setCartOpen(true);
            }}
            className="font-bold uppercase tracking-wider text-[#FFBF3F] hover:underline cursor-pointer"
          >
            Ver Pedido
          </button>
        </div>
      )}

      <CustomizeModal
        item={selectedItem}
        extras={storeConfig.extras}
        onClose={() => setSelectedItem(null)}
        onConfirm={handleConfirmCustomize}
      />

      <CartDrawer
        isOpen={cartOpen}
        items={cartItems}
        store={storeConfig.store}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />

      <StoreEditorModal
        key={editorOpen ? 'editor-open' : 'editor-closed'}
        isOpen={editorOpen}
        config={storeConfig}
        onClose={() => setEditorOpen(false)}
        onSave={(nextConfig) => setStoreConfig(nextConfig)}
        onResetDefault={() => setStoreConfig(DEFAULT_STORE_CONFIG)}
      />
    </div>
  );
}
