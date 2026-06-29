import React, { useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiClock, FiSend } from 'react-icons/fi';
import '../App.css';
import Footer from '../component/Footer';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [btnHover, setBtnHover] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Jani yahan aapka backend api contact integration logic aayega
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 4000);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const styles = {
    container: {
      fontFamily: "'Cormorant Garamond', serif",
      backgroundColor: "#fff",
      color: "#1a1a1a",
      minHeight: "100vh",
    },
    /* --- HERO HEADER --- */
    headerSection: {
      textAlign: "center",
      padding: "90px 20px 50px 20px",
    },
    subtitle: {
      color: "#c8a27a",
      textTransform: "uppercase",
      letterSpacing: "4px",
      fontSize: "13px",
      fontWeight: "600",
      display: "block",
      marginBottom: "12px"
    },
    title: {
      fontSize: "3.5rem",
      fontWeight: "700",
      margin: "0 0 20px 0",
      color: "#1a1a1a",
      letterSpacing: "-0.5px",
      lineHeight: "1.2"
    },
    description: {
      maxWidth: "600px",
      margin: "0 auto",
      fontSize: "1.15rem",
      color: "#555",
      lineHeight: "1.8",
    },
    /* --- CORE VIP GRID --- */
    mainGrid: {
      display: "flex",
      flexWrap: "wrap",
      gap: "50px",
      maxWidth: "1140px",
      margin: "0 auto 120px auto",
      padding: "0 20px",
      alignItems: "stretch"
    },
    /* --- LEFT SIDE: INFO CARDS --- */
    infoColumn: {
      flex: "1 1 400px",
      display: "flex",
      flexDirection: "column",
      gap: "25px",
    },
    infoBlock: {
      backgroundColor: "#faf7f2",
      padding: "35px",
      borderRadius: "16px",
      border: "1px solid rgba(200, 162, 122, 0.15)",
      display: "flex",
      gap: "20px",
      alignItems: "flex-start",
    },
    iconWrapper: {
      backgroundColor: "#1a1a1a",
      color: "#c8a27a",
      width: "48px",
      height: "48px",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "20px",
      flexShrink: 0
    },
    infoTitle: {
      fontSize: "1.4rem",
      fontWeight: "600",
      color: "#1a1a1a",
      margin: "0 0 8px 0",
      letterSpacing: "0.5px"
    },
    infoText: {
      margin: 0,
      color: "#555",
      fontSize: "1.05rem",
      lineHeight: "1.6"
    },
    /* --- RIGHT SIDE: PREMIUM FORM --- */
    formColumn: {
      flex: "1 1 550px",
      backgroundColor: "#fff",
      padding: "45px",
      borderRadius: "24px",
      boxShadow: "0 20px 50px rgba(0,0,0,0.04)",
      border: "1px solid rgba(0,0,0,0.05)",
    },
    formGroup: {
      marginBottom: "25px",
    },
    label: {
      display: "block",
      fontSize: "13px",
      textTransform: "uppercase",
      letterSpacing: "2px",
      color: "#1a1a1a",
      fontWeight: "600",
      marginBottom: "10px"
    },
    input: {
      width: "100%",
      padding: "16px 20px",
      border: "1px solid #e5e5e5",
      borderRadius: "8px",
      fontSize: "1.05rem",
      fontFamily: "inherit",
      color: "#1a1a1a",
      backgroundColor: "#fafafa",
      transition: "all 0.3s ease",
      outline: "none",
      boxSizing: "border-box"
    },
    submitBtn: {
      width: "100%",
      padding: "18px",
      backgroundColor: btnHover ? "#c8a27a" : "#1a1a1a",
      color: "#fff",
      border: "none",
      borderRadius: "8px",
      fontSize: "13px",
      textTransform: "uppercase",
      letterSpacing: "3px",
      fontWeight: "600",
      cursor: "pointer",
      transition: "all 0.4s ease",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "10px",
      boxShadow: btnHover ? "0 10px 25px rgba(200, 162, 122, 0.3)" : "none",
      transform: btnHover ? "translateY(-2px)" : "translateY(0)"
    },
    successMsg: {
      backgroundColor: "#e6f4ea",
      color: "#137333",
      padding: "15px",
      borderRadius: "8px",
      marginBottom: "25px",
      fontSize: "1rem",
      textAlign: "center",
      fontWeight: "600",
      border: "1px solid #ceead6"
    }
  };

  return (
    <div style={styles.container}>
 

      {/* --- HERO HEADER SECTION --- */}
      <div style={styles.headerSection}>
        <span style={styles.subtitle}>Connect With Us</span>
        <h1 style={styles.title}>Luxe Concierge Support</h1>
        <p style={styles.description}>
          Have inquiries regarding our clinical formulas, active serums, or bespoke skincare recommendations? Our concierge medical team is ready to assist you.
        </p>
      </div>

      {/* --- MAIN INTERACTIVE VIP SECTION --- */}
      <div style={styles.mainGrid}>
        
        {/* LEFT COLUMN: VIP STUDIO DETAILS */}
        <div style={styles.infoColumn}>
          
          <div style={styles.infoBlock}>
            <div style={styles.iconWrapper}><FiPhone /></div>
            <div>
              <h3 style={styles.infoTitle}>Direct Hotline</h3>
              <p style={styles.infoText}>+92 (300) 123-4567</p>
              <p style={styles.infoText} style={{color: '#999', fontSize: '0.9rem'}}>Mon - Sat: 10AM - 8PM</p>
            </div>
          </div>

          <div style={styles.infoBlock}>
            <div style={styles.iconWrapper}><FiMail /></div>
            <div>
              <h3 style={styles.infoTitle}>Digital Desk</h3>
              <p style={styles.infoText}>biagiotti@.com</p>
              <p style={styles.infoText} style={{color: '#999', fontSize: '0.9rem'}}>Response within 24 hours</p>
            </div>
          </div>

          <div style={styles.infoBlock}>
            <div style={styles.iconWrapper}><FiMapPin /></div>
            <div>
              <h3 style={styles.infoTitle}>The Luxury Atelier</h3>
              <p style={styles.infoText}>Bungalow 43-C, Shahrah-e-Faisal,</p>
              <p style={styles.infoText}>Block 6, PECHS, Karachi, Pakistan.</p>
            </div>
          </div>

          <div style={styles.infoBlock}>
            <div style={styles.iconWrapper}><FiClock /></div>
            <div>
              <h3 style={styles.infoTitle}>Skin Consultation Hours</h3>
              <p style={styles.infoText}>Monday – Friday: 09:00 – 19:00</p>
              <p style={styles.infoText}>Saturday: 11:00 – 17:00</p>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: PREMIUM INPUT FORM */}
        <div style={styles.formColumn}>
          {isSubmitted && (
            <div style={styles.successMsg}>
              ✨ Thank you! Your message has been routed to our skincare laboratory specialists.
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Your Name</label>
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g., Bilal Khan" 
                required 
                style={styles.input}
                onFocus={(e) => e.target.style.border = "1px solid #c8a27a"}
                onBlur={(e) => e.target.style.border = "1px solid #e5e5e5"}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Email Address</label>
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="yourname@luxury.com" 
                required 
                style={styles.input}
                onFocus={(e) => e.target.style.border = "1px solid #c8a27a"}
                onBlur={(e) => e.target.style.border = "1px solid #e5e5e5"}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Subject</label>
              <input 
                type="text" 
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Bespoke consultation / Product inquiry" 
                required 
                style={styles.input}
                onFocus={(e) => e.target.style.border = "1px solid #c8a27a"}
                onBlur={(e) => e.target.style.border = "1px solid #e5e5e5"}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Message</label>
              <textarea 
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="5" 
                placeholder="Describe your skin architectural needs..." 
                required 
                style={{...styles.input, resize: 'none'}}
                onFocus={(e) => e.target.style.border = "1px solid #c8a27a"}
                onBlur={(e) => e.target.style.border = "1px solid #e5e5e5"}
              ></textarea>
            </div>

            <button 
              type="submit" 
              style={styles.submitBtn}
              onMouseEnter={() => setBtnHover(true)}
              onMouseLeave={() => setBtnHover(false)}
            >
              <FiSend /> TRANSMIT DISPATCH
            </button>
          </form>
        </div>

      </div>

      <Footer />
    </div>
  );
}

export default Contact;