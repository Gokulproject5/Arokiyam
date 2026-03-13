import { Download } from 'lucide-react';
import React from 'react';

const CTA = () => {
  return (
    <section className="cta-final" aria-labelledby="cta-heading">
      <div className="cta-glow" aria-hidden="true"></div>
      <div className="cta-rings" aria-hidden="true">
        <div className="cta-ring"></div>
        <div className="cta-ring"></div>
        <div className="cta-ring"></div>
      </div>
      <div className="container" style={{ position: 'relative' }}>
        <div className="eyebrow" style={{ justifyContent: 'center' }}>Start Today</div>
        <h2 id="cta-heading" className="reveal">
          Start Building <span className="gradient-text">Healthier</span>
          <br />Work Habits Today
        </h2>
        <p className="reveal">
          Let Arokiyam protect your health while you focus on building great
          software.
        </p>
        <div className="cta-btns reveal">
          <a
            href="https://github.com/anburocky3/arokiyam-app/releases/tag/v1.0.6"
            className="btn btn-primary"
          >
           
            <Download size={20} />
            Download Arokiyam
          </a>
          <a
            href="https://github.com/anburocky3/arokiyam-app"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            ⭐ Star on GitHub
          </a>
        </div>
        <p className="cta-note reveal">
          <span>MIT License</span> · No account required · No telemetry · Runs
          on Windows, macOS &amp; Linux
        </p>
      </div>
    </section>
  );
};

export default CTA;
