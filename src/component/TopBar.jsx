// import { FiUser } from "react-icons/fi";
// function TopBar() {

//   const styles = {
//      topbar: {
//      fontFamily: "Cormorant Garamond, serif",
//       fontStyle: "italic",
//       display: "flex",
//       justifyContent: "space-between",
//       alignItems: "center",
//       backgroundColor: "black",
//       color: "#d6d6d6",
//       padding: "10px 40px",
//       borderBottom: "1px solid #333",
//       letterSpacing: "0.5px",
//       fontSize: "14px"
//     },

//     center: {
//       flex: 1,
//       textAlign: "center"
//     },

//     left: {
//       width: "240px"
      
//     },

//     right: {
//       width: "240px",
//       textAlign: "right",
//       cursor: "pointer",
//        display: "flex",
//       justifyContent: "flex-end",
//       alignItems: "center",
//       gap: "5px"
//     }
//   };

//   return (
//     <div style={styles.topbar}>

//       <div style={styles.left}>
//         biagiotti@gmail.com
//       </div>

//       <div style={styles.center}>
//         Free shipping on international orders of $150+
//       </div>

//       <div style={styles.right}>
//         Log In <FiUser />
//       </div>
//     </div>
//   );
// }

// export default TopBar;


import React, { useState, useEffect } from "react";
import { FiUser } from "react-icons/fi";

function TopBar() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const styles = {
    topbar: {
      fontFamily: "Cormorant Garamond, serif",
      fontStyle: "italic",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      backgroundColor: "#060D14", // Deepest dark blue shade (navbar se thoda aur dark)
      color: "#A0A5AD", 
      padding: isMobile ? "8px 20px" : "10px 40px",
      borderBottom: "1px solid #0B1520", 
      letterSpacing: "0.5px",
      fontSize: isMobile ? "11px" : "14px",
    },
    left: {
      display: isMobile ? "none" : "block",
      width: "240px",
      color: "#8A939E"
    },
    center: {
      flex: 1,
      textAlign: isMobile ? "left" : "center",
      fontWeight: isMobile ? "bold" : "normal",
      color: "#E1E6EB" 
    },
    right: {
      width: isMobile ? "auto" : "240px",
      textAlign: "right",
      cursor: "pointer",
      display: "flex",
      justifyContent: "flex-end",
      alignItems: "center",
      gap: "5px",
      color: "#D4A373", // Signature Gold Glowing
      transition: "color 0.3s ease"
    }
  };

  return (
    <div style={styles.topbar}>
      <div style={styles.left}>biagiotti@gmail.com</div>
      <div style={styles.center}>
        {isMobile ? "Free Shipping $150+" : "Free shipping on international orders of $150+"}
      </div>
      <div 
        style={styles.right}
        onMouseOver={(e) => e.currentTarget.style.color = '#FFFFFF'}
        onMouseOut={(e) => e.currentTarget.style.color = '#D4A373'}
      >
        Log In <FiUser />
      </div>
    </div>
  );
}

export default TopBar;