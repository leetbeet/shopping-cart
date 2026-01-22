import { createContext, useState } from 'react';

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (img, item, price, quantity) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex((i) => i.item === item);
      if (existingIndex !== -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prev, { img, item, price, quantity }];
      }
    });
  };

  const deleteItem = (item) => {
    setCartItems((prevItems) =>
      prevItems.filter((product) => product.item !== item)
    );
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, deleteItem }}>
      {children}
    </CartContext.Provider>
  );
}
