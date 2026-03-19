import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/Navbar/Navbar";
import Header from "./components/Header/Header";
import HeaderUpcoming from "./components/Header/Header-Upcoming/Header-upcoming";
import HeaderOut from "./components/Header/Header-OUT/Header-out";
import HeaderCollective from "./components/Header/Header-Collective/Header-collective";
import HeaderReview from "./components/Header/Header-Review/Header-review";
import FindUs from "./components/Header/Header-Findus/FindUs";
import RecentlyViewedSection from "./components/Header/Header-Recently/Header-recently";
import Footer from "./components/Footer/Footer";

// Pages
import GenrePageWrapper from "./data/GenreTypes";
import ProductDetailPage from "./components/ProductDetailPage/ProductDetailPage";
import Cart from "./components/Cart/Cart";
import ContactPage from "./components/Footer/Footer Options/Contact/Contact";

// Home Page Component
const HomePage = () => (
  <>
    <Header />
    <HeaderUpcoming />
    <HeaderOut />
    <HeaderCollective />
    <HeaderReview />
    <FindUs />
    <RecentlyViewedSection />
    <Footer />
  </>
);

// Contact Page with Footer
const ContactPageWithFooter = () => (
  <>
    <ContactPage />
    <Footer />
  </>
);

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Add item to cart or increase quantity
  const addToCart = (item) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find(
        (cartItem) => cartItem.id === item.id
      );
      if (existingItem) {
        return prevItems.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      } else {
        return [...prevItems, { ...item, quantity: 1 }];
      }
    });
  };

  // Update quantity
  const updateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      removeItem(id);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  // Remove item
  const removeItem = (id) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  // Cart open/close
  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  return (
    <Router>
      <div className="app">
        {/* Navbar only needs cartItems and openCart */}
        <Navbar 
          cartItems={cartItems} 
          openCart={openCart}
        />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/contact" element={<ContactPageWithFooter />} />
          <Route
            path="/genre/:genreSlug"
            element={
              <GenrePageWrapper addToCart={addToCart} cartItems={cartItems} />
            }
          />
          <Route
            path="/product/:genreSlug/:id"
            element={
              <ProductDetailPage addToCart={addToCart} cartItems={cartItems} />
            }
          />
        </Routes>

        <Cart
          isOpen={isCartOpen}
          onClose={closeCart}
          cartItems={cartItems}
          updateQuantity={updateQuantity}
          removeItem={removeItem}
        />
      </div>
    </Router>
  );
}

export default App;