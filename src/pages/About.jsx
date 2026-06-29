import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import TopBar from '../component/TopBar';
import Navbar from '../component/Navbar';
import Footer from '../component/Footer';
import about from '../assets/images/about-img.jpg'
function About() {
  // Animation states for micro-interactions
  const [hoveredCard, setHoveredCard] = useState(null);
  const [hoveredBadge, setHoveredBadge] = useState(null);
  const [hoveredProcess, setHoveredProcess] = useState(null);
  const [isBtnHovered, setIsBtnHovered] = useState(false);

  const styles = {
    container: {
      fontFamily: "'Cormorant Garamond', serif",
      backgroundColor: "#fff",
      color: "#1a1a1a",
      overflowX: "hidden",
    },

    /* --- HERO LUXURY BANNER WITH ZOOM EFFECT --- */
    heroBanner: {
      position: "relative",
      height: "500px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
      backgroundColor: "#000",
    },
    heroBg: {
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      backgroundImage: "url('https://images.unsplash.com/photo-1608248597481-496100c8c836?auto=format&fit=crop&w=1600&q=80')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      opacity: "0.55",
      animation: "vibeZoom 25s infinite alternate",
    },
    heroOverlayText: {
      position: "relative",
      zIndex: 2,
      textAlign: "center",
      color: "#fff",
      padding: "0 20px",
    },
    heroSubtitle: {
      color: "#c8a27a",
      textTransform: "uppercase",
      letterSpacing: "6px",
      fontSize: "16px",
      fontWeight: "800",
      marginBottom: "15px",
      display: "block",
    },
    heroTitle: {
      fontSize: "4rem",
      fontWeight: "400",
      margin: "0",
      letterSpacing: "3px",
      fontStyle: "italic",
    },

    /* --- SECTION CONFIGS --- */
    sectionWrapper: {
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "120px 20px",
    },
    sectionWrapperAlt: {
      backgroundColor: "#faf7f2",
      padding: "120px 20px",
    },
    tagline: {
      color: "#c8a27a",
      fontSize: "14px",
      letterSpacing: "4px",
      textTransform: "uppercase",
      fontWeight: "600",
      display: "block",
      marginBottom: "15px",
    },
    mainHeading: {
      fontSize: "3.2rem",
      lineHeight: "1.15",
      fontWeight: "700",
      color: "#1a1a1a",
      marginBottom: "30px",
      letterSpacing: "-0.5px",
    },
    centerHeader: {
      textAlign: "center",
      marginBottom: "70px",
    },
    goldLine: {
      width: "60px",
      height: "2px",
      backgroundColor: "#c8a27a",
      marginBottom: "35px",
    },
    bodyText: {
      fontSize: "1.15rem",
      color: "#4a4a4a",
      lineHeight: "1.9",
      marginBottom: "25px",
    },

    /* --- OUR STORY SPLIT GRID --- */
    storyGrid: {
      display: "flex",
      flexWrap: "wrap",
      gap: "70px",
      alignItems: "center",
    },
    storyLeft: {
      flex: "1 1 550px",
    },
    storyHighlightBlock: {
      fontSize: "1.3rem",
      fontStyle: "italic",
      color: "#c8a27a",
      borderLeft: "3px solid #c8a27a",
      paddingLeft: "25px",
      margin: "35px 0",
      lineHeight: "1.7",
    },
    storyRight: {
      flex: "1 1 450px",
    },
    mainImgBox: {
      width: "100%",
      height: "580px",
      backgroundImage: `url(${about})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      borderRadius: "2px",
      boxShadow: "25px 25px 0px #faf7f2",
    },

    /* --- PHILOSOPHY CARDS --- */
    valuesGrid: {
      display: "flex",
      flexWrap: "wrap",
      gap: "35px",
      justifyContent: "center",
    },
    valueCard: (isHovered) => ({
      backgroundColor: "#fff",
      padding: "60px 45px",
      flex: "1 1 300px",
      maxWidth: "360px",
      textAlign: "center",
      boxShadow: isHovered ? "0 25px 50px rgba(200, 162, 122, 0.18)" : "0 5px 25px rgba(0,0,0,0.02)",
      border: isHovered ? "1px solid #c8a27a" : "1px solid transparent",
      transform: isHovered ? "translateY(-15px)" : "translateY(0)",
      transition: "all 0.4s cubic-bezier(0.25, 1, 0.5, 1)",
      borderRadius: "2px",
    }),
    valueIcon: {
      fontSize: "2.8rem",
      color: "#c8a27a",
      marginBottom: "25px",
      display: "inline-block",
    },
    valueTitle: {
      fontSize: "1.6rem",
      fontWeight: "600",
      marginBottom: "15px",
      letterSpacing: "0.5px",
    },

    /* --- NEW SECTION: THE SCIENTIFIC APPROACH --- */
    processGrid: {
      display: "flex",
      flexWrap: "wrap",
      gap: "30px",
      marginTop: "50px",
    },
    processCard: (isHovered) => ({
      flex: "1 1 250px",
      padding: "30px",
      backgroundColor: isHovered ? "#1a1a1a" : "transparent",
      color: isHovered ? "#fff" : "#1a1a1a",
      borderBottom: "2px solid #c8a27a",
      transition: "all 0.3s ease",
    }),
    processNumber: {
      fontSize: "2.5rem",
      fontWeight: "300",
      color: "#c8a27a",
      display: "block",
      marginBottom: "10px",
    },

    /* --- FORMULATIONS BADGES --- */
    badgeGrid: {
      display: "flex",
      flexWrap: "wrap",
      gap: "20px",
      justifyContent: "center",
      marginTop: "50px",
    },
    badge: (isHovered) => ({
      border: isHovered ? "1px solid #c8a27a" : "1px solid #e0e0e0",
      padding: "18px 45px",
      fontSize: "1.2rem",
      borderRadius: "50px",
      letterSpacing: "1px",
      color: isHovered ? "#fff" : "#2d2d2d",
      backgroundColor: isHovered ? "#c8a27a" : "#fff",
      transform: isHovered ? "scale(1.06)" : "scale(1)",
      boxShadow: isHovered ? "0 12px 25px rgba(200, 162, 122, 0.25)" : "none",
      transition: "all 0.3s ease",
      cursor: "pointer",
    }),

    /* --- NEW SECTION: THE DAILY SKIN RITUAL --- */
    ritualContainer: {
      display: "flex",
      flexWrap: "wrap",
      gap: "50px",
      alignItems: "stretch",
      marginTop: "60px",
    },
    ritualStep: {
      flex: "1 1 450px",
      backgroundColor: "#faf7f2",
      padding: "50px 40px",
      borderRadius: "4px",
      borderLeft: "4px solid #c8a27a",
    },

    /* --- PREMIUM PROMISE BANNER --- */
    promiseWrapper: {
      position: "relative",
      backgroundColor: "#111111",
      color: "#fff",
      textAlign: "center",
      padding: "130px 20px",
      overflow: "hidden",
    },
    promiseTitle: {
      fontSize: "3.2rem",
      fontStyle: "italic",
      fontWeight: "400",
      marginBottom: "25px",
      letterSpacing: "1px",
    },
    promiseText: {
      maxWidth: "680px",
      margin: "0 auto 45px auto",
      fontSize: "1.25rem",
      color: "#b5b5b5",
      lineHeight: "1.8",
    },
    ctaBtn: {
      display: "inline-block",
      backgroundColor: isBtnHovered ? "#fff" : "#c8a27a",
      color: isBtnHovered ? "#111" : "#fff",
      textDecoration: "none",
      padding: "16px 50px",
      fontSize: "13px",
      letterSpacing: "3px",
      textTransform: "uppercase",
      fontWeight: "600",
      border: "1px solid #c8a27a",
      transform: isBtnHovered ? "translateY(-4px)" : "translateY(0)",
      boxShadow: isBtnHovered ? "0 15px 30px rgba(255,255,255,0.08)" : "none",
      transition: "all 0.4s ease",
    }
  };

  return (
    <div style={styles.container}>
      <style>{`
        @keyframes vibeZoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.12); }
        }
      `}</style>

      {/* --- 1. HERO BANNER --- */}
      <div style={styles.heroBanner}>
        <div style={styles.heroBg}></div>
        <div style={styles.heroOverlayText}>
          <span style={styles.heroSubtitle}>Gentle Skincare for Daily Use</span>
          <h1 style={styles.heroTitle}>Healthy Skin Starts With Simple Care</h1>
        </div>
      </div>

      {/* --- 2. OUR STORY (STRONG ENGLISH CONTENT) --- */}
      <div style={styles.sectionWrapper}>
        <div style={styles.storyGrid}>

          <div style={styles.storyLeft}>
            <span style={styles.tagline}>Our Heritage</span>
            <h2 style={styles.mainHeading}>
              Skincare that fits into real life, not complicated routines.
            </h2>
            <div style={styles.goldLine}></div>

            <p style={styles.bodyText}>
              We i created Stepora to make skincare simple, safe, and effective for everyday use. No over-complicated steps, no confusing ingredients.
            </p>

            <p style={styles.storyHighlightBlock}>
              "Skincare shouldn’t layer down problems. It must dissolve pollutants on the surface and reconstruct the protective matrix underneath."
            </p>

            <p style={styles.bodyText}>
              Every formulation we produce represents a precise, balanced marriage of clinical-grade active ingredients and potent botanical fractions. Rather than focusing on industrial mass production, we cultivate fresh, artisanal micro-batches. This guarantees maximum active lifecycle efficiency, bringing dermatological boutique treatment directly to your vanity.
            </p>
          </div>

          <div style={styles.storyRight}>
            <div style={styles.mainImgBox}></div>
          </div>

        </div>
      </div>

      {/* --- 3. PHILOSOPHY & VALUES --- */}
      <div style={styles.sectionWrapperAlt}>
        <div style={styles.centerHeader}>
          <span style={styles.tagline}>Unwavering Standards</span>
          <h2 style={styles.mainHeading} style={{ fontSize: "2.8rem", marginTop: "10px", textAlign: "center" }}>Our Pillars of Integrity</h2>
        </div>

        <div style={styles.valuesGrid}>
          <div
            style={styles.valueCard(hoveredCard === 1)}
            onMouseEnter={() => setHoveredCard(1)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <div style={styles.valueIcon}>🧴</div>
            <h3 style={styles.valueTitle}>Gentle Formulas</h3>
            <p style={styles.bodyText} style={{ fontSize: "1rem", color: "#666", textAlign: "center" }}>Designed for daily use — effective skincare that doesn’t irritate your skin.</p>
          </div>

          <div
            style={styles.valueCard(hoveredCard === 2)}
            onMouseEnter={() => setHoveredCard(2)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <div style={styles.valueIcon}>🐾</div>
            <h3 style={styles.valueTitle}>Cruelty Free</h3>
            <p style={styles.bodyText} style={{ fontSize: "1rem", color: "#666", textAlign: "center" }}>We never test on animals. Our skincare is ethical and responsibly made.</p>
          </div>

          <div
            style={styles.valueCard(hoveredCard === 3)}
            onMouseEnter={() => setHoveredCard(3)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <div style={styles.valueIcon}>💧</div>
            <h3 style={styles.valueTitle}>Sulfate-Free Cleansing</h3>
            <p style={styles.bodyText} style={{ fontSize: "1rem", color: "#666", textAlign: "center" }}>No sulfates, parabens, or harsh chemicals — just safe ingredients for healthy skin.</p>
          </div>
        </div>
      </div>

      {/* --- 4. NEW SECTION: THE SCIENTIFIC LABORATORY APPROACH --- */}
      <div style={styles.sectionWrapper}>
        <span style={styles.tagline}>The Method</span>
        <h2 style={styles.mainHeading}>From Formulation to Flask</h2>
        <p style={styles.bodyText}>We enforce a rigid four-stage laboratory process to ensure our products deliver maximum stability and biological compatibility.</p>

        <div style={styles.processGrid}>
          {[
            { step: "01", title: "Understand Skin", desc: "We study real skin concerns like acne, dryness, and oil balance." },
            { step: "02", title: "Safe Formulation", desc: "We select gentle and effective ingredients for daily use." },
            { step: "03", title: "Quality Testing", desc: "Each product is tested for safety, stability, and skin compatibility." },
            { step: "04", title: "Careful Packaging", desc: "We ensure hygienic packaging to keep products fresh and effective." }
          ].map((item, index) => (
            <div
              key={index}
              style={styles.processCard(hoveredProcess === index)}
              onMouseEnter={() => setHoveredProcess(index)}
              onMouseLeave={() => setHoveredProcess(null)}
            >
              <span style={styles.processNumber}>{item.step}</span>
              <h4 style={{ fontSize: "1.3rem", fontWeight: "600", marginBottom: "10px" }}>{item.title}</h4>
              <p style={{ fontSize: "0.95rem", lineHeight: "1.6", opacity: 0.9 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* --- 5. SERUM & FACE WASH INTENSE INGREDIENTS --- */}
      <div style={styles.sectionWrapperAlt}>
        <div style={styles.centerHeader}>
          <span style={styles.tagline}>Molecular Power</span>
          <h2 style={styles.mainHeading} style={{ fontSize: "2.8rem", marginTop: "10px", textAlign: "center" }}>The Advanced Chemical Matrix</h2>
          <p style={styles.bodyText} style={{ textAlign: "center", maxWidth: "600px", margin: "15px auto" }}>We synthesize clinical-grade molecules that fundamentally re-texture epidermis damage:</p>
        </div>

        <div style={styles.badgeGrid}>
          {['✨ Stabilized Vitamin C (Cellular Radiance)', '💧 Hydrolyzed Hyaluronic Acid (Deep Hydration)', '🌱 Encapsulated Salicylic Acid (Sebum Regulation)', '🧪 High-Purified Niacinamide (Barrier Reinforcement)', '🌿 Organic Melaleuca & Aloe Isolates'].map((ingredient, index) => (
            <div
              key={index}
              style={styles.badge(hoveredBadge === index)}
              onMouseEnter={() => setHoveredBadge(index)}
              onMouseLeave={() => setHoveredBadge(null)}
            >
              {ingredient}
            </div>
          ))}
        </div>
      </div>

      {/* --- 6. NEW SECTION: THE TWO-STEP RITUAL --- */}
      <div style={styles.sectionWrapper}>
        <span style={styles.tagline}>The Synergy</span>
        <h2 style={styles.mainHeading}>The Perfect Synergy Ritual</h2>
        <p style={styles.bodyText}>Our product catalog is architected to work in absolute sequence. When our Face Wash primes the surface, our Serum reconstructs the core.</p>

        <div style={styles.ritualContainer}>
          <div style={styles.ritualStep}>
            <h3 style={{ fontSize: "1.6rem", fontWeight: "600", color: "#c8a27a", marginBottom: "15px" }}>Step 01. Reset With Face Wash</h3>
            <p style={styles.bodyText} style={{ margin: 0, fontSize: "1.05rem" }}>
              Formulated to dissolve lipid-bound dirt, pollution nanoparticles, and stubborn dead skin cells. It deep-cleanses pores to unlock absolute surface absorbency without disturbing your natural pH balance.
            </p>
          </div>
          <div style={styles.ritualStep}>
            <h3 style={{ fontSize: "1.6rem", fontWeight: "600", color: "#c8a27a", marginBottom: "15px" }}>Step 02. Reconstruct With Serum</h3>
            <p style={styles.bodyText} style={{ margin: 0, fontSize: "1.05rem" }}>
              With pores thoroughly cleared, the low-molecular weight serum easily travels deep into the epidermal base. It instantly delivers locked nourishment to revive underlying elasticity and reveal uniform glow.
            </p>
          </div>
        </div>
      </div>

      {/* --- 7. ULTIMATE PROMISE BANNER --- */}
      <div style={styles.promiseWrapper}>
        <h2 style={styles.promiseTitle}>"Cleanse Deeply. Repair Actively."</h2>
        <p style={styles.promiseText}>
          We make a definitive pledge to protect both your skin longevity and ecological safety. Experience luxury defined by clinical transparency and modern boutique performance.
        </p>
        <Link
          to="/product"
          style={styles.ctaBtn}
          onMouseEnter={() => setIsBtnHovered(true)}
          onMouseLeave={() => setIsBtnHovered(false)}
        >
          Discover The Collection
        </Link>
      </div>

      <Footer />
    </div>
  );
}

export default About;