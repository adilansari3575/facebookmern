import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { Tag } from "lucide-react";

export default function SalePage() {
  const [products, setProducts] = useState([]);
  const [visibleCount, setVisibleCount] = useState(8);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("https://fakestoreapi.com/products");
        const data = res.data;

        // Filter only fashion categories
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

  // Convert $ to INR (approx)
  const convertToINR = (price) => `₹${(price * 83).toFixed(0)}`;

  // Fake discount generator (10% – 50%)
  const getDiscountedPrice = (price) => {
    const discount = Math.floor(Math.random() * 30) + 10; // 10–40%
    const discounted = price - (price * discount) / 100;
    return { discounted, discount };
  };

  return (
    <div className="bg-gradient-to-r from-red-100 via-pink-100 to-orange-100 min-h-screen">
      {/* Hero Banner */}
      <header className="text-center py-16 bg-gradient-to-r from-pink-400 to-white-150 to-pink-300 text-white shadow-lg mt-10">
        <h1 className="text-6xl font-extrabold tracking-wide mb-4">
          Mega <span className="text-yellow-300">SALE</span> is Live 🎉
        </h1>
        <p className="text-lg max-w-2xl mx-auto mb-6">
          Grab your favorite fashion items with up to{" "}
          <span className="font-bold text-yellow-300">50% OFF</span>. Hurry,
          deals end soon!
        </p>
        <Link to="/shop">
          <button className="bg-pink-400 border-2 outline-none text-white-600 font-bold px-8 py-3 rounded-lg shadow hover:bg-gradient-to-r from-red-500 to-pink-600 text-white transition hover:scale-105">
            Explore All Deals
          </button>
        </Link>
      </header>

      {/* Sale Products Grid */}
      <section className="max-w-7xl mx-auto px-6 py-12 grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.slice(0, visibleCount).map((product) => {
          const { discounted, discount } = getDiscountedPrice(product.price);
          return (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-lg p-5 relative text-center transform transition duration-300 hover:scale-105 hover:shadow-2xl"
            >
              {/* Discount Badge */}
              <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                <Tag size={12} /> {discount}% OFF
              </span>

              <img
                src={product.image}
                alt={product.title}
                className="w-full h-48 object-contain rounded-md mb-4"
              />
              <h3 className="text-lg font-semibold text-gray-800 mb-2 truncate">
                {product.title}
              </h3>
              <p className="text-sm text-gray-500 mb-3 line-clamp-2">
                {product.description}
              </p>

              {/* Price Section */}
              <div className="mb-4">
                <p className="text-xl font-bold text-pink-600">
                  {convertToINR(discounted)}
                </p>
                <p className="text-sm line-through text-gray-400">
                  {convertToINR(product.price)}
                </p>
              </div>

              <button className="bg-gradient-to-r from-red-500 to-pink-600 text-white px-4 py-2 rounded-lg font-semibold hover:from-red-600 hover:to-pink-700 transition hover:scale-105">
                Grab Now
              </button>
            </div>
          );
        })}
      </section>

      {/* Show More / Show Less */}
      <div className="text-center mb-12">
        {visibleCount < products.length ? (
          <button
            onClick={() => setVisibleCount(visibleCount + 4)}
            className="bg-gradient-to-r from-red-500 to-pink-600 text-white px-6 py-2 rounded-lg font-bold shadowhover:from-red-600 hover:to-pink-700 transition hover:scale-105 mb-8" > 
            Show More
          </button>
        ) : (
          <button
            onClick={() => setVisibleCount(8)}
            className="bg-gradient-to-r from-red-500 to-pink-600 text-white px-6 py-2 rounded-lg font-bold shadowhover:from-red-600 hover:to-pink-700 transition hover:scale-105 mb-8"
          >
            Show Less
          </button>
        )}
      </div>
    </div>
  );
}
