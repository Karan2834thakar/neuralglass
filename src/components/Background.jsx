import React, { useEffect } from "react";

const Background = () => {
  useEffect(() => {
    const shapes = document.querySelectorAll(".shape");
    const neuralLines = document.querySelectorAll(".neural-line");

    
    const handleParallax = () => {
      const scrollY = window.scrollY;
      shapes.forEach((shape, index) => {
        const speed = 0.15 + Math.random() * 0.2; 
        const rotationDir = Math.random() > 0.5 ? 1 : -1; 
        shape.style.transform = `translateY(${scrollY * speed}px) rotate(${scrollY * 0.2 * rotationDir}deg)`;
      });
    };
    window.addEventListener("scroll", handleParallax);

    const interval = setInterval(() => {
      neuralLines.forEach((line, i) => {
        setTimeout(() => {
          line.style.opacity = 0.8 + Math.random() * 0.2;
          line.style.transform = `scaleX(${1 + Math.random() * 0.6}) rotate(${Math.random() * 20 - 10}deg)`; 
          setTimeout(() => {
            line.style.opacity = 0.2 + Math.random() * 0.2;
            line.style.transform = `scaleX(${0.4 + Math.random() * 0.3}) rotate(0deg)`;
          }, 300 + Math.random() * 200);
        }, i * 250 + Math.random() * 150);
      });
    }, 2200);

    const createParticle = () => {
      const particle = document.createElement("div");
      particle.style.position = "fixed";
      const size = Math.random() * 6 + 2;
      particle.style.width = size + "px";
      particle.style.height = size + "px";
      const colors = ["#00ffcc", "#ff4d6d", "#9933ff", "#ffd700", "#00bfff"];
      const color = colors[Math.floor(Math.random() * colors.length)];
      particle.style.background = color;
      particle.style.borderRadius = "50%";
      particle.style.left = Math.random() * 100 + "%";
      particle.style.top = Math.random() * 100 + "%"; 
      particle.style.pointerEvents = "none";
      particle.style.zIndex = "-1";
      particle.style.boxShadow = `0 0 ${Math.random() * 15 + 5}px ${color}`;
      document.body.appendChild(particle);

      const duration = Math.random() * 4000 + 3000;
      const driftX = (Math.random() - 0.5) * 300;
      const driftY = -window.innerHeight - Math.random() * 200;

      const animation = particle.animate(
        [
          { transform: "translate(0px,0px)", opacity: 0 },
          { transform: `translate(${driftX}px, ${driftY}px)`, opacity: 1 }
        ],
        { duration, easing: "ease-in-out" }
      );
      animation.onfinish = () => particle.remove();
    };
    const particleInterval = setInterval(createParticle, 1300);

    return () => {
      clearInterval(interval);
      clearInterval(particleInterval);
      window.removeEventListener("scroll", handleParallax);
    };
  }, []);

  return (
    <>
      <div className="neural-background"></div>
      <div className="geometric-shapes">
        {[...Array(6)].map((_, i) => ( 
          <div className="shape" key={i}></div>
        ))}
      </div>
      <div className="neural-lines">
        {[...Array(5)].map((_, i) => ( // more lines
          <div className="neural-line" key={i}></div>
        ))}
      </div>
    </>
  );
};

export default Background;
