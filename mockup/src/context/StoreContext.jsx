import { createContext, useContext, useState, useCallback, useMemo } from 'react';

const StoreContext = createContext(null);

const FREE_SHIPPING_THRESHOLD = 1499;
const FLAT_SHIPPING_FEE = 99;

export function StoreProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [lastOrder, setLastOrder] = useState(() => {
    try {
      const saved = sessionStorage.getItem('wv_last_order');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const showToast = useCallback((message) => {
    setToast(message);
    window.clearTimeout(window.__wvToastTimer);
    window.__wvToastTimer = window.setTimeout(() => {
      setToast(null);
    }, 3200);
  }, []);

  const addToCart = useCallback(
    (item, { openDrawer = true } = {}) => {
      const cartItemId = [
        item.productId,
        item.size,
        item.orientation,
        item.photoStyle,
        item.placement,
        item.palette,
        item.frame,
        (item.caption || '').trim(),
        item.photoName || 'none',
      ].join('__');

      setCart((prev) => {
        const existingIndex = prev.findIndex((i) => i.cartItemId === cartItemId);
        if (existingIndex > -1) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + (item.quantity || 1),
          };
          return updated;
        }
        return [...prev, { ...item, cartItemId, quantity: item.quantity || 1 }];
      });

      if (openDrawer) {
        setIsCartOpen(true);
      } else {
        showToast(`${item.name} added to your bag`);
      }
    },
    [showToast]
  );

  const updateQuantity = useCallback((cartItemId, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((cartItemId) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cart]
  );

  const shipping = useMemo(() => {
    if (subtotal === 0) return 0;
    return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_FEE;
  }, [subtotal]);

  const total = subtotal + shipping;

  const placeOrder = useCallback(
    ({ customer, paymentMethod, itemsOverride }) => {
      const orderItems = itemsOverride || cart;
      const orderSubtotal = orderItems.reduce(
        (sum, item) => sum + item.unitPrice * item.quantity,
        0
      );
      const orderShipping =
        orderSubtotal === 0 ? 0 : orderSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_FEE;
      const orderTotal = orderSubtotal + orderShipping;

      const randomDigits = Math.floor(1000 + Math.random() * 9000);
      const order = {
        orderId: `WV-2026-${randomDigits}`,
        placedAt: new Date().toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }),
        customer,
        paymentMethod,
        items: orderItems,
        subtotal: orderSubtotal,
        shipping: orderShipping,
        total: orderTotal,
        activeStep: 1, // 0: Order received, 1: Stitching in progress
      };

      setLastOrder(order);
      try {
        const serializable = {
          ...order,
          items: order.items.map((it) => ({
            ...it,
            photoUrl: it.photoUrl && it.photoUrl.startsWith('blob:') ? null : it.photoUrl,
          })),
        };
        sessionStorage.setItem('wv_last_order', JSON.stringify(serializable));
      } catch {
        // Ignore storage quota errors
      }

      if (!itemsOverride) {
        clearCart();
      }
      return order;
    },
    [cart, clearCart]
  );

  const value = {
    cart,
    cartCount,
    subtotal,
    shipping,
    total,
    freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
    isCartOpen,
    openCart: () => setIsCartOpen(true),
    closeCart: () => setIsCartOpen(false),
    isNavOpen,
    openNav: () => setIsNavOpen(true),
    closeNav: () => setIsNavOpen(false),
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    lastOrder,
    placeOrder,
    toast,
    showToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
