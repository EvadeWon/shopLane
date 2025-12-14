import { useState } from "react";
import React from "react";
import Header from './components/Header'
import ProductList from './components/ProductList'
import CartSidebar from './components/CartSidebar'
import { ThemeProvider } from "./contexts/ThemeContext";
import { CartProvider } from "./reducers/CartReducer";
function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  return (
    <ThemeProvider>
      <CartProvider>
        <div className="min-h-screen">
          <Header onCartClick={() => setIsCartOpen(true)} />
          
          <main className="container mx-auto px-4 py-8">
            <ProductList />
          </main>
          
          <CartSidebar
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
          />
        </div>
      </CartProvider>
    </ThemeProvider>
  );
}

export default App;