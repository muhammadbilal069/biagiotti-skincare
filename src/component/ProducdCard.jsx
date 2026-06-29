import React, { useState } from "react";
import { FiShoppingBag, FiHeart, FiEye } from "react-icons/fi";

function ProductCard({
  title,
  price,
  image,
  description,
  originalPrice,
  discount,
}) {

  const [hovered, setHovered] = useState(false);

  const styles = {

    card: {
      // width: "360px",
      width: "100%",
      maxWidth: "355px",
      backgroundColor: "#fff",
      borderRadius: "24px",
      overflow: "hidden",
      position: "relative",
      transition: "0.5s ease",
      boxShadow: hovered
        ? "0 25px 50px rgba(0,0,0,0.12)"
        : "0 10px 30px rgba(0,0,0,0.06)",
      transform: hovered
        ? "translateY(-10px)"
        : "translateY(0px)",
      cursor: "pointer",
      border: "1px solid rgba(0,0,0,0.05)",
    },

    /* IMAGE AREA */
    imageWrapper: {
      position: "relative",
      height: "340px",
      overflow: "hidden",
      backgroundColor: "#f8f4ef",
    },

    image: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      transition: "0.6s ease",
      transform: hovered
        ? "scale(1.06)"
        : "scale(1)",
    },

    /* DISCOUNT BADGE */
    badge: {
      position: "absolute",
      top: "18px",
      left: "18px",
      backgroundColor: "#1f1f1f",
      color: "#fff",
      padding: "7px 14px",
      borderRadius: "30px",
      fontSize: "11px",
      letterSpacing: "1px",
      zIndex: "5",
    },

    /* RIGHT ICONS */
    hoverActions: {
      position: "absolute",
      top: "18px",
      right: "18px",
      display: "flex",
      flexDirection: "column",
      gap: "12px",
      opacity: hovered ? "1" : "0",
      transform: hovered
        ? "translateY(0px)"
        : "translateY(-10px)",
      transition: "0.4s ease",
      zIndex: "5",
    },

    actionBtn: {
      width: "44px",
      height: "44px",
      borderRadius: "50%",
      border: "none",
      backgroundColor: "#fff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      fontSize: "18px",
      color: "#1f1f1f",
      transition: "0.3s ease",
      boxShadow: "0 8px 20px rgba(0,0,0,0.10)",
    },

    /* DARK OVERLAY */
    overlay: {
      position: "absolute",
      inset: "0",
      backgroundColor: hovered
        ? "rgba(0,0,0,0.12)"
        : "rgba(0,0,0,0)",
      transition: "0.5s ease",
    },

    addToCartBtn: {
      position: "absolute",
      bottom: "22px",
      left: "50%",

      transform: hovered
        ? "translateX(-50%) translateY(0px)"
        : "translateX(-50%) translateY(15px)",

      width: "82%",
      padding: "15px",

      backgroundColor: "rgba(255,255,255,0.15)",
      backdropFilter: "blur(10px)",

      border: "1px solid rgba(255,255,255,0.4)",

      color: "#fff",

      borderRadius: "0px",

      fontSize: "12px",
      letterSpacing: "2px",

      cursor: "pointer",

      opacity: hovered ? "1" : "0",

      transition: "0.5s ease",

      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "10px",
    },

    /* CONTENT */
    content: {
      padding: "24px",
      textAlign: "center",
    },

    category: {
      fontSize: "11px",
      letterSpacing: "2px",
      color: "#9b9b9b",
      marginBottom: "10px",
      textTransform: "uppercase",
    },

    title: {
      fontSize: "23px",
      fontFamily: "'Cormorant Garamond', serif",
      color: "#1f1f1f",
      marginBottom: "14px",
      fontWeight: "600",
    },

    priceSection: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      gap: "10px",
    },

    currentPrice: {
      fontSize: "22px",
      color: "#b68d65",
      fontWeight: "600",
    },

    originalPrice: {
      fontSize: "17px",
      color: "#999",
      textDecoration: "line-through",
    },

  };

  return (
    <div
      style={styles.card}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >

      {/* IMAGE SECTION */}
      <div style={styles.imageWrapper}>

        {/* DISCOUNT */}
        {discount && (
          <div style={styles.badge}>
            -{discount}%
          </div>
        )}

        {/* IMAGE */}
        <img
          src={image}
          alt={title}
          style={styles.image}
        />

        {/* OVERLAY */}
        <div style={styles.overlay}></div>

        {/* RIGHT ICONS */}
        <div style={styles.hoverActions}>

          <button style={styles.actionBtn}>
            <FiHeart />
          </button>

          <button style={styles.actionBtn}>
            <FiEye />
          </button>

        </div>

        {/* ADD TO CART */}
        <button style={styles.addToCartBtn}>
          <FiShoppingBag />
          ADD TO CART
        </button>

      </div>

      {/* CONTENT */}
      <div style={styles.content}>

        <div style={styles.category}>
          LUXURY SKINCARE
        </div>


        <h2 style={styles.title}>
          {title}
        </h2>

        <p style={{
          fontSize: "16px",
          color: "#777",
          marginTop: "8px",
          lineHeight: "1.5"
        }}>
          {description}
        </p>

        <div style={styles.priceSection}>

          <span style={styles.currentPrice}>
            ${price}
          </span>

          {originalPrice && (
            <span style={styles.originalPrice}>
              ${originalPrice}
            </span>
          )}

        </div>

      </div>

    </div>
  );
}

export default ProductCard;