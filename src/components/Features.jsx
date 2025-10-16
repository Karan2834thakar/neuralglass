import React from "react";

const Features = () => {
  const data = [
    {
      icon: "🧠",
      title: "Neural Processing",
      text: "AI-driven interfaces that adapt to your consciousness patterns.",
    },
    {
      icon: "⚡",
      title: "Quantum Speed",
      text: "Instantaneous data processing through quantum tunneling.",
    },
    {
      icon: "🌐",
      title: "Dimensional Sync",
      text: "Seamless synchronization across multiple reality layers.",
    },
  ];
  return (
    <section className="features" id="features">
      <div className="features-container">
        <h2 className="section-title">QUANTUM CAPABILITIES</h2>
        <div className="diagonal-grid">
          {data.map((f, i) => (
            <div className="feature-row" key={i}>
              <div className="feature-content glass">
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
              <div className="feature-visual glass"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Features;
