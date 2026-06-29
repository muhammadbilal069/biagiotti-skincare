import React from 'react';
import '../App.css'; // Path sahi check kar lijiyega agar ye folder se baahir hai to '../App.css' hoga
import Footer from '../component/Footer';
import ProductCard from '../component/ProducdCard';
import products from '../utlis/product';

function AllProduct() {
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
      {/* --- HEADING SECTION START --- */}
      <div style={headerStyle}>
        <span style={subtitleStyle}>Advanced Skin Formulations</span>
        <h2 style={titleStyle}>
          Our <span style={highlightStyle}>Active</span> Essentials
        </h2>
        <p style={paraStyle}>
          A meticulously curated collection of high-performance face washes and advanced cellular serums.
           Engineered with pure botanical extracts and clinical-grade actives to deep-cleanse your pores and accelerate skin matrix repair.
        </p>
      </div>
      {/* --- HEADING SECTION END --- */}

      <div style={gridStyle}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            title={product.title}
            description={product.description}
            price={product.price}
            image={product.image}
            originalPrice={product.originalPrice}
            discount={product.discount}
          />
        ))}
      </div>
      <Footer />
    </div>
  );
}

export default AllProduct;