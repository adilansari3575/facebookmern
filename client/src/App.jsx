import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import Navbar from "./components/Nav";
import Approuter from "./pages/Approuter";
import FooterWithInsta from "./components/Footer";
import { WishlistProvider } from "./context/WishlistContext";

const App = () => {
  return (
    <Router>
      <WishlistProvider>
        <Navbar />
        <Approuter />
        <FooterWithInsta />
      </WishlistProvider>
    </Router>
  );
};

export default App;
