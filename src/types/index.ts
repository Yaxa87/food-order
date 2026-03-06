export interface FoodItem {
  id: string;
  name: string;
  price: number;
  category: "Fast Food" | "Asian" | "Polish" | "Beverages";
}

export interface CartItem extends FoodItem {
  quantity: number;
}

export interface Order {
  id: string;
  timestamp: string;
  items: CartItem[];
  totalAmount: number;
}
