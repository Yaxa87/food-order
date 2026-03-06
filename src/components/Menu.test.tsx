import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../store/cartSlice";
import Menu from "./Menu";
import { describe, it, expect } from "vitest";

const renderWithRedux = (component: React.ReactNode) => {
  const store = configureStore({ reducer: { foodOrder: cartReducer } });
  return render(<Provider store={store}>{component}</Provider>);
};

describe("Menu Component", () => {
  it("renders menu categories and items", () => {
    renderWithRedux(<Menu />);
    expect(screen.getByText(/Fast Food/i)).toBeInTheDocument();
    expect(screen.getByText(/Cheeseburger/i)).toBeInTheDocument();
  });

  it("allows clicking add button", () => {
    renderWithRedux(<Menu />);
    const addButtons = screen.getAllByRole("button", { name: /add/i });
    fireEvent.click(addButtons[0]);
  });
});
