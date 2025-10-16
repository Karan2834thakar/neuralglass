import React, { useEffect } from "react";

const Header = () => {
  useEffect(() => {
    const header = document.querySelector("header");
    const toggle = document.querySelector(".mobile-menu-toggle");
    const nav = document.querySelector(".mobile-nav");

    // Header scroll effect
    const onScroll = () => {
      window.scrollY > 50
        ? header.classList.add("scrolled")
        : header.classList.remove("scrolled");
    };
    window.addEventListener("scroll", onScroll);

    // Toggle menu
    const handleToggle = () => {
      toggle.classList.toggle("active");
      nav.classList.toggle("active");
    };
    toggle.addEventListener("click", handleToggle);

    // Close menu on link click
    const links = nav.querySelectorAll("a");
    links.forEach((link) =>
      link.addEventListener("click", () => {
        nav.classList.remove("active");
        toggle.classList.remove("active");
      })
    );

    return () => {
      window.removeEventListener("scroll", onScroll);
      toggle.removeEventListener("click", handleToggle);
    };
  }, []);

  return (
    <header className="glass">
      <nav>
        <a href="#home" className="logo">
          <span>NEURALGLASS</span>
        </a>
        <ul className="nav-links">
          <li><a href="#features">Neural</a></li>
          <li><a href="#showcase">Matrix</a></li>
          <li><a href="#timeline">Evolution</a></li>
          <li><a href="#contact">Connect</a></li>
        </ul>

        <div className="mobile-menu-toggle">
          <div className="hamburger-line"></div>
          <div className="hamburger-line"></div>
          <div className="hamburger-line"></div>
        </div>
      </nav>

      <div className="mobile-nav">
        <a href="#features">Neural</a>
        <a href="#showcase">Matrix</a>
        <a href="#timeline">Evolution</a>
        <a href="#contact">Connect</a>
      </div>
    </header>
  );
};

export default Header;
