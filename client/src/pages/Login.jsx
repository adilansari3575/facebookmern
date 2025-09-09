import React, { useState } from "react";
import axios from "axios";

export default function EcommerceSignUp() {
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
    cpassword: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.cpassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      // ✅ Backend endpoint match kiya
      const res = await axios.post("http://localhost:8000/userRegister", formData);

      alert(res.data.msg || "Registration successful!");

      // Reset form
      setFormData({
        fullname: "",
        email: "",
        password: "",
        cpassword: "",
      });
    } catch (err) {
      console.error("Error during registration:", err.response?.data || err.message);
      alert(err.response?.data?.msg || "Something went wrong. Try again.");
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#fce5f2]">
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-bold text-center text-pink-600 mb-6">
          Create Account
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name */}
          <div>
            <input
              type="text"
              name="fullname"
              value={formData.fullname}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-400 outline-none"
              placeholder="Full Name"
              required
            />
          </div>

          {/* Email */}
          <div>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-400 outline-none"
              placeholder="Email Address"
              required
            />
          </div>

          {/* Password */}
          <div>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-400 outline-none"
              placeholder="Password"
              required
            />
          </div>

          {/* Confirm Password */}
          <div>
            <input
              type="password"
              name="cpassword"
              value={formData.cpassword}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-400 outline-none"
              placeholder="Confirm Password"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-pink-500 text-white py-3 rounded-lg font-semibold hover:bg-pink-600 transition transform hover:scale-[1.02]"
          >
            Register
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-4">
          Already have an account?{" "}
          <a href="/login" className="text-pink-500 font-semibold hover:underline">
            Login
          </a>
        </p>
      </div>
    </div>
  );
}
