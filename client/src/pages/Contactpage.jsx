import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <header className="relative bg-gradient-to-r from-pink-500 to-red-500 text-white text-center py-20 mt-8">
        <h1 className="text-5xl font-extrabold mb-4">
          Stay connected with Little Wonder 🛍️
        </h1>
        <p className="text-lg max-w-2xl mx-auto">
          We’d love to hear from you! Whether you have a question, feedback, or
          just want to say hi, our team is here for you.
        </p>
      </header>

      {/* Contact Form + Info + Map */}
      <section className="max-w-7xl mx-auto px-6 py-12 grid lg:grid-cols-3 gap-12">
        {/* Contact Form */}
        <div className="bg-white shadow-lg rounded-xl p-8 lg:col-span-2">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Send us a message
          </h2>
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-pink-400 outline-none"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-pink-400 outline-none"
            />
            <textarea
              placeholder="Your Message"
              rows="5"
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-pink-400 outline-none"
            ></textarea>
            <button
              type="submit"
              className="bg-gradient-to-r from-pink-600 to-red-500 text-white px-6 py-3 rounded-lg font-bold shadow hover:from-pink-700 hover:to-red-600 transition"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Info + Map */}
        <div className="flex flex-col space-y-6">
          {/* Contact Info */}
          <div className="bg-white shadow-lg rounded-xl p-6 space-y-6">
            <div className="flex items-center gap-4">
              <MapPin className="text-pink-600" size={28} />
              <p className="text-gray-700">123 Footla Bazar, JhunJhunu, Rajasthan</p>
            </div>
            <div className="flex items-center gap-4">
              <Phone className="text-pink-600" size={28} />
              <p className="text-gray-700">+91 98765 43210</p>
            </div>
            <div className="flex items-center gap-4">
              <Mail className="text-pink-600" size={28} />
              <p className="text-gray-700">support@littlewonder.com</p>
            </div>
          </div>

          {/* Google Map inside Card */}
          <div className="bg-white shadow-lg rounded-xl overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d27053.067008094866!2d75.39191778476555!3d28.113039746477824!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2sin!4v1756636635227!5m2!1sen!2sin"
              width="100%"
              height="250"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
}
