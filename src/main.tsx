import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import CartPage from "./pages/CartPage";
import "./styles/cart.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <CartPage />
  </StrictMode>,
);
