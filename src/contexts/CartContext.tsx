import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { CartState, CartAction, Product } from '../types';
import { 
  loadCartFromStorage, 
  saveCartToStorage, 
  calculateCartTotal, 
  calculateCartItemCount,
  addItemToCart,
  removeItemFromCart,
  updateCartItemQuantity
} from '../utils/cart';

const initialState: CartState = {
  items: [],
  total: 0,
  itemCount: 0
};

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const { product, quantity } = action.payload;
      const newItem = {
        productId: product.id,
        quantity,
        price: product.price,
        name: product.name,
        image: product.image
      };
      
      const updatedItems = addItemToCart(state.items, newItem);
      const total = calculateCartTotal(updatedItems);
      const itemCount = calculateCartItemCount(updatedItems);
      
      return { items: updatedItems, total, itemCount };
    }
    
    case 'REMOVE_FROM_CART': {
      const updatedItems = removeItemFromCart(state.items, action.payload.productId);
      const total = calculateCartTotal(updatedItems);
      const itemCount = calculateCartItemCount(updatedItems);
      
      return { items: updatedItems, total, itemCount };
    }
    
    case 'UPDATE_QUANTITY': {
      const { productId, quantity } = action.payload;
      const updatedItems = updateCartItemQuantity(state.items, productId, quantity);
      const total = calculateCartTotal(updatedItems);
      const itemCount = calculateCartItemCount(updatedItems);
      
      return { items: updatedItems, total, itemCount };
    }
    
    case 'CLEAR_CART': {
      return initialState;
    }
    
    case 'LOAD_CART': {
      return action.payload;
    }
    
    default:
      return state;
  }
};

interface CartContextType {
  cart: CartState;
  addToCart: (product: Product, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, dispatch] = useReducer(cartReducer, initialState);

  useEffect(() => {
    const savedCart = loadCartFromStorage();
    if (savedCart.items.length > 0) {
      dispatch({ type: 'LOAD_CART', payload: savedCart });
    }
  }, []);

  useEffect(() => {
    if (cart.items.length > 0 || cart.total > 0) {
      saveCartToStorage(cart);
    }
  }, [cart]);

  const addToCart = (product: Product, quantity: number) => {
    dispatch({ type: 'ADD_TO_CART', payload: { product, quantity } });
  };

  const removeFromCart = (productId: string) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: { productId } });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};