import React from "react";
import { 
  FiInstagram, FiFacebook, FiTwitter, 
  FiMail, FiPhone, FiMapPin, FiChevronRight 
} from "react-icons/fi";

function Footer() {
  const styles = {
    footer: {
      backgroundColor: "#1a1a1a",
      color: "#fff",
      padding: "80px 10% 30px",
      fontFamily: "'Cormorant Garamond', serif",
    },
    container: {
      display: "flex",
      justifyContent: "space-between",
      flexWrap: "wrap",
      gap: "50px",
    },
    brandCol: { flex: "1.5", minWidth: "250px" },
    linkCol: { flex: "1", minWidth: "200px" },
    
    logo: {
      fontSize: "32px",
      fontWeight: "700",
      letterSpacing: "3px",
      color: "#c8a27a",
      marginBottom: "20px",
    },
    heading: {
      fontSize: "22px",
      marginBottom: "30px",
      textTransform: "uppercase",
      letterSpacing: "2px",
      borderBottom: "1px solid #333",
      paddingBottom: "10px",
      display: "inline-block"
    },
    iconText: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      marginBottom: "15px",
      color: "#bbb",
      fontFamily: "sans-serif",
      fontSize: "14px"
    },
    socialWrapper: {
      display: "flex",
      gap: "15px",
      marginTop: "30px"
    },
    socialBtn: {
      width: "40px",
      height: "40px",
      borderRadius: "50%",
      border: "1px solid #333",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      color: "#c8a27a",
    }
  };

  const footerLinks = [
    "Collection", "Privacy Policy", "Terms & Conditions", "Track Order"
  ];

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        
        {/* Brand & Socials */}
        <div style={styles.brandCol}>
          <div style={styles.logo}>GLOW & CARE</div>
          <p style={{color: "#888", fontFamily: "sans-serif", lineHeight: "1.6", marginBottom: "25px"}}>
            Experience the purity of nature with our luxury skincare. Crafted for those who value radiance.
          </p>
          <div style={styles.socialWrapper}>
            <div className="social-icon" style={styles.socialBtn}><FiInstagram /></div>
            <div className="social-icon" style={styles.socialBtn}><FiFacebook /></div>
            <div className="social-icon" style={styles.socialBtn}><FiTwitter /></div>
          </div>
        </div>

        {/* Links with Chevron Icon */}
        <div style={styles.linkCol}>
          <h4 style={styles.heading}>Quick Links</h4>
          <div style={{display: "flex", flexDirection: "column", gap: "12px"}}>
            {footerLinks.map((link) => (
              <a key={link} className="footer-link" style={{
                color: "#bbb", textDecoration: "none", fontFamily: "sans-serif", 
                fontSize: "14px", display: "flex", alignItems: "center", gap: "5px"
              }}>
                <FiChevronRight size={12} color="#c8a27a" /> {link}
              </a>
            ))}
          </div>
        </div>

        {/* Contact Info with Icons */}
        <div style={styles.linkCol}>
          <h4 style={styles.heading}>Contact Us</h4>
          <div style={styles.iconText}>
            <FiMapPin color="#c8a27a" /> 123 Luxury Lane, Karachi, PK
          </div>
          <div style={styles.iconText}>
            <FiPhone color="#c8a27a" /> +92 300 1234567
          </div>
          <div style={styles.iconText}>
            <FiMail color="#c8a27a" /> hello@glowcare.com
          </div>
        </div>

      </div>

      <div style={{
        marginTop: "60px", paddingTop: "25px", borderTop: "1px solid #222",
        textAlign: "center", color: "#555", fontSize: "12px", fontFamily: "sans-serif"
      }}>
        MADE WITH ❤️ FOR PREMIUM SKINCARE — © 2026
      </div>
    </footer>
  );
}

export default Footer;