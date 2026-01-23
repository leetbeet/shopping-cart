import { createContext, useState } from 'react';

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (img, item, price, quantity) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.item === item);

      if (existing) {
        return prev.map((p) =>
          p.item === item ? { ...p, quantity: p.quantity + quantity } : p
        );
      }

      return [...prev, { img, item, price, quantity }];
    });
  };

  const deleteItem = (item) => {
    setCartItems((prevItems) =>
      prevItems.filter((product) => product.item !== item)
    );
  };

  const updateQuantity = (item, quantity) => {
    setCartItems((prev) =>
      prev.map((product) =>
        product.item === item
          ? { ...product, quantity: Math.max(1, quantity) }
          : product
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, deleteItem, updateQuantity, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}
