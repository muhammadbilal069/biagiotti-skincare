import React from "react";
import aboutFacewash from "../assets/images/about-facewash.jpg"
import aboutSerum from "../assets/images/about-serum.jpg"

function AboutPreview() {
  const styles = {
    section: {
      padding: "90px 10%",
      textAlign: "center",
      backgroundColor: "#fffaf5",
      fontFamily: "'Cormorant Garamond', serif",
    },

    subtitle: {
      color: "#c8a27a",
      textTransform: "uppercase",
      letterSpacing: "3px",
      fontSize: "23px",
      fontWeight: "600",
      marginBottom: "10px",
    },

    heading: {
      fontSize: "3rem",
      fontWeight: "800",
      color: "#2D2D2D",
      marginBottom: "15px",
    },

    text: {
      maxWidth: "650px",
      margin: "0 auto 50px",
      fontSize: "1.1rem",
      color: "#666",
      lineHeight: "1.7",
    },

    highlight: {
      color: "#c8a27a",
      fontStyle: "italic",
      fontWeight: "600",
    },

    imageContainer: {
      display: "flex",
      justifyContent: "center",
      gap: "30px",
      flexWrap: "wrap",
    },

    card: {
      width: "380px",
      borderRadius: "15px",
      overflow: "hidden",
      // boxShadow: "0 15px 30px rgba(0,0,0,0.08)",
      backgroundColor: "#fff",
      transition: "0.4s",
      cursor: "pointer",
    },

    image: {
      width: "100%",
      height: "440px",
      objectFit: "cover",
    },

    // cardText: {
    //   padding: "15px",
    //   fontSize: "1rem",
    //   fontWeight: "600",
    //   color: "#333",
    // },
  };

  return (
    <section style={styles.section}>
      
      {/* Subtitle */}
      <div style={styles.subtitle}>About Our Skincare</div>

      {/* Heading */}
      <h2 style={styles.heading}>
        Pure Care for <span style={styles.highlight}>Facewash & Serum</span>
      </h2>

      {/* Text */}
      <p style={styles.text}>
        We believe in natural beauty. Our skincare range is carefully designed to
        cleanse your skin deeply with facewash and nourish it with powerful serum.
        Every drop is made to enhance your natural glow.
      </p>

      {/* Product Preview Cards */}
      <div style={styles.imageContainer}>
        
        {/* Facewash Card */}
        <div style={styles.card}>
          <img
            src={aboutFacewash}
            alt="Facewash"
            style={styles.image}
          />
          {/* <div style={styles.cardText}>Deep Clean Facewash</div> */}
        </div>

        {/* Serum Card */}
        <div style={styles.card}>
          <img
            src={aboutSerum}
            alt="Serum"
            style={styles.image}
          />
          {/* <div style={styles.cardText}>Radiance Boost Serum</div> */}
        </div>

      </div>
    </section>
  );
}

export default AboutPreview;