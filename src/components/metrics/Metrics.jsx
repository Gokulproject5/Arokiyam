import React from 'react';

const Metrics = () => {
  return (
    <section className="metrics-band" aria-label="Key statistics">
      <div className="container">
        <div className="metrics-grid">
          <div className="metric-item reveal">
            <div className="metric-num">4<span>+</span></div>
            <div className="metric-lbl">Guided Wellness Activities</div>
          </div>
          <div className="metric-item reveal">
            <div className="metric-num">3</div>
            <div className="metric-lbl">Health Strictness Modes</div>
          </div>
          <div className="metric-item reveal">
            <div className="metric-num">3</div>
            <div className="metric-lbl">Desktop Platforms</div>
          </div>
          <div className="metric-item reveal">
            <div className="metric-num">100<span>%</span></div>
            <div className="metric-lbl">Free &amp; Open Source</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Metrics;
