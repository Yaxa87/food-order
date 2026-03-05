import { configureStore } from "@reduxjs/toolkit";
import foodReducer from "./cartSlice";

export const store = configureStore({
  reducer: {
    foodOrder: foodReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
