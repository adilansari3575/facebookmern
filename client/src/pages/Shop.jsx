import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { WishlistContext } from "../context/WishlistContext";

export default function ShopPage() {
  const [products, setProducts] = useState([]);
  const { wishlist, toggleWishlist } = useContext(WishlistContext);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("https://fakestoreapi.com/products");
        const data = res.data;

        const fashionProducts = data.filter(
          (p) =>
            p.category.includes("clothing") ||
            p.category.includes("jewelery") ||
            p.category.includes("shoes") ||
            p.category.includes("watches")
        );

        setProducts(fashionProducts);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  const convertToINR = (price) => `₹${(price * 83).toFixed(0)}`;

  return (
    <div className="bg-gradient-to-r from-pink-100 to-pink-200 min-h-screen pt-32">
      <header className="text-center py-12 bg-pink-500 text-white shadow-md rounded-b-xl mx-6 md:mx-12 lg:mx-24 ">
        <h2 className="text-4xl md:text-5xl font-extrabold">
          <span className="text-yellow-300">Little</span>{" "}
          <span className="text-white">Wonder Shop All Products</span>
        </h2>
        <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto">
          Explore our exclusive collection of fashion, accessories, and trendy outfits. Style meets comfort!
        </p>
      </header>

      <section className="max-w-7xl mx-auto px-6 py-12 grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 transition-transform duration-300 relative"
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
                {convertToINR(product.price)}
              </p>
            </Link>

            <button
              onClick={() => toggleWishlist(product)}
              className={`absolute top-3 right-3 p-2 rounded-full shadow-lg transition transform hover:scale-110 ${
                wishlist.find((item) => item.id === product.id)
                  ? "bg-red-500 text-white"
                  : "bg-white text-pink-600"
              }`}
            >
              <Heart size={20} />
            </button>
          </div>
        ))}
      </section>
    </div>
  );
}
