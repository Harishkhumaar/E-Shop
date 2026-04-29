import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';

const AppContext = createContext(null);

const persisted = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
  } catch {
    return fallback;
  }
};

const initialState = {
  theme: localStorage.getItem('eshop_theme') || 'dark',
  user: persisted('eshop_user', null),
  token: localStorage.getItem('eshop_token') || '',
  cart: persisted('eshop_cart', []),
  wishlist: persisted('eshop_wishlist', []),
  toast: null,
};

function reducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_THEME':
      return { ...state, theme: state.theme === 'dark' ? 'light' : 'dark' };
    case 'LOGIN':
      return { ...state, user: action.payload.user, token: action.payload.token };
    case 'LOGOUT':
      return { ...state, user: null, token: '', cart: [] };
    case 'ADD_TO_CART': {
      const existing = state.cart.find((item) => item.id === action.payload.id);
      const cart = existing
        ? state.cart.map((item) => (item.id === action.payload.id ? { ...item, qty: item.qty + 1 } : item))
        : [...state.cart, { ...action.payload, qty: 1 }];
      return { ...state, cart, toast: `${action.payload.name} added to cart` };
    }
    case 'UPDATE_QTY':
      return {
        ...state,
        cart: state.cart
          .map((item) => (item.id === action.payload.id ? { ...item, qty: Math.max(1, action.payload.qty) } : item))
          .filter((item) => item.qty > 0),
      };
    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter((item) => item.id !== action.payload), toast: 'Item removed from cart' };
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    case 'TOGGLE_WISHLIST': {
      const exists = state.wishlist.includes(action.payload.id);
      return {
        ...state,
        wishlist: exists ? state.wishlist.filter((id) => id !== action.payload.id) : [...state.wishlist, action.payload.id],
        toast: exists ? 'Removed from wishlist' : `${action.payload.name} saved to wishlist`,
      };
    }
    case 'TOAST':
      return { ...state, toast: action.payload };
    case 'CLEAR_TOAST':
      return { ...state, toast: null };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    document.documentElement.dataset.theme = state.theme;
    localStorage.setItem('eshop_theme', state.theme);
  }, [state.theme]);

  useEffect(() => {
    localStorage.setItem('eshop_user', JSON.stringify(state.user));
    localStorage.setItem('eshop_token', state.token);
    localStorage.setItem('eshop_cart', JSON.stringify(state.cart));
    localStorage.setItem('eshop_wishlist', JSON.stringify(state.wishlist));
  }, [state.user, state.token, state.cart, state.wishlist]);

  useEffect(() => {
    if (!state.toast) return undefined;
    const timer = setTimeout(() => dispatch({ type: 'CLEAR_TOAST' }), 2400);
    return () => clearTimeout(timer);
  }, [state.toast]);

  const value = useMemo(() => {
    const cartCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const cartTotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    return { state, dispatch, cartCount, cartTotal };
  }, [state]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used inside AppProvider');
  return context;
}
