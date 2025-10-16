import React from "react";

const Showcase = () => {
  return (
    <section className="showcase" id="showcase">
      <h2 className="section-title">MATRIX PROTOCOLS</h2>
      <div className="hexagon-container">
        {Array.from({ length: 6 }).map((_, i) => (
          <div className="hexagon" key={i}>
            <div className="hexagon-inner glass">
              <div className="hexagon-icon">🔮</div>
              <h4>Protocol {i + 1}</h4>
              <p>Awesome feature and short description goes here.</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
export default Showcase;
