import React, {
  createContext,
  useContext,
  useReducer,
  useCallback,
  useMemo,
} from 'react';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface CartItem {
  itemId: string;
  name: string;
  price: number;
  quantity: number;
  restaurantId: string;
  restaurantName: string;
}

interface CartState {
  items: CartItem[];
  restaurantId: string | null; // enforce single-restaurant cart
}

type CartAction =
  | { type: 'ADD'; payload: CartItem }
  | { type: 'INCREMENT'; itemId: string }
  | { type: 'DECREMENT'; itemId: string }
  | { type: 'REMOVE'; itemId: string }
  | { type: 'CLEAR' };

interface CartContextValue {
  items: CartItem[];
  restaurantId: string | null;
  totalItems: number;
  totalPrice: number;
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  incrementItem: (itemId: string) => void;
  decrementItem: (itemId: string) => void;
  removeItem: (itemId: string) => void;
  clearCart: () => void;
  getQuantity: (itemId: string) => number;
}

// ─── Reducer ──────────────────────────────────────────────────────────────────

const INITIAL_STATE: CartState = { items: [], restaurantId: null };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD': {
      const { payload } = action;

      // Different restaurant → replace cart
      if (state.restaurantId && state.restaurantId !== payload.restaurantId) {
        return {
          restaurantId: payload.restaurantId,
          items: [{ ...payload, quantity: 1 }],
        };
      }

      // Same item exists → increment
      const existing = state.items.find((i) => i.itemId === payload.itemId);
      if (existing) {
        return {
          ...state,
          restaurantId: payload.restaurantId,
          items: state.items.map((i) =>
            i.itemId === payload.itemId
              ? { ...i, quantity: i.quantity + 1 }
              : i,
          ),
        };
      }

      // New item
      return {
        restaurantId: payload.restaurantId,
        items: [...state.items, { ...payload, quantity: 1 }],
      };
    }

    case 'INCREMENT':
      return {
        ...state,
        items: state.items.map((i) =>
          i.itemId === action.itemId ? { ...i, quantity: i.quantity + 1 } : i,
        ),
      };

    case 'DECREMENT': {
      const item = state.items.find((i) => i.itemId === action.itemId);
      if (!item) return state;
      if (item.quantity <= 1) {
        const nextItems = state.items.filter((i) => i.itemId !== action.itemId);
        return {
          items: nextItems,
          restaurantId: nextItems.length ? state.restaurantId : null,
        };
      }
      return {
        ...state,
        items: state.items.map((i) =>
          i.itemId === action.itemId ? { ...i, quantity: i.quantity - 1 } : i,
        ),
      };
    }

    case 'REMOVE': {
      const nextItems = state.items.filter((i) => i.itemId !== action.itemId);
      return {
        items: nextItems,
        restaurantId: nextItems.length ? state.restaurantId : null,
      };
    }

    case 'CLEAR':
      return INITIAL_STATE;

    default:
      return state;
  }
}

// ─── Context ──────────────────────────────────────────────────────────────────

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, INITIAL_STATE);

  const totalItems = useMemo(
    () => state.items.reduce((sum, i) => sum + i.quantity, 0),
    [state.items],
  );

  const totalPrice = useMemo(
    () => state.items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    [state.items],
  );

  const addItem = useCallback(
    (item: Omit<CartItem, 'quantity'>) => dispatch({ type: 'ADD', payload: { ...item, quantity: 1 } }),
    [],
  );
  const incrementItem = useCallback(
    (itemId: string) => dispatch({ type: 'INCREMENT', itemId }),
    [],
  );
  const decrementItem = useCallback(
    (itemId: string) => dispatch({ type: 'DECREMENT', itemId }),
    [],
  );
  const removeItem = useCallback(
    (itemId: string) => dispatch({ type: 'REMOVE', itemId }),
    [],
  );
  const clearCart = useCallback(() => dispatch({ type: 'CLEAR' }), []);

  const getQuantity = useCallback(
    (itemId: string) => state.items.find((i) => i.itemId === itemId)?.quantity ?? 0,
    [state.items],
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items: state.items,
      restaurantId: state.restaurantId,
      totalItems,
      totalPrice,
      addItem,
      incrementItem,
      decrementItem,
      removeItem,
      clearCart,
      getQuantity,
    }),
    [state, totalItems, totalPrice, addItem, incrementItem, decrementItem, removeItem, clearCart, getQuantity],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}
