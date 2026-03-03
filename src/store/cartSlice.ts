import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { FoodItem, CartItem, Order } from "../types";

interface AppState {
  cart: CartItem[];
  history: Order[];
}

const initialState: AppState = {
  cart: [],
  history: [],
};

const cartSlice = createSlice({
  name: "foodOrder",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<FoodItem>) => {
      const existingItem = state.cart.find(
        (item) => item.id === action.payload.id
      );
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.cart.push({ ...action.payload, quantity: 1 });
      }
    },
    updateQuantity: (
      state,
      action: PayloadAction<{ id: string; delta: number }>
    ) => {
      const item = state.cart.find((i) => i.id === action.payload.id);
      if (item) {
        item.quantity += action.payload.delta;
        if (item.quantity <= 0) {
          state.cart = state.cart.filter((i) => i.id !== action.payload.id);
        }
      }
    },
    submitOrder: (state) => {
      const totalAmount = state.cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
      const newOrder: Order = {
        id: Date.now().toString(),
        timestamp: new Date().toLocaleString(),
        items: [...state.cart],
        totalAmount,
      };
      state.history.push(newOrder);
      state.cart = []; // Clear cart after submission
    },
    clearHistory: (state) => {
      state.history = [];
    },
  },
});

export const { addToCart, updateQuantity, submitOrder, clearHistory } =
  cartSlice.actions;
export default cartSlice.reducer;
