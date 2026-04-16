import { useState, useEffect } from "react";
import { CartContext } from "./CartContext";
import { showCart } from "./../api/cart/cart";

export const CartProvider = ({ children }) => {
  const [cartCount, setCartCount] = useState(0);

  const getCartCount = async () => {
    try {
      const res = await showCart();
      setCartCount(res.data.data.products.length);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const fetchCartCount = async () => {
      try {
        const res = await showCart();
        setCartCount(res.data.data.products.length);
      } catch (error) {
        console.log(error);
      }
    };
    fetchCartCount();
  }, []);

  return (
    <CartContext.Provider value={{ cartCount, getCartCount }}>
      {children}
    </CartContext.Provider>
  );
};