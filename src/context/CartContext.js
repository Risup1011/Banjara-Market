import React, { createContext, useContext, useReducer } from 'react';

// Initial state
const initialState = {
  cartItems: [],
  wishlistItems: [],
  totalItems: 0,
  totalPrice: 0,
  totalSavings: 0,
};

// Action types
const ActionTypes = {
  ADD_TO_CART: 'ADD_TO_CART',
  REMOVE_FROM_CART: 'REMOVE_FROM_CART',
  UPDATE_QUANTITY: 'UPDATE_QUANTITY',
  ADD_TO_WISHLIST: 'ADD_TO_WISHLIST',
  REMOVE_FROM_WISHLIST: 'REMOVE_FROM_WISHLIST',
  CLEAR_CART: 'CLEAR_CART',
  CLEAR_WISHLIST: 'CLEAR_WISHLIST',
};

// Reducer function
const cartReducer = (state, action) => {
  switch (action.type) {
    case ActionTypes.ADD_TO_CART: {
      const existingItem = state.cartItems.find(item => item.id === action.payload.id);
      
      if (existingItem) {
        const updatedItems = state.cartItems.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
        return {
          ...state,
          cartItems: updatedItems,
          totalItems: state.totalItems + 1,
          totalPrice: calculateTotalPrice(updatedItems),
          totalSavings: calculateTotalSavings(updatedItems),
        };
      } else {
        const newItem = { ...action.payload, quantity: 1 };
        const updatedItems = [...state.cartItems, newItem];
        return {
          ...state,
          cartItems: updatedItems,
          totalItems: state.totalItems + 1,
          totalPrice: calculateTotalPrice(updatedItems),
          totalSavings: calculateTotalSavings(updatedItems),
        };
      }
    }

    case ActionTypes.REMOVE_FROM_CART: {
      const itemToRemove = state.cartItems.find(item => item.id === action.payload);
      const updatedItems = state.cartItems.filter(item => item.id !== action.payload);
      
      return {
        ...state,
        cartItems: updatedItems,
        totalItems: Math.max(0, state.totalItems - (itemToRemove?.quantity || 0)),
        totalPrice: calculateTotalPrice(updatedItems),
        totalSavings: calculateTotalSavings(updatedItems),
      };
    }

    case ActionTypes.UPDATE_QUANTITY: {
      const { id, quantity } = action.payload;
      const itemToUpdate = state.cartItems.find(item => item.id === id);
      
      if (!itemToUpdate) return state;
      
      const quantityDifference = quantity - itemToUpdate.quantity;
      
      if (quantity <= 0) {
        return {
          ...state,
          cartItems: state.cartItems.filter(item => item.id !== id),
          totalItems: Math.max(0, state.totalItems - itemToUpdate.quantity),
          totalPrice: calculateTotalPrice(state.cartItems.filter(item => item.id !== id)),
          totalSavings: calculateTotalSavings(state.cartItems.filter(item => item.id !== id)),
        };
      }
      
      const updatedItems = state.cartItems.map(item =>
        item.id === id ? { ...item, quantity } : item
      );
      
      return {
        ...state,
        cartItems: updatedItems,
        totalItems: Math.max(0, state.totalItems + quantityDifference),
        totalPrice: calculateTotalPrice(updatedItems),
        totalSavings: calculateTotalSavings(updatedItems),
      };
    }

    case ActionTypes.ADD_TO_WISHLIST: {
      const existingItem = state.wishlistItems.find(item => item.id === action.payload.id);
      
      if (!existingItem) {
        return {
          ...state,
          wishlistItems: [...state.wishlistItems, action.payload],
        };
      }
      
      return state;
    }

    case ActionTypes.REMOVE_FROM_WISHLIST: {
      return {
        ...state,
        wishlistItems: state.wishlistItems.filter(item => item.id !== action.payload),
      };
    }

    case ActionTypes.CLEAR_CART: {
      return {
        ...state,
        cartItems: [],
        totalItems: 0,
        totalPrice: 0,
        totalSavings: 0,
      };
    }

    case ActionTypes.CLEAR_WISHLIST: {
      return {
        ...state,
        wishlistItems: [],
      };
    }

    default:
      return state;
  }
};

// Helper functions
const calculateTotalPrice = (items) => {
  return items.reduce((total, item) => total + (item.price * item.quantity), 0);
};

const calculateTotalSavings = (items) => {
  return items.reduce((total, item) => {
    const savings = (item.originalPrice - item.price) * item.quantity;
    return total + savings;
  }, 0);
};

// Create context
const CartContext = createContext();

// Provider component
export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Action creators
  const addToCart = (product) => {
    dispatch({ type: ActionTypes.ADD_TO_CART, payload: product });
  };

  const removeFromCart = (productId) => {
    dispatch({ type: ActionTypes.REMOVE_FROM_CART, payload: productId });
  };

  const updateQuantity = (productId, quantity) => {
    dispatch({ type: ActionTypes.UPDATE_QUANTITY, payload: { id: productId, quantity } });
  };

  const addToWishlist = (product) => {
    dispatch({ type: ActionTypes.ADD_TO_WISHLIST, payload: product });
  };

  const removeFromWishlist = (productId) => {
    dispatch({ type: ActionTypes.REMOVE_FROM_WISHLIST, payload: productId });
  };

  const clearCart = () => {
    dispatch({ type: ActionTypes.CLEAR_CART });
  };

  const clearWishlist = () => {
    dispatch({ type: ActionTypes.CLEAR_WISHLIST });
  };

  // Helper functions
  const isInCart = (productId) => {
    return state.cartItems.some(item => item.id === productId);
  };

  const isInWishlist = (productId) => {
    return state.wishlistItems.some(item => item.id === productId);
  };

  const getCartItemQuantity = (productId) => {
    const item = state.cartItems.find(item => item.id === productId);
    return item ? item.quantity : 0;
  };

  const value = {
    // State
    cartItems: state.cartItems,
    wishlistItems: state.wishlistItems,
    totalItems: state.totalItems,
    totalPrice: state.totalPrice,
    totalSavings: state.totalSavings,
    
    // Actions
    addToCart,
    removeFromCart,
    updateQuantity,
    addToWishlist,
    removeFromWishlist,
    clearCart,
    clearWishlist,
    
    // Helpers
    isInCart,
    isInWishlist,
    getCartItemQuantity,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

// Custom hook to use cart context
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export default CartContext;
