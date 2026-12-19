
import { createSlice } from "@reduxjs/toolkit";

const CartSlice = createSlice({
  name: "cart",

  initialState: [],

  reducers: {
    addToCart: (state, action) => {
      const item = state.find(
        (product) => product.id === action.payload.id
      );

      if (item) {
        item.quantity += 1;
      } else {
        state.push({
          ...action.payload,
          quantity: 1
        });
      }
    },

    increment: (state, action) => {
      const item = state.find(
        (product) => product.id === action.payload
      );

      if (item) {
        item.quantity += 1;
      }
    },

    decrement: (state, action) => {
      const item = state.find(
        (product) => product.id === action.payload
      );

      if (item) {
        if (item.quantity === 1) {
          return state.filter(
            (product) => product.id !== action.payload
          );
        }

        item.quantity -= 1;
      }
    },

    removeFromCart: (state, action) => {
      return state.filter(
        (product) => product.id !== action.payload
      );
    },

    clearCart: () => []
  }
});

export const {
  addToCart,
  increment,
  decrement,
  removeFromCart,
  clearCart
} = CartSlice.actions;

export default CartSlice.reducer;
