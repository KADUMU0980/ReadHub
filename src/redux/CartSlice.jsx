// redux/cartSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  totalQuantity: 0,
  totalAmount: 0
};

const CartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const newItem = action.payload;
      const existingItem = state.items.find(item => item.id === newItem.id);
      
      state.totalQuantity++;
      
      if (!existingItem) {
        // Parse price string to number (remove $ sign if present)
        const price = typeof newItem.price === 'string' 
          ? parseFloat(newItem.price.replace('$', '')) 
          : newItem.price;
          
        state.items.push({
          id: newItem.id,
          title: newItem.title,
          price: price,
          quantity: 1,
          totalPrice: price,
          imageUrl: newItem.imageUrl,
          description: newItem.description,
          language: newItem.language
        });
        
        state.totalAmount += price;
      } else {
        const unitPrice = existingItem.price / existingItem.quantity;
        existingItem.quantity++;
        existingItem.totalPrice = existingItem.totalPrice + unitPrice;
        state.totalAmount += unitPrice;
      }
    },
    
    removeFromCart: (state, action) => {
      const id = action.payload;
      const existingItem = state.items.find(item => item.id === id);
      
      if (existingItem) {
        state.totalQuantity--;
        const unitPrice = existingItem.price / existingItem.quantity;
        state.totalAmount -= unitPrice;
        
        if (existingItem.quantity === 1) {
          state.items = state.items.filter(item => item.id !== id);
        } else {
          existingItem.quantity--;
          existingItem.totalPrice = existingItem.totalPrice - unitPrice;
        }
      }
    },
    
    removeItemCompletely: (state, action) => {
      const id = action.payload;
      const existingItem = state.items.find(item => item.id === id);
      
      if (existingItem) {
        state.totalQuantity -= existingItem.quantity;
        state.totalAmount -= existingItem.totalPrice;
        state.items = state.items.filter(item => item.id !== id);
      }
    },
    
    clearCart: (state) => {
      state.items = [];
      state.totalQuantity = 0;
      state.totalAmount = 0;
    }
  }
});

export const { addToCart, removeFromCart, removeItemCompletely, clearCart } = CartSlice.actions;
export default CartSlice.reducer;
