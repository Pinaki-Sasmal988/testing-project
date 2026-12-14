import React, {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

// Create Context
const CartContext = createContext();

// Provider
export const CartProvider = ({ children }) => {

  // Load Cart from LocalStorage
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("cart");

    try {
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error("LocalStorage Error:", error);
      return [];
    }
  });

  // ==========================
  // Save Cart to LocalStorage
  // ==========================
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // ==========================
  // Add To Cart
  // ==========================
  const addToCart = (product, quantity = 1) => {

    setCartItems((prevCart) => {

      const exist = prevCart.find(
        (item) => item.id === product.id
      );

      if (exist) {
        return prevCart.map((item) =>
          item.id === product.id
            ? {
              ...item,
              quantity: item.quantity + quantity,
            }
            : item
        );
      }

      return [
        ...prevCart,
        {
          ...product,
          quantity,
        },
      ];
    });
  };

  // ==========================
  // Remove Product
  // ==========================
  const removeFromCart = (id) => {
    setCartItems((prevCart) =>
      prevCart.filter((item) => item.id !== id)
    );
  };

  // ==========================
  // Update Quantity
  // ==========================
  const updateQuantity = (id, quantity) => {

    setCartItems((prevCart) =>
      prevCart.map((item) =>
        item.id === id
          ? {
            ...item,
            quantity,
          }
          : item
      )
    );

  };

  // ==========================
  // Clear Cart
  // ==========================
  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// Custom Hook
export const useCart = () => {
  return useContext(CartContext);
};

