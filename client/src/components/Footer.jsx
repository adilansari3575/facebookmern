import React from "react";
import { Facebook, Twitter, Instagram, Linkedin, Mail } from "lucide-react";
import { Link } from "react-router-dom";


export default function FooterWithInsta() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20 pt-12">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12">
        {/* About Section */}
        <div>   
          <h2 className="text-2xl font-bold text-white mb-4">  <span className="text-yellow-300">Little</span>{" "} Wonder Store</h2>
          <p className="text-gray-400 mb-4">
            Discover your style with us. Trendy outfits, accessories & more with 
            unbeatable offers. Stay connected, stay fabulous! ✨
          </p>
          <div className="flex gap-4 mb-6">
            <a href="https://www.facebook.com/" className="hover:text-pink-500 transition-colors">
              <Facebook size={24} />
            </a>
            <a href="https://www.instagram.com/" className="hover:text-pink-500 transition-colors">
              <Instagram size={24} />
            </a>
            <a href="https://www.twitter.com/" className="hover:text-pink-500 transition-colors">
              <Twitter size={24} />
            </a>
            <a href="https://www.linkedin.com/" className="hover:text-pink-500 transition-colors">
              <Linkedin size={24} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-bold text-white mb-4">Quick Links</h2>
          <ul className="space-y-2">
            <li>
              <Link to="/" className="hover:text-pink-500 transition-colors">Home</Link>
            </li>
            <li>
              <Link to="/shop" className="hover:text-pink-500 transition-colors">Shop</Link>
            </li>
            <li>
              <Link to="/sale" className="hover:text-pink-500 transition-colors">Sale</Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-pink-500 transition-colors">About</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-pink-500 transition-colors">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div>
          <h2 className="text-xl font-bold text-white mb-4">Stay Updated</h2>
          <p className="text-gray-400 mb-4">
            Subscribe to our newsletter for the latest deals and trends.
          </p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-3 py-2 rounded-l-lg outline-none border border-gray-700 focus:border-pink-500 transition-colors"
            />
            <button className="bg-pink-500 text-white px-4 rounded-r-lg hover:bg-pink-600 transition-colors flex items-center gap-2">
              <Mail size={18} /> Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="border-t border-gray-800 mt-12 pt-4 text-center text-gray-500 text-sm pb-5">
        &copy; 2025 <span className="font-bold text-white">  <span className="text-yellow-300">Little</span>{" "} Wonder Store</span>.
        All rights reserved. Made with ❤️ for fashion lovers.
      </div>
    </footer>
  );
}
