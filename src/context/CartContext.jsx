import { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

function CartProvider({ children }) {

  // 🔥 LOAD FROM LOCAL STORAGE
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // 🔥 SAVE TO LOCAL STORAGE
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // ➕ ADD TO CART
  const addToCart = (food) => {
    setCart(prev => {
      const existing = prev.find(item => item.name === food.name);

      if (existing) {
        return prev.map(item =>
          item.name === food.name
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { ...food, quantity: 1 }];
    });
  };

  // ❌ REMOVE ITEM
  const removeFromCart = (name) => {
    setCart(prev => prev.filter(item => item.name !== name));
  };

  // ➖ DECREASE QUANTITY
  const decreaseQty = (name) => {
    setCart(prev =>
      prev
        .map(item =>
          item.name === name
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  // 🧹 CLEAR CART (BONUS 🔥)
  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      decreaseQty,
      clearCart   // 👈 IMPORTANT
    }}>
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;