import { describe, it, expect } from "vitest";
import reducer, { addToCart, updateQuantity, submitOrder } from "./cartSlice";

describe("cartSlice logic", () => {
  const initialState = { cart: [], history: [] };
  const mockItem = {
    id: "1",
    name: "Burger",
    price: 200,
    category: "Fast Food" as const,
  };

  it("should add an item to the cart", () => {
    const nextState = reducer(initialState, addToCart(mockItem));
    expect(nextState.cart).toHaveLength(1);
    expect(nextState.cart[0].quantity).toBe(1);
  });

  it("should increment quantity if same item is added again", () => {
    const stateWithOne = reducer(initialState, addToCart(mockItem));
    const stateWithTwo = reducer(stateWithOne, addToCart(mockItem));
    expect(stateWithTwo.cart[0].quantity).toBe(2);
  });

  it("should remove item if quantity becomes zero", () => {
    const stateWithItem = { cart: [{ ...mockItem, quantity: 1 }], history: [] };
    const nextState = reducer(
      stateWithItem,
      updateQuantity({ id: "1", delta: -1 })
    );
    expect(nextState.cart).toHaveLength(0);
  });

  it("should move cart items to history on submit", () => {
    const stateWithItem = { cart: [{ ...mockItem, quantity: 2 }], history: [] };
    const nextState = reducer(stateWithItem, submitOrder());
    expect(nextState.cart).toHaveLength(0);
    expect(nextState.history).toHaveLength(1);
    expect(nextState.history[0].totalAmount).toBe(400);
  });
});
