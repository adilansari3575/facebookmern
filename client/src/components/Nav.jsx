import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  ShoppingCart,
  Heart,
  User,
  Menu,
  X,
  Search,
  Sun,
  Moon,
} from "lucide-react";

const dummyProducts = [
  "Red Dress",
  "Blue Shirt",
  "Black Shoes",
  "Gold Watch",
  "Sunglasses",
  "Leather Bag",
  "Casual T-Shirt",
  "Winter Jacket",
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [search, setSearch] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistItems, setWishlistItems] = useState([]); // ✅ wishlist state
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  const filteredSuggestions = dummyProducts.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddToCart = (product) => {
    setCartItems([...cartItems, product]);
    setCartCount(cartCount + 1);
  };

  const wishlistCount = wishlistItems.length; // ✅ dynamic wishlist count

  return (
    <>
      <nav
        className={`${
          dark ? "bg-gray-900 text-white" : "bg-pink-500 text-white"
        } shadow-md fixed w-full top-0 left-0 z-50 transition-colors duration-500`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-16">
          {/* Logo */}
          <div className="absolute left-0 hover:scale-109">
            <Link to="/" className="space-x-2">
              <img
                src="/logo.png"
                alt="Little Wonder Logo"
                className="h-35 md:h-24 w-45 object-contain cursor-pointer drop-shadow-lg"
              />
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6 font-medium ml-30">
            {["/", "/shop", "/sale", "/about", "/contact"].map((path, i) => {
              const names = ["Home", "Shop", "Sale", "About", "Contact"];
              return (
                <NavLink
                  key={i}
                  to={path}
                  className={({ isActive }) =>
                    `transition hover:text-gray-100 ${
                      isActive ? "border-b-2 border-white" : ""
                    }`
                  }
                >
                  {names[i]}
                </NavLink>
              );
            })}
          </div>

          {/* Search */}
          <div className="hidden md:flex relative items-center ml-6">
            <Search className="w-5 h-5 absolute left-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
              className="pl-10 pr-3 py-2 w-80 rounded-full border-2 border-white text-gray-800 bg-gray-50 placeholder-gray-400 focus:outline-none focus:border-white hover:shadow-md transition-all duration-300"
            />
            {showSuggestions && search && (
              <div className="absolute top-12 w-full bg-white text-gray-800 rounded-lg shadow-lg max-h-48 overflow-y-auto z-50">
                {filteredSuggestions.length ? (
                  filteredSuggestions.map((item, index) => (
                    <div
                      key={index}
                      className="px-4 py-2 hover:bg-pink-100 cursor-pointer"
                      onMouseDown={() => setSearch(item)}
                    >
                      {item}
                    </div>
                  ))
                ) : (
                  <div className="px-4 py-2 text-gray-400">
                    No results found
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Icons & Login/Register */}
          <div className="flex items-center space-x-4 md:space-x-6 ml-auto">
            {/* Dark/Light toggle */}
            <button
              onClick={() => setDark(!dark)}
              className="transition-transform hover:scale-110"
            >
              {dark ? (
                <Sun className="w-5 h-5 text-yellow-400" />
              ) : (
                <Moon className="w-5 h-5 text-white" />
              )}
            </button>

            {/* ✅ Wishlist Icon */}
            <Link
              to="/wishlist"
              className="relative hover:scale-110 transition-transform duration-200"
            >
              <Heart className="w-6 h-6 hover:text-red-600 transition-colors" />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs px-1.5 rounded-full shadow-md">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart Icon */}
            <Link
              className="relative hover:scale-110 transition-transform"
              onClick={() => setCartOpen(!cartOpen)}
            >
              <ShoppingCart className="w-5 h-5 hover:text-gray-100" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-xs px-1 rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Login/Register Buttons */}
            <div className="hidden md:flex space-x-2 ml-4">
              <Link
                to="/login"
                className="px-4 py-1 bg-white text-pink-600 rounded-full font-semibold hover:bg-gray-100 transition"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-4 py-1 bg-white text-pink-600 rounded-full font-semibold hover:bg-gray-100 transition"
              >
                Register
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button className="md:hidden" onClick={() => setOpen(!open)}>
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div
            className={`${
              dark ? "bg-gray-800" : "bg-pink-400"
            } md:hidden px-6 py-4 space-y-4 transition-all duration-500`}
          >
            {["/", "/shop", "/sale", "/about", "/contact"].map((path, i) => {
              const names = ["Home", "Shop", "Sale", "About", "Contact"];
              return (
                <NavLink key={i} to={path} className="block">
                  {names[i]}
                </NavLink>
              );
            })}
            <div className="flex space-x-2 mt-4">
              <Link
                to="/login"
                className="px-4 py-1 bg-white text-pink-600 rounded-full font-semibold hover:bg-gray-100 transition"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-4 py-1 bg-white text-pink-600 rounded-full font-semibold hover:bg-gray-100 transition"
              >
                Register
              </Link>
            </div>
            <div className="relative mt-2">
              <Search className="w-5 h-5 absolute left-3 text-gray-600" />
              <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 pr-3 py-2 rounded-lg w-full border-2 border-white text-gray-800 bg-gray-50 placeholder-gray-400 focus:outline-none hover:shadow-md transition-shadow duration-300"
              />
            </div>
          </div>
        )}
      </nav>

      {/* Mini Cart Drawer */}
      {cartOpen && (
        <div className="fixed top-0 right-0 w-80 h-full bg-white shadow-lg p-4 z-50 transition-transform transform translate-x-0">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold">Your Cart</h2>
            <button onClick={() => setCartOpen(false)}>X</button>
          </div>
          {cartItems.length === 0 ? (
            <p className="text-gray-500">Cart is empty</p>
          ) : (
            <div className="space-y-3">
              {cartItems.map((item, i) => (
                <div
                  key={i}
                  className="flex justify-between items-center border-b pb-2"
                >
                  <span>{item}</span>
                  <button
                    className="text-red-500"
                    onClick={() => {
                      setCartItems(cartItems.filter((_, idx) => idx !== i));
                      setCartCount(cartCount - 1);
                    }}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
}
