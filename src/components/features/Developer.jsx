import React from 'react';
import { Terminal as TerminalIcon, Cpu, Globe, Rocket, Zap, Atom, FileCode, Palette, FastForward, Package, User, Layout, Home, Gamepad, Pen, CheckCircle2 } from 'lucide-react';

const Developer = () => {
  return (
    <section
      className="section"
      id="developer"
      style={{
        background: 'var(--bg-raise)',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
      }}
      aria-labelledby="dev-heading"
    >
      <div className="container">
        <div className="section-header reveal">
          <div className="eyebrow">Enterprise Architecture</div>
          <h2 id="dev-heading">Built for High-Velocity<br />Engineering</h2>
          <p>
            A high-performance stack built on modern primitives. Arokiyam is 
            open-source, auditable, and extensible for professional environments.
          </p>
        </div>
        <div className="bento">
          {/* Terminal */}
          <div className="bento-card bento-a reveal">
            <div className="bento-header">
              <TerminalIcon size={18} className="text-green" />
              <h3>Development Protocol</h3>
            </div>
            <p>
              Optimized for Bun. Native speed, zero-config installs, and a 
              streamlined contributor workflow.
            </p>
            <div className="terminal">
              <div className="term-bar">
                <div className="m-dots">
                  <span className="m-dot" style={{ background: '#ff5f57' }}></span>
                  <span className="m-dot" style={{ background: '#febc2e' }}></span>
                  <span className="m-dot" style={{ background: '#28c840' }}></span>
                </div>
              </div>
              <div className="term-body">
                <div><span className="t-c"># Initialize environment</span></div>
                <div>
                  <span className="t-g">$</span>
                  <span className="t-w">git clone github.com/anburocky3/arokiyam-app</span>
                </div>
                <div>
                  <span className="t-g">$</span>
                  <span className="t-w">bun install</span>
                </div>
                <div>&nbsp;</div>
                <div><span className="t-c"># Execute dev binary</span></div>
                <div>
                  <span className="t-g">$</span>
                  <span className="t-w">bun run dev</span>
                </div>
                <div>&nbsp;</div>
                <div><span className="t-c"># Compile production targets</span></div>
                <div>
                  <span className="t-g">$</span>
                  <span className="t-w">bun run build:all</span>
                </div>
                <div>&nbsp;</div>
                <div><span className="t-c"># CI Performance Status</span></div>
                <div>
                  <span className="t-b">✔</span>
                  <span className="t-w">Memory footprint &lt; 80MB</span>
                </div>
                <div>
                  <span className="t-b">✔</span>
                  <span className="t-w">Zero-telemetry handshake verified</span>
                </div>
                <div>
                  <span className="t-g">✔</span>
                  <span className="t-w">All audit checks passed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Capabilities checklist */}
          <div className="bento-card bento-b reveal">
            <div className="bento-header">
              <Globe size={18} className="text-blue" />
              <h3>Platform Integrity</h3>
            </div>
            <p>
              Production-ready distribution across major operating environments.
            </p>
            <div className="dev-checks">
              {[
                'Cross-platform Runtime (V8 Engine)',
                'Automated GitHub Action Deployment',
                'Deep OS Level Notification Bridging',
                'Ultra-low CPU & Event Loop Latency',
                'Global Input Hook (Native API)',
                'Type-Safe State Orchestration'
              ].map((check, i) => (
                <div key={i} className="dev-check">
                  <CheckCircle2 size={14} className="text-green" />
                  {check}
                </div>
              ))}
            </div>
          </div>

          {/* Stack + who */}
          <div className="bento-card bento-c reveal">
            <div className="bento-header">
              <Rocket size={18} className="text-purple" />
              <h3>The Stack</h3>
            </div>
            <div className="stack-row" style={{ marginBottom: '24px' }}>
              <span className="stack-pill"><Zap size={14} /> Electron</span>
              <span className="stack-pill"><Atom size={14} /> React</span>
              <span className="stack-pill"><FileCode size={14} /> TypeScript</span>
              <span className="stack-pill"><Palette size={14} /> Tailwind</span>
              <span className="stack-pill"><FastForward size={14} /> Bun</span>
              <span className="stack-pill"><Package size={14} /> Builder</span>
            </div>
            <div className="enterprise-divider"></div>
            <h3 className="section-subtitle">Target Demographic</h3>
            <div className="who-row">
              <span className="who-chip"><User size={14} /> Engineers</span>
              <span className="who-chip"><Layout size={14} /> Designers</span>
              <span className="who-chip"><Home size={14} /> Distant Teams</span>
              <span className="who-chip"><Gamepad size={14} /> Power Users</span>
              <span className="who-chip"><Pen size={14} /> Creatives</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Developer;
