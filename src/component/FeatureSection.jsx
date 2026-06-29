import React from "react";
import { FiTarget, FiSun, FiShield } from "react-icons/fi"; // Simple line icons

function FeaturesSection() {
  const styles = {
    section: {
      padding: "80px 10%",
      backgroundColor: "#fffaf5", // AboutPreview wala color taake flow bane
      display: "flex",
      justifyContent: "space-around",
      flexWrap: "wrap",
      gap: "40px",
    },
    featureBox: {
      textAlign: "center",
      maxWidth: "250px",
      fontFamily: "'Cormorant Garamond', serif",
    },
    icon: {
      fontSize: "40px",
      color: "#c8a27a", // Tera signature Gold color
      marginBottom: "20px",
    },
    title: {
      fontSize: "22px",
      fontWeight: "700",
      color: "#2D2D2D",
      marginBottom: "10px",
      textTransform: "uppercase",
      letterSpacing: "1px",
    },
    desc: {
      fontSize: "14px",
      color: "#777",
      lineHeight: "1.6",
    }
  };

  return (
    <section style={styles.section}>
      {/* Feature 1 */}
      <div style={styles.featureBox}>
        <FiSun style={styles.icon} />
        <h3 style={styles.title}>Natural Glow</h3>
        <p style={styles.desc}>Infused with organic botanical extracts to brighten your skin naturally.</p>
      </div>

      {/* Feature 2 */}
      <div style={styles.featureBox}>
        <FiTarget style={styles.icon} />
        <h3 style={styles.title}>Pure Quality</h3>
        <p style={styles.desc}>Every drop is dermatologically tested for the highest safety standards.</p>
      </div>

      {/* Feature 3 */}
      <div style={styles.featureBox}>
        <FiShield style={styles.icon} />
        <h3 style={styles.title}>Cruelty Free</h3>
        <p style={styles.desc}>We love nature as much as you do. Our products are 100% vegan.</p>
      </div>
    </section>
  );
}

export default FeaturesSection;