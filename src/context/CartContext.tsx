import { createContext } from "react";

interface CartContextType {
  cartCount: number;
  addToCart: (quantity: number) => void;
}

export const CartContext = createContext<CartContextType>({
  cartCount: 0,
  addToCart: (() => {}) as (quantity: number) => void,
});