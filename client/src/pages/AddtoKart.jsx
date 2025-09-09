import React, { useState } from "react";
import { ShoppingCart } from "lucide-react";

// Simple Toast Component
const Toast = ({ message }) => (
  <div className="fixed top-5 right-5 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg animate-bounce">
    {message}
  </div>
);

// Navbar with Cart Badge
function Navbar({ cartCount }) {
  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-white shadow">
      <h1 className="text-2xl font-bold text-pink-600">Little <span className="text-gray-800">Wonder</span></h1>
      <div className="relative">
        <ShoppingCart size={28} className="text-gray-700" />
        {cartCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
            {cartCount}
          </span>
        )}
      </div>
    </nav>
  );
}

// Product Card with Add to Cart
function ProductCard({ onAdd }) {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    setAdded(true);
    onAdd();
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 text-center">
      <img
        src="https://via.placeholder.com/150"
        alt="Product"
        className="mx-auto mb-4 rounded-lg"
      />
      <h3 className="text-lg font-semibold text-gray-800">Red Dress</h3>
      <p className="text-gray-500 mb-4">₹999</p>

      {added ? (
        <button className="bg-green-500 text-white px-6 py-3 rounded-lg font-semibold shadow">
          ✔ Added
        </button>
      ) : (
        <button
          onClick={handleAdd}
          className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-pink-600 to-red-500 text-white px-6 py-3 rounded-lg font-semibold shadow hover:from-pink-700 hover:to-red-600 transform hover:scale-105 transition"
        >
          <ShoppingCart size={20} /> Add to Cart
        </button>
      )}
    </div>
  );
}

// Main App
export default function App() {
  const [cartCount, setCartCount] = useState(0);
  const [toast, setToast] = useState("");

  const handleAddToCart = () => {
    setCartCount(cartCount + 1);
    setToast("Item added to cart 🎉");
    setTimeout(() => setToast(""), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar cartCount={cartCount} />

      <main className="p-8 grid md:grid-cols-3 gap-8">
        <ProductCard onAdd={handleAddToCart} />
        <ProductCard onAdd={handleAddToCart} />
        <ProductCard onAdd={handleAddToCart} />
      </main>

      {toast && <Toast message={toast} />}
    </div>
  );
}
