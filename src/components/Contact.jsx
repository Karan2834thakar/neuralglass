import React, { useEffect } from "react";

const Contact = () => {
  useEffect(() => {
    const btn = document.querySelector(".submit-btn");
    const handleClick = (e) => {
      e.preventDefault();
      btn.innerHTML = "TRANSMITTING...";
      btn.style.background = "linear-gradient(45deg, #8000ff, #00ffff)";
      setTimeout(() => {
        btn.innerHTML = "TRANSMISSION COMPLETE";
        btn.style.background = "linear-gradient(45deg, #00ff00, #00ffff)";
        setTimeout(() => {
          btn.innerHTML = "TRANSMIT TO MATRIX";
          btn.style.background = "linear-gradient(45deg, #00ffff, #ff0080)";
        }, 2000);
      }, 1500);
    };
    btn.addEventListener("click", handleClick);
    return () => btn.removeEventListener("click", handleClick);
  }, []);

  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <div className="contact-info glass">
          <h3>ESTABLISH CONNECTION</h3>
          <p>Ready to interface with the future?</p>
          <div className="social-links">
            <a href="https://karan-thakar.vercel.app/" className="glass">📡</a>
            <a href="https://karan-thakar.vercel.app/" className="glass">🌐</a>
            <a href="https://karan-thakar.vercel.app/" className="glass">💬</a>
          </div>
        </div>
        <div className="contact-form glass">
            <form className="form-group" action="">
          <input type="text" placeholder="Name" />
          <input type="email" placeholder="Email" />
          <textarea rows="4" placeholder="Message"></textarea>
          <button className="submit-btn">TRANSMIT TO MATRIX</button>
          </form>
        </div>
      </div>
    </section>
  );
};
export default Contact;
