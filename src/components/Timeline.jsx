import React from "react";

const Timeline = () => {
  const data = [
    { year: "2024", title: "Genesis Protocol", desc: "NeuralGlass creation." },
    { year: "2025", title: "Matrix Integration", desc: "Built with React." },
    { year: "2026", title: "Quantum Leap", desc: "Future-ready design." },
    { year: "2027", title: "Neural Singularity", desc: "Human-AI merge." },
  ];
  return (
    <section className="timeline" id="timeline">
      <h2 className="section-title">EVOLUTION TIMELINE</h2>
      <div className="timeline-container">
        <div className="timeline-line"></div>
        {data.map((item, i) => (
          <div className="timeline-item" key={i}>
            <div className="timeline-content glass">
              <div className="timeline-year">{item.year}</div>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>
            <div className="timeline-dot"></div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Timeline;
