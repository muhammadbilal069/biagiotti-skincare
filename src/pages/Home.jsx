import React from 'react';
import '../App.css'; // Path sahi check kar lijiyega agar ye folder se baahir hai to '../App.css' hoga
import AboutPreview from '../component/AboutPreview';
import FeaturesSection from '../component/FeatureSection';
import Footer from '../component/Footer';
import Hero from '../component/Hero';
import Navbar from '../component/Navbar';
import ProductCard from '../component/ProducdCard';
import TopBar from '../component/TopBar';
import products from '../utlis/product';

function Home() {
  const gridStyle = {
    display: "flex",
    flexWrap: "wrap",
    gap: "30px",
    justifyContent: "center",
    padding: "40px 20px",
    maxWidth: "1200px",
    margin: "0 auto"
  };

  const headerStyle = {
    textAlign: "center",
    marginTop: "90px",
    marginBottom: "50px",
    padding: "0 20px",
    fontFamily: "'Cormorant Garamond', serif",
  };

  const subtitleStyle = {
    color: "#c8a27a",
    textTransform: "uppercase",
    letterSpacing: "3px",
    fontSize: "18px",
    fontWeight: "600",
    marginBottom: "10px",
    display: "block"
  };

  const titleStyle = {
    fontSize: "3rem",
    fontWeight: "800",
    color: "#2D2D2D",
    marginBottom: "15px",
    letterSpacing: "1px"
  };

  const highlightStyle = {
    color: "#c8a27a",
    fontStyle: "italic",
    fontWeight: "600",
  };

  const paraStyle = {
    fontSize: "1.1rem",
    color: "#666",
    maxWidth: "650px",
    margin: "0 auto",
    lineHeight: "1.7",
  };

  return (
    <div>
      <Hero />
      <AboutPreview />

      {/* --- HEADING SECTION START --- */}
      <div style={headerStyle}>
        <span style={subtitleStyle}>Our Collection</span>
        <h2 style={titleStyle}>
          Our <span style={highlightStyle}>Signature</span> Collection
        </h2>
        <p style={paraStyle}>
          Discover our hand-picked selection of premium skincare essentials, 
          crafted with natural ingredients to give your skin the glow it deserves.
        </p>
      </div>
      {/* --- HEADING SECTION END --- */}

      <div style={gridStyle}>
        {products.slice(0, 3).map((product) => (
          <ProductCard
            key={product.id}
            title={product.title}
            price={product.price}
            image={product.image}
            originalPrice={product.originalPrice}
            discount={product.discount}
          />
        ))}
      </div>
      <FeaturesSection />
      <Footer />
    </div>
  );
}

export default Home;