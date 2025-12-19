import { CartState, CartItem } from '../types';

const CART_ITEMS_KEY = 'cart_items';
const CART_TOTAL_KEY = 'cart_total';
const CART_COUNT_KEY = 'cart_count';

export const saveCartToStorage = (cart: CartState): void => {
  localStorage.setItem(CART_ITEMS_KEY, JSON.stringify(cart.items));
  localStorage.setItem(CART_TOTAL_KEY, cart.total.toString());
  localStorage.setItem(CART_COUNT_KEY, cart.itemCount.toString());
};

export const loadCartFromStorage = (): CartState => {
  try {
    const items = localStorage.getItem(CART_ITEMS_KEY);
    const total = localStorage.getItem(CART_TOTAL_KEY);
    const itemCount = localStorage.getItem(CART_COUNT_KEY);
    
    return {
      items: items ? JSON.parse(items) : [],
      total: total ? parseFloat(total) : 0,
      itemCount: itemCount ? parseInt(itemCount, 10) : 0
    };
  } catch (error) {
    console.error('Error loading cart from storage:', error);
    return { items: [], total: 0, itemCount: 0 };
  }
};

export const clearCartFromStorage = (): void => {
  localStorage.removeItem(CART_ITEMS_KEY);
  localStorage.removeItem(CART_TOTAL_KEY);
  localStorage.removeItem(CART_COUNT_KEY);
};

export const calculateCartTotal = (items: CartItem[]): number => {
  return items.reduce((total, item) => total + (item.price * item.quantity), 0);
};

export const calculateCartItemCount = (items: CartItem[]): number => {
  return items.reduce((count, item) => count + item.quantity, 0);
};

export const findCartItem = (items: CartItem[], productId: string): CartItem | undefined => {
  return items.find(item => item.productId === productId);
};

export const updateCartItemQuantity = (items: CartItem[], productId: string, quantity: number): CartItem[] => {
  if (quantity <= 0) {
    return items.filter(item => item.productId !== productId);
  }
  
  return items.map(item => 
    item.productId === productId 
      ? { ...item, quantity }
      : item
  );
};

export const addItemToCart = (items: CartItem[], newItem: CartItem): CartItem[] => {
  const existingItem = findCartItem(items, newItem.productId);
  
  if (existingItem) {
    return updateCartItemQuantity(items, newItem.productId, existingItem.quantity + newItem.quantity);
  }
  
  return [...items, newItem];
};

export const removeItemFromCart = (items: CartItem[], productId: string): CartItem[] => {
  return items.filter(item => item.productId !== productId);
};