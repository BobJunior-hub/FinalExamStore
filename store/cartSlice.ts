import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CartItem, CartState } from '../types';

const loadCartFromStorage = (): CartItem[] => {
  try {
    const serializedState = localStorage.getItem('cart');
    if (serializedState === null) {
      return [];
    }
    return JSON.parse(serializedState);
  } catch (err) {
    return [];
  }
};

const initialState: CartState = {
  items: loadCartFromStorage(),
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartItem>) => {
      const existingItemIndex = state.items.findIndex(
        (item) =>
          item.id === action.payload.id &&
          item.selectedColor === action.payload.selectedColor &&
          item.selectedSize === action.payload.selectedSize
      );

      if (existingItemIndex >= 0) {
        state.items[existingItemIndex].quantity += action.payload.quantity;
      } else {
        state.items.push(action.payload);
      }
      localStorage.setItem('cart', JSON.stringify(state.items));
    },
    removeFromCart: (state, action: PayloadAction<{ id: number; color: string; size: string }>) => {
      state.items = state.items.filter(
        (item) =>
          !(item.id === action.payload.id &&
            item.selectedColor === action.payload.color &&
            item.selectedSize === action.payload.size)
      );
      localStorage.setItem('cart', JSON.stringify(state.items));
    },
    increaseQuantity: (state, action: PayloadAction<{ id: number; color: string; size: string }>) => {
      const item = state.items.find(
        (item) =>
          item.id === action.payload.id &&
          item.selectedColor === action.payload.color &&
          item.selectedSize === action.payload.size
      );
      if (item) {
        item.quantity += 1;
        localStorage.setItem('cart', JSON.stringify(state.items));
      }
    },
    decreaseQuantity: (state, action: PayloadAction<{ id: number; color: string; size: string }>) => {
      const item = state.items.find(
        (item) =>
          item.id === action.payload.id &&
          item.selectedColor === action.payload.color &&
          item.selectedSize === action.payload.size
      );
      if (item) {
        if (item.quantity > 1) {
          item.quantity -= 1;
        }
        localStorage.setItem('cart', JSON.stringify(state.items));
      }
    },
  },
});

export const { addToCart, removeFromCart, increaseQuantity, decreaseQuantity } = cartSlice.actions;
export default cartSlice.reducer;
