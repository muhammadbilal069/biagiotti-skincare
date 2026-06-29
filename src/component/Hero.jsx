import React, { useState, useEffect } from 'react';
import heroImg from "../assets/images/hero-image.jpg";

function Hero() {
  // Screen size check karne ke liye state
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [isTablet, setIsTablet] = useState(window.innerWidth >= 768 && window.innerWidth < 1024);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      setIsTablet(window.innerWidth >= 768 && window.innerWidth < 1024);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const styles = {
    heroContainer: {
    display: 'flex',
    flexDirection: isMobile ? 'column' : 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: isMobile ? '60px 5%' : '60px 10%', // Mobile par top padding thodi barhadi
    minHeight: isMobile ? 'auto' : '85vh',
    backgroundColor: '#f6f1eb',
    fontFamily: "'Cormorant Garamond', serif",
  },
   heroContent: {
    flex: '1',
    textAlign: isMobile ? 'center' : 'left',
    paddingRight: isMobile ? '0' : '20px',
    order: isMobile ? 2 : 1,
    // Agar image niche hai toh heading ke upar thodi space:
    marginTop: isMobile ? '20px' : '0',
  },
    subtitle: {
      color: '#D4A373',
      textTransform: 'uppercase',
      letterSpacing: '3px',
      fontWeight: '600',
      fontSize: isMobile ? '12px' : '14px',
      marginBottom: '10px',
      display: 'block',
    },
    heading: {
    fontSize: isMobile ? '2.8rem' : isTablet ? '3.5rem' : '4.5rem',
    color: '#2D2D2D',
    lineHeight: '1.2', // Line height thodi barhadi taake khula khula lage
    margin: '0 0 20px 0',
    fontWeight: '800',
  },
    accentText: {
      color: '#c8a27a',
      fontStyle: 'italic',
    },
    description: {
      fontSize: isMobile ? '0.95rem' : '1.1rem',
      color: '#555',
      lineHeight: '1.6',
      marginBottom: '30px',
      maxWidth: isMobile ? '100%' : '500px',
      margin: isMobile ? '0 auto 30px' : '0 0 30px 0',
    },
    button: {
      padding: isMobile ? '12px 30px' : '15px 40px',
      fontSize: isMobile ? '0.9rem' : '1rem',
      fontWeight: '600',
      color: '#fff',
      backgroundColor: '#2D2D2D',
      border: 'none',
      borderRadius: '50px',
      cursor: 'pointer',
      boxShadow: '0 10px 20px rgba(0,0,0,0.1)',
      transition: '0.3s',
    },
    imageContainer: {
    flex: '1',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    width: '100%',
    order: isMobile ? 1 : 2, 
    // Yahan gap add kiya hai:
    marginBottom: isMobile ? '50px' : '0', 
  },
    image: {
      width: isMobile ? '100%' : '90%',
      maxWidth: '600px',
      height: 'auto',
      borderRadius: '20px',
      objectFit: 'cover',
      boxShadow: '0 25px 45px rgba(0,0,0,0.12)',
      transition: '0.5s ease',
      transform: isMobile ? 'scale(1)' : 'scale(1.02)',
    },
  };

  return (
    <section style={styles.heroContainer}>
      {/* Content Section */}
      <div style={styles.heroContent}>
        <span style={styles.subtitle}>Organic & Pure</span>
        <h1 style={styles.heading}>
          Reveal Your {isMobile ? "" : <br />}
          <span style={styles.accentText}>Natural Glow</span>
        </h1>
        <p style={styles.description}>
          High-end cosmetics crafted with nature's finest ingredients.
          Give your skin the luxury it deserves every single day.
        </p>
        <button
          style={styles.button}
          onMouseOver={(e) => (e.target.style.backgroundColor = '#c8a27a')}
          onMouseOut={(e) => (e.target.style.backgroundColor = '#2D2D2D')}
        >
          Shop Collection
        </button>
      </div>

      {/* Image Section */}
      <div style={styles.imageContainer}>
        <img
          src={heroImg}
          alt="Cosmetic Product"
          style={styles.image}
          onMouseOver={(e) => {
            if (!isMobile) e.currentTarget.style.transform = "scale(1.05)";
          }}
          onMouseOut={(e) => {
            if (!isMobile) e.currentTarget.style.transform = "scale(1.02)";
          }}
        />
      </div>
    </section>
  );
}

export default Hero;