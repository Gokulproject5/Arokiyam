import React from 'react';
import { Monitor, Apple, Terminal, Shield, Zap, Battery, Clock, Activity, Download, Github, ChevronRight } from 'lucide-react';

const Hero = () => {
  return (
    <>
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero-aurora" aria-hidden="true"></div>
        <div className="hero-lines" aria-hidden="true"></div>
        <div className="hero-scan" aria-hidden="true"></div>

        <div className="hero-badge reveal" role="status">
          <span className="badge-pill">New version</span>
          <span className="badge-dot" aria-hidden="true"></span>
          v1.0.6 Stable — The Cognitive Safeguarding Standard for Engineers
        </div>

        <h1 id="hero-heading" className="reveal">
          The Intelligence Layer <br />
          <span className="gradient-text">For Elite Performance</span>
        </h1>

        <p className="hero-desc reveal">
          Arokiyam engineers peak mental endurance by monitoring hardware interaction telemetry. 
          Safeguard your output with enterprise-grade wellness protocols built for the high-end engineering stack.
        </p>

        <div className="hero-actions reveal">
          <a href="#platforms" className="btn btn-primary btn-lg">
            <Download size={20} />
            Download for Free
          </a>
          <a
            href="https://github.com/anburocky3/arokiyam-app"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost btn-lg"
          >
            <Github size={20} />
            View Source
          </a>
        </div>

        <div className="hero-platforms reveal" aria-label="Available platforms">
          <span className="plat-chip"><Monitor size={14} /> Windows</span>
          <span className="plat-chip"><Apple size={14} /> macOS</span>
          <span className="plat-chip"><Terminal size={14} /> Linux</span>
          <span className="plat-chip"><Shield size={14} /> MIT License</span>
        </div>

        {/* Dashboard mock */}
        <div
          className="hero-mockup reveal"
          role="img"
          aria-label="Arokiyam dashboard preview"
        >
          <div className="mockup-glow" aria-hidden="true"></div>
          <div className="mockup-frame">
            <div className="mockup-bar" aria-hidden="true">
              <div className="m-dots">
                <span className="m-dot" style={{ background: '#ff5f57' }}></span>
                <span className="m-dot" style={{ background: '#febc2e' }}></span>
                <span className="m-dot" style={{ background: '#28c840' }}></span>
              </div>
              <span className="m-title">Arokiyam Dashboard</span>
            </div>
            <div className="mockup-body">
              <div className="m-card">
                <div className="m-card-header">
                   <Battery size={16} className="text-green" />
                   <div className="m-lbl">Health Battery</div>
                </div>
                <div className="m-val g">72%</div>
                <div className="m-track"><div className="m-fill" style={{ width: '72%' }}></div></div>
                <div className="m-stat">Optimal Level</div>
              </div>
              <div className="m-card">
                <div className="m-card-header">
                   <Activity size={16} className="text-orange" />
                   <div className="m-lbl">Stress Velocity</div>
                </div>
                <div className="m-val o">Stable</div>
                <div className="m-bars">
                  {[60, 80, 70, 30, 20, 25].map((h, i) => (
                    <div key={i} className={`m-bar ${i < 3 ? 'a' : ''}`} style={{ height: `${h}%` }}></div>
                  ))}
                </div>
              </div>
              <div className="m-card">
                <div className="m-card-header">
                   <Clock size={16} className="text-blue" />
                   <div className="m-lbl">Next Sync</div>
                </div>
                <div className="m-val b">12:34</div>
                <div className="m-stat">Eye Protection Protocol</div>
              </div>
              <div className="m-card">
                <div className="m-card-header">
                   <Zap size={16} className="text-purple" />
                   <div className="m-lbl">Session Data</div>
                </div>
                <div className="m-val g">14</div>
                <div className="m-stat">Wellness Streaks</div>
              </div>
              <div className="m-card c2">
                <div className="m-lbl">Live Activity Stream</div>
                <div className="m-rows">
                  <div className="m-row">
                    <span className="m-row-icon"><Shield size={12} /></span>
                    Eye rest protocol completed
                    <span className="m-row-t">2m ago</span>
                  </div>
                  <div className="m-row">
                    <span className="m-row-icon"><Battery size={12} /></span>
                    Calibration successful
                    <span className="m-row-t">18m ago</span>
                  </div>
                  <div className="m-row">
                    <span className="m-row-icon text-orange"><Zap size={12} /></span>
                    High focus state detected
                    <span className="m-row-t">44m ago</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TICKER */}
      <div className="ticker-strip" aria-hidden="true">
        <div className="ticker-inner">
          <span className="ticker-item"><strong>Free &amp; Open Source</strong></span>
          <span className="ticker-sep">◆</span>
          <span className="ticker-item"><strong>MIT License</strong></span>
          <span className="ticker-sep">◆</span>
          <span className="ticker-item">Windows · macOS · Linux</span>
          <span className="ticker-sep">◆</span>
          <span className="ticker-item"><strong>Zero telemetry</strong></span>
          <span className="ticker-sep">◆</span>
          <span className="ticker-item">No account required</span>
          <span className="ticker-sep">◆</span>
          <span className="ticker-item"><strong>Built with Electron + React + TypeScript</strong></span>
          <span className="ticker-sep">◆</span>
          <span className="ticker-item">Powered by Bun</span>
          <span className="ticker-sep">◆</span>
          <span className="ticker-item"><strong>v1.0.6 Latest Stable</strong></span>
          <span className="ticker-sep">◆</span>
          <span className="ticker-item">20-20-20 Eye Protection</span>
          <span className="ticker-sep">◆</span>
          <span className="ticker-item"><strong>Health Battery System</strong></span>
          <span className="ticker-sep">◆</span>
          {/* duplicate for seamless loop */}
          <span className="ticker-item"><strong>Free &amp; Open Source</strong></span>
          <span className="ticker-sep">◆</span>
          <span className="ticker-item"><strong>MIT License</strong></span>
          <span className="ticker-sep">◆</span>
          <span className="ticker-item">Windows · macOS · Linux</span>
          <span className="ticker-sep">◆</span>
          <span className="ticker-item"><strong>Zero telemetry</strong></span>
          <span className="ticker-sep">◆</span>
          <span className="ticker-item">No account required</span>
          <span className="ticker-sep">◆</span>
          <span className="ticker-item"><strong>Built with Electron + React + TypeScript</strong></span>
          <span className="ticker-sep">◆</span>
          <span className="ticker-item">Powered by Bun</span>
        </div>
      </div>
    </>
  );
};

export default Hero;
