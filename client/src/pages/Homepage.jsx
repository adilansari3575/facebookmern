import { ShoppingCart } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Navigation, Autoplay } from "swiper/modules";

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [visibleCount, setVisibleCount] = useState(8);
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState("");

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

  const handleAddToCart = (product) => {
    setCartItems([...cartItems, product]);
    setToast(`${product.title} added to cart 🎉`);
    setTimeout(() => setToast(""), 2000);
    setCartOpen(true);
  };

  const handleRemove = (index) => {
    const newCart = [...cartItems];
    newCart.splice(index, 1);
    setCartItems(newCart);
  };

  return (
    <div className="bg-gradient-to-r from-pink-200 to-pink-300 min-h-screen pt-12">
      {/* Hero Swiper Section */}
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        loop={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="w-full h-[400px] md:h-[450px] lg:h-[500px]"
      >
        {/* Slide 1 */}
        <SwiperSlide>
          <div className="relative w-full h-full overflow-hidden rounded-tr-[80px] rounded-bl-[80px] shadow-2xl transform hover:scale-105 transition duration-500">
            <img
              className="h-full w-full object-cover mt-3"
              src="https://fiverr-res.cloudinary.com/images/q_auto,f_auto/gigs/259205077/original/dcc468d4407ea63d3b83c2792b7381be4342f33a/do-typography-t-shirt-and-custom-bulk-t-shirt-designs.png"
              alt="Slide 1"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent flex flex-col justify-center px-10 lg:px-20">
              <h2 className="text-4xl md:text-5xl font-extrabold text-white drop-shadow mb-4">
                Streetwear Vibes
              </h2>
              <p className="text-lg md:text-xl text-gray-200 max-w-lg mb-6">
                Discover the trendiest tees designed for your comfort and style.
              </p>
              <Link to="/shop">
                <button className="px-8 py-3 bg-pink-500 text-white font-bold shadow-lg rounded-tr-[40px] rounded-bl-[40px] hover:bg-pink-600 transition transform hover:scale-105">
                  Shop Now
                </button>
              </Link>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 2 */}
        <SwiperSlide>
          <div className="relative w-full h-full overflow-hidden rounded-tr-[80px] rounded-bl-[80px] shadow-2xl transform hover:scale-105 transition duration-500">
            <img
              className="h-full w-full object-cover mt-3"
              src="https://cdnb.artstation.com/p/assets/images/images/019/250/843/large/ali-nouman-pocket-t-shirt-add-banner.jpg?1562679888"
              alt="Slide 2"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent flex flex-col justify-center px-10 lg:px-20">
              <h2 className="text-4xl md:text-5xl font-extrabold text-white drop-shadow mb-4">
                Summer Collection
              </h2>
              <p className="text-lg md:text-xl text-gray-200 max-w-lg mb-6">
                Stylish tees and accessories to beat the heat with elegance.
              </p>
              <Link to="/shop">
                <button className="px-8 py-3 bg-pink-500 text-white font-bold shadow-lg rounded-tr-[40px] rounded-bl-[40px] hover:bg-pink-600 transition transform hover:scale-105">
                  Explore Now
                </button>
              </Link>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 3 */}
        <SwiperSlide>
          <div className="relative w-full h-full overflow-hidden rounded-tr-[80px] rounded-bl-[80px] shadow-2xl transform hover:scale-105 transition duration-500">
            <div className="flex flex-col items-center justify-center h-full bg-gradient-to-r from-blue-400 to-blue-600 text-white text-center mt-3">
              <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
                Exclusive Deals
              </h2>
              <p className="text-lg mb-6 max-w-xl mx-auto">
                Save big on seasonal collections.
              </p>
              <Link to="/shop">
                <button className="bg-white text-blue-600 font-bold px-6 py-3 rounded-tr-[40px] rounded-bl-[40px] shadow hover:bg-gray-100 transition hover:scale-105">
                  Grab Now
                </button>
              </Link>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>

      {/* Products Grid */}
      <section className="max-w-7xl mx-auto px-6 py-12 grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.slice(0, visibleCount).map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-lg p-5 text-center transform transition duration-300 hover:scale-105 hover:shadow-2xl"
          >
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
            <p className="text-xl font-bold text-pink-600 mb-4">
              {convertToINR(product.price)}
            </p>
            <button
              onClick={() => handleAddToCart(product)}
              className="flex items-center justify-center gap-2 w-full bg-pink-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-pink-600 transform hover:scale-105 transition"
            >
              <ShoppingCart size={18} /> Add to Cart
            </button>
          </div>
        ))}
      </section>

      {/* Show More / Show Less */}
      <div className="text-center mb-12">
        {visibleCount < products.length ? (
          <button
            onClick={() => setVisibleCount(visibleCount + 4)}
            className="bg-pink-500 text-white px-6 py-2 rounded-lg font-bold shadow hover:bg-pink-600 transition mb-8"
          >
            Show More
          </button>
        ) : (
          <button
            onClick={() => setVisibleCount(8)}
            className="bg-gray-500 text-white px-6 py-2 rounded-lg font-bold shadow hover:bg-pink-600 transition mb-8"
          >
            Show Less
          </button>
        )}
      </div>

      {/* Mini Cart Drawer */}
      {cartOpen && (
        <div className="fixed top-0 right-0 w-80 h-full bg-white shadow-lg p-4 z-50 transition-transform transform translate-x-0">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold">Your Cart ({cartItems.length})</h2>
            <button onClick={() => setCartOpen(false)} className="text-red-500 font-bold">
              ✕
            </button>
          </div>
          {cartItems.length === 0 ? (
            <p className="text-gray-500">Cart is empty</p>
          ) : (
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {cartItems.map((item, i) => (
                <div
                  key={i}
                  className="flex justify-between items-center border-b pb-2"
                >
                  <span className="truncate max-w-[60%]">{item.title}</span>
                  <button
                    className="text-red-500 text-sm"
                    onClick={() => handleRemove(i)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-5 right-5 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg animate-bounce">
          {toast}
        </div>
      )}
    </div>
  );
}
