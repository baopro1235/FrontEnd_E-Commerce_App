import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import CartPage from "./pages/CartPage";
import { CartProvider } from "./contexts/CartContext";
import "./styles/cart.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <CartProvider>
      <CartPage />
    </CartProvider>
  </StrictMode>,
);
