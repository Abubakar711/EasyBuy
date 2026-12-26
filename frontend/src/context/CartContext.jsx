import { createContext, useCallback, useContext, useState } from "react";
const CartContext = createContext(null);

export const CartContextProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem("cart")) || [];
  });

  const addToCart = (product, qty = 1) => {
    const stock = product.stock ?? 0;
    if (stock <= 0) {
      return { success: false, message: "Out of Stock" };
    }

    let result = { success: false, message: "No changes" };

    setCart((prev) => {
      const exists = prev.find((item) => item._id === product._id);

      if (exists) {
        if (exists.qty >= stock) {
          result = { success: false, message: "Out of Stock" };
          return prev; // no change
        }

        if (exists.qty + qty > stock) {
          result = { success: false, message: "Not enough stock" };
          return prev; // no change
        }

        const updatedCart = prev.map((item) =>
          item._id === product._id ? { ...item, qty: item.qty + qty } : item
        );

        localStorage.setItem("cart", JSON.stringify(updatedCart));
        result = { success: true, message: "Cart Updated" };
        return updatedCart;
      }
      if (qty > stock) {
        result = { success: false, message: "Not enough stock" };
        return prev;
      }

      const updatedCart = [...prev, { ...product, qty }];
      localStorage.setItem("cart", JSON.stringify(updatedCart));
      result = { success: true, message: "Added to cart" };
      return updatedCart;
    });

    return result;
  };

  const removeFromCart = (id) => {
    const response = { success: false, message: "Item not found in cart" };

    setCart((prev) => {
      const updatedCart = prev.filter((item) => item._id !== id);
      if (updatedCart.length === prev.length) return prev;

      localStorage.setItem("cart", JSON.stringify(updatedCart));
      response.success = true;
      response.message = "Removed from cart";

      return updatedCart;
    });

    return response;
  };

  const clearCart = useCallback(() => {
    localStorage.removeItem("cart");
    setCart([]);
    return { success: true, message: "Cart is empty now" };
  }, []);

  const increaseQty = (id) => {
    let result = { success: false, message: "No changes" };

    setCart((prev) => {
      const updatedCart = prev.map((item) => {
        if (item._id !== id) return item;

        if (item.qty >= item.stock) {
          result = { success: false, message: "Max stock reached" };
          return item;
        }

        result = { success: true, message: "Quantity increased" };
        return { ...item, qty: item.qty + 1 };
      });

      localStorage.setItem("cart", JSON.stringify(updatedCart));
      return updatedCart;
    });

    return result;
  };

  const decreaseQty = (id) => {
    let result = { success: false, message: "No changes" };

    setCart((prev) => {
      const updatedCart = prev.map((item) => {
        if (item._id !== id) return item;

        if (item.qty <= 1) {
          result = { success: false, message: "Minimum quantity is 1" };
          return item;
        }

        result = { success: true, message: "Quantity decreased" };
        return { ...item, qty: item.qty - 1 };
      });

      localStorage.setItem("cart", JSON.stringify(updatedCart));
      return updatedCart;
    });

    return result;
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        setCart,
        addToCart,
        removeFromCart,
        clearCart,
        increaseQty,
        decreaseQty,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
