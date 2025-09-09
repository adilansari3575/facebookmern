import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { ShoppingCart } from "lucide-react";

export default function ProductDetails({ onAddToCart }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`https://fakestoreapi.com/products/${id}`);
        setProduct(res.data);
      } catch (error) {
        console.error("Error fetching product details:", error);
      }
    };

    fetchProduct();
  }, [id]);

  const convertToINR = (price) => `₹${(price * 83).toFixed(0)}`;

  if (!product) return <p className="text-center py-20">Loading...</p>;

  const handleAdd = () => {
    if (onAddToCart) onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="grid md:grid-cols-2 gap-10 items-center mt-15">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-96 object-contain rounded-lg shadow-lg"
        />
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-4">{product.title}</h1>
          <p className="text-gray-600 mb-4">{product.description}</p>
          <p className="text-2xl font-bold text-pink-600 mb-6">
            {convertToINR(product.price)}
          </p>

          {added ? (
            <button className="bg-green-500 text-white px-6 py-3 rounded-lg font-semibold shadow">
              ✔ Added
            </button>
          ) : (
            <button
              onClick={handleAdd}
              className="flex items-center gap-2 bg-pink-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-pink-600 transition"
            >
              <ShoppingCart size={20} /> Add to Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
