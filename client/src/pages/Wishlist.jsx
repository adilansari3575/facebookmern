import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { WishlistContext } from "../context/WishlistContext";

export default function Wishlist() {
  const { wishlist, toggleWishlist } = useContext(WishlistContext);

  if (wishlist.length === 0)
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-pink-100 to-pink-200 pt-32">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          Your Wishlist is empty 😢
        </h2>
        <Link
          to="/shop"
          className="bg-pink-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-pink-600 transition"
        >
          Browse Products
        </Link>
      </div>
    );

  return (
    <div className="bg-gradient-to-r from-pink-100 to-pink-200 min-h-screen pt-32">
      <header className="text-center py-12 bg-pink-500 text-white shadow-md rounded-b-xl mx-6 md:mx-12 lg:mx-24">
        <h2 className="text-4xl md:text-5xl font-extrabold">
          <span className="text-yellow-300">My</span>{" "}
          <span className="text-white">Wishlist</span>
        </h2>
        <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto">
          Here are all the products you have added to your wishlist. Click the heart to remove any item.
        </p>
      </header>

      <section className="max-w-7xl mx-auto px-6 py-12 grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {wishlist.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-lg p-6 text-center relative hover:scale-105 transition-transform duration-300"
          >
            <Link to={`/product/${product.id}`}>
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-48 object-contain rounded-md mb-4"
              />
              <h3 className="text-lg font-semibold text-gray-800 mb-2 truncate">
                {product.title}
              </h3>
              <p className="text-xl font-bold text-pink-600">
                ₹{(product.price * 83).toFixed(0)}
              </p>
            </Link>

            <button
              onClick={() => toggleWishlist(product)}
              className="absolute top-3 right-3 p-2 rounded-full bg-red-500 text-white shadow-lg transition transform hover:scale-110"
            >
              <Heart size={20} />
            </button>
          </div>
        ))}
      </section>
    </div>
  );
}
