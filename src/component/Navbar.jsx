import React, { useState, useEffect } from "react";
import logo from "../assets/images/navbar-logo.png"
import {
  FiHeart,
  FiSearch,
  FiShoppingBag,
  FiFacebook,
  FiX,
  FiTwitter,
  FiInstagram,
} from "react-icons/fi";
import { FaPinterestP } from "react-icons/fa";
import { Link } from "react-router-dom";

function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("");
  const [isHovered, setIsHovered] = useState(false);
  
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isMobile = windowWidth <= 768;

  const styles = {
    navbar: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: isMobile ? "20px 20px" : "15px 40px",
      backgroundColor: "#f5f5f5",
      position: "relative",
      fontFamily: "'Cormorant Garamond', serif",
      with: "40px"
    },
    logo: { 
      width: isMobile ? "95px" : "120px", 
      cursor: "pointer" 
    },
    menu: {
      display: isMobile ? "none" : "flex", 
      gap: "28px",
      fontSize: "13px",
      letterSpacing: "3px",
    },
    linkWrapper: { display: "flex", flexDirection: "column", alignItems: "center", cursor: "pointer" },
    link: { textDecoration: "none", color: "black", paddingBottom: "5px" },
    underline: (active) => ({
      height: "1px",
      width: active ? "100%" : "0%",
      backgroundColor: '#D4A373',
      transition: "0.3s ease",
    }),
    right: { 
      display: "flex", 
      alignItems: "center", 
      gap: isMobile ? "18px" : "28px", 
      fontSize: isMobile ? "20px" : "22px" 
    },
    icon: { cursor: "pointer", transition: "0.3s" },

    /* --- CUSTOM HAMBURGER ICON STYLES --- */
    hamburgerWrapper: {
      display: "flex",
      flexDirection: "column",
      gap: "5px",
      cursor: "pointer",
      width: isMobile ? "35px" : "45px",
      alignItems: "flex-end",
    },
    lineTopBottom: (hover) => ({
      height: "1.5px",
      backgroundColor: "black",
      width: hover ? "100%" : "70%",
      transition: "0.4s cubic-bezier(0.4, 0, 0.2, 1)",
    }),
    lineMiddle: {
      height: "1.5px",
      width: "100%",
      backgroundColor: "black",
    },

    /* --- OVERLAY STYLES (FIXED & CENTERED) --- */
    overlay: {
      position: "fixed", 
      top: 0, 
      left: 0, 
      width: "100%", 
      height: "100vh",
      backgroundColor: "black", 
      color: "white", 
      display: "flex",
      flexDirection: "column", 
      alignItems: "center", 
      justifyContent: "center", // Content ko vertical center kiya
      zIndex: 10000, 
      overflowY: "auto",
      padding: "60px 20px", // Sahi padding top aur bottom se
      boxSizing: "border-box"
    },
    closeIconOverlay: { 
      position: "fixed", // Absolute se Fixed kiya taaki safe position rahe
      top: isMobile ? "25px" : "40px", 
      right: isMobile ? "25px" : "50px", // Desktop par ab bilkul kone me nahi chippega
      fontSize: isMobile ? "30px" : "38px", 
      cursor: "pointer",
      zIndex: 10001,
      transition: "0.3s ease",
    },
    overlayLogo: { 
      width: isMobile ? "140px" : "180px", 
      marginBottom: "35px",
      display: "block",
      marginLeft: "auto",
      marginRight: "auto"
    },
    
    mobileNavList: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "22px",
      marginBottom: "35px",
    },
    mobileNavLink: {
      textDecoration: "none",
      color: "white",
      fontSize: "18px",
      letterSpacing: "4px",
      fontWeight: "500",
      textTransform: "uppercase"
    },
    overlayDivider: {
      width: "50px",
      height: "1px",
      backgroundColor: "#D4A373",
      margin: "15px auto 0 auto"
    },

    description: {
      maxWidth: "500px", 
      textAlign: "center", // Text alignment pure center me
      fontFamily: "Cormorant Garamond, serif",
      fontStyle: "italic", 
      fontSize: isMobile ? "18px" : "22px", 
      lineHeight: "1.5", 
      marginBottom: "35px", 
      color: "#e0e0e0",
      padding: "0 10px"
    },
    socialContainer: { 
      display: "flex", 
      justifyContent: "center", // Icons box center line me
      gap: "15px", 
      marginBottom: "45px" 
    },
    socialBox: {
      border: "1px solid #444", 
      width: "45px", 
      height: "45px",
      display: "flex", 
      alignItems: "center", 
      justifyContent: "center", 
      fontSize: "16px", 
      cursor: "pointer",
      transition: "0.3s",
    },
    collectionHeading: { 
      fontSize: "12px", 
      letterSpacing: "5px", 
      textTransform: "uppercase", 
      marginBottom: "25px", 
      fontWeight: "400", 
      color: "#D4A373",
      textAlign: "center"
    },
    collectionList: { 
      display: "flex", 
      flexDirection: "column", 
      alignItems: "center", 
      gap: "18px" 
    },
    collectionItem: { 
      fontFamily: "Cormorant Garamond, serif", 
      fontStyle: "italic", 
      fontSize: isMobile ? "20px" : "24px", 
      color: "white", 
      textDecoration: "none",
      textAlign: "center",
      transition: "0.3s"
    },

    /* --- SEARCH OVERLAY --- */
    searchOverlay: {
      position: "fixed", top: 0, left: 0, width: "100%", height: "100vh",
      backgroundColor: "rgba(0,0,0,0.9)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 9999,
    },
    bigSearch: {
      width: isMobile ? "85%" : "60%", fontSize: isMobile ? "20px" : "30px", padding: "15px", border: "none", outline: "none",
      borderBottom: "2px solid white", background: "transparent", color: "white", textAlign: "center",
    }
  };

  return (
    <>
      <div style={styles.navbar}>
        <img src={logo} alt="logo" style={styles.logo}  />

        {/* Desktop Menu Links */}
        <div style={styles.menu}>
          <div style={styles.linkWrapper} onMouseEnter={() => setActiveLink("home")} onMouseLeave={() => setActiveLink("")}>
            <Link to="/" style={styles.link}>HOME</Link>
            <div style={styles.underline(activeLink === "home")}></div>
          </div>

          <div style={styles.linkWrapper} onMouseEnter={() => setActiveLink("about")} onMouseLeave={() => setActiveLink("")}>
            <Link to="/about" style={styles.link}>ABOUT US</Link>
            <div style={styles.underline(activeLink === "about")}></div>
          </div>

          <div style={styles.linkWrapper} onMouseEnter={() => setActiveLink("product")} onMouseLeave={() => setActiveLink("")}>
            <Link to="/product" style={styles.link}>PRODUCT</Link>
            <div style={styles.underline(activeLink === "product")}></div>
          </div>

          <div style={styles.linkWrapper} onMouseEnter={() => setActiveLink("contact")} onMouseLeave={() => setActiveLink("")}>
            <Link to="/contact" style={styles.link}>CONTACT</Link>
            <div style={styles.underline(activeLink === "contact")}></div>
          </div>
        </div>

        <div style={styles.right}>
          <FiSearch style={styles.icon} onClick={() => setSearchOpen(true)} />
          <FiShoppingBag style={styles.icon} />
           
          {/* Animated Hamburger */}
          <div 
            style={styles.hamburgerWrapper}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={() => setMenuOpen(true)}
          >
            <div style={styles.lineTopBottom(isHovered)}></div>
            <div style={styles.lineMiddle}></div>
            <div style={styles.lineTopBottom(isHovered)}></div>
          </div>
        </div>
      </div>

      {/* FIXED & RESPONSIVE MENU OVERLAY */}
      {menuOpen && (
        <div style={styles.overlay}>
          {/* Fixed positioned Close Icon */}
          <FiX style={styles.closeIconOverlay} onClick={() => setMenuOpen(false)} />
          
          <img src={logo} alt="logo" style={styles.overlayLogo} />
          
          {/* Mobile Navigation Links */}
          {isMobile && (
            <div style={styles.mobileNavList}>
              <Link to="/" style={styles.mobileNavLink} onClick={() => setMenuOpen(false)}>Home</Link>
              <Link to="/about" style={styles.mobileNavLink} onClick={() => setMenuOpen(false)}>About Us</Link>
              <Link to="/product" style={styles.mobileNavLink} onClick={() => setMenuOpen(false)}>Product</Link>
              <Link to="/contact" style={styles.mobileNavLink} onClick={() => setMenuOpen(false)}>Contact</Link>
              <div style={styles.overlayDivider}></div>
            </div>
          )}

          <p style={styles.description}>At vero eos et accusamus et iusto odio dignissimos qui blanditiis praesentium voluptatum.</p>
          
          <div style={styles.socialContainer}>
            <div style={styles.socialBox}><FiFacebook /></div>
            <div style={styles.socialBox}><FiTwitter /></div>
            <div style={styles.socialBox}><FiInstagram /></div>
            <div style={styles.socialBox}><FaPinterestP /></div>
          </div>
          
          <h3 style={styles.collectionHeading}>COLLECTIONS</h3>
          <div style={styles.collectionList}>
            <Link to="/collections/organic" style={styles.collectionItem} onClick={() => setMenuOpen(false)}>Organic Collections</Link>
            <Link to="/collections/beauty" style={styles.collectionItem} onClick={() => setMenuOpen(false)}>ABCDEH Beauty - Forever Young</Link>
            <Link to="/collections/pure-skin" style={styles.collectionItem} onClick={() => setMenuOpen(false)}>Pure Skin Solutions</Link>
          </div>
        </div>
      )}

      {/* SEARCH OVERLAY */}
      {searchOpen && (
        <div style={styles.searchOverlay}>
          <FiX style={{...styles.closeIconOverlay, color: 'white'}} onClick={() => setSearchOpen(false)} />
          <input type="text" placeholder="Search anything..." autoFocus style={styles.bigSearch} />
        </div>
      )}
    </>
  );
}

export default Navbar;