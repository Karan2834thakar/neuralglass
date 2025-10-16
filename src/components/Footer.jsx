import React from "react";

const Footer = () => (
  <footer>
    <div className="footer-content" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", padding: "20px", textAlign: "center" }}>
      <div className="footer-design" style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
        <span>
          Design: <a href="https://karan-thakar.vercel.app/" target="_blank" rel="noreferrer">Karan Thakar</a>
        </span>
       
      </div>
      <div className="footer-design" style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center"  }}>
 <span>
          <a href="https://github.com/Karan2834thakar" target="_blank" rel="noreferrer">GitHub</a>
        </span>
        <span>
          <a href="https://www.linkedin.com/in/karan-thakar-7ba477268/" target="_blank" rel="noreferrer">LinkedIn</a>
        </span>
      </div>
      <p>© 2025 NeuralGlass Interface. All rights reserved.</p>
    </div>
  </footer>
);

export default Footer;

