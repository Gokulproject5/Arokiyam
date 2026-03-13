import React, { useEffect, useState } from 'react';
import { Book, Code, Download, Shield, Zap, Heart, CheckCircle, ChevronRight, Menu, X, ArrowRight, ArrowLeft } from 'lucide-react';

const DOCS_CONTENT = {
  'getting-started': {
    title: 'Getting Started',
    icon: <Zap size={20} />,
    content: (
      <>
        <div className="eyebrow">Quick Start</div>
        <h1>Getting Started</h1>
        <p className="docs-lead">
          Arokiyam is designed to be invisible when you're focused and helpful when you're not. Follow this guide to set up your wellness companion.
        </p>

        <section id="installation">
          <h2>Installation</h2>
          <p>
            Choose the installer for your operating system. Arokiyam is native to Windows, macOS, and Linux.
          </p>
          <div className="docs-card-grid">
            <div className="docs-card">
              <h3>Windows</h3>
              <p>Download the <code>.exe</code> installer and follow the prompt.</p>
            </div>
            <div className="docs-card">
              <h3>macOS</h3>
              <p>Download the <code>.dmg</code>, drag to Applications, and you're set.</p>
            </div>
            <div className="docs-card">
              <h3>Linux</h3>
              <p>Use the <code>.AppImage</code> or <code>.deb</code> for Debian-based systems.</p>
            </div>
          </div>
        </section>

        <section id="first-launch">
          <h2>First Launch</h2>
          <p>
            When you first open Arokiyam, it will ask for system permissions to monitor keyboard and mouse activity.
            <strong>Note:</strong> We never record what you type, only the frequency and intensity of your interactions.
          </p>
          <div className="docs-note">
            <Shield size={18} />
            <p>Privacy is our priority. All stress monitoring data is processed locally and never leaves your machine.</p>
          </div>
        </section>
      </>
    )
  },
  'core-features': {
    title: 'Core Features',
    icon: <Heart size={20} />,
    content: (
      <>
        <div className="eyebrow">Features</div>
        <h1>Core Features</h1>
        <p className="docs-lead">
          Everything you need to maintain peak performance without burning out.
        </p>

        <section id="health-battery">
          <h2>Health Battery</h2>
          <p>
            Your health battery starts at 100%. As you type and move your mouse intensely, it drains.
            When it falls below 20%, Arokiyam triggers a "Deep Energy Reset" break.
          </p>
          <ul>
            <li><strong>Low Intensity:</strong> Battery drains at 1% per 10 minutes.</li>
            <li><strong>High Intensity:</strong> Battery drains at 1% per 2 minutes.</li>
            <li><strong>Resting:</strong> Battery recovers at 2% per minute when inactive.</li>
          </ul>
        </section>

        <section id="eye-protection">
          <h2>Eye Protection (20-20-20)</h2>
          <p>
            Every 20 minutes of screen time, a subtle overlay appears for 20 seconds.
            Following the 20-20-20 rule helps prevent digital eye strain and blurred vision.
          </p>
        </section>
      </>
    )
  },
  'developer-guide': {
    title: 'Developer Guide',
    icon: <Code size={20} />,
    content: (
      <>
        <div className="eyebrow">Development</div>
        <h1>Developer Guide</h1>
        <p className="docs-lead">
          Built with Electron, React, and TypeScript. Arokiyam is open-source and welcoming contributions.
        </p>

        <section id="setup">
          <h2>Local Setup</h2>
          <p>Clone the repository and install dependencies using Bun or NPM.</p>
          <div className="docs-code-block">
            <pre>
              <code>{`git clone https://github.com/anburocky3/arokiyam-app
cd arokiyam-app
bun install
bun run dev`}</code>
            </pre>
          </div>
        </section>

        <section id="tech-stack">
          <h2>Our Tech Stack</h2>
          <ul className="docs-stack">
            <li><strong>Electron:</strong> Native desktop shell</li>
            <li><strong>React:</strong> UI Layer</li>
            <li><strong>TypeScript:</strong> Type safety</li>
            <li><strong>Bun:</strong> Blazing fast runtime & bundler</li>
            <li><strong>Tailwind:</strong> Utility-first styling</li>
          </ul>
        </section>
      </>
    )
  }
};

const DocsSidebar = ({ activeTab, setActiveTab }) => {
  return (
    <aside className="docs-sidebar">
      <nav>
        {Object.entries(DOCS_CONTENT).map(([key, item]) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`sidebar-link ${activeTab === key ? 'active' : ''}`}
          >
            {item.icon}
            {item.title}
            <ChevronRight size={16} className="chevron" />
          </button>
        ))}
      </nav>
    </aside>
  );
};

const Docs = () => {
  const [activeTab, setActiveTab] = useState('getting-started');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeTab]);

  const activeContent = DOCS_CONTENT[activeTab];
  const keys = Object.keys(DOCS_CONTENT);
  const currentIndex = keys.indexOf(activeTab);

  const prevTab = currentIndex > 0 ? keys[currentIndex - 1] : null;
  const nextTab = currentIndex < keys.length - 1 ? keys[currentIndex + 1] : null;

  return (
    <div className="docs-layout">
      {/* Mobile Toggle */}
      <button
        className="docs-mobile-toggle"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        aria-label="Toggle Documentation Menu"
      >
        {mobileMenuOpen ? <X /> : <Menu />}
        <span>Docs: {activeContent.title}</span>
      </button>

      {/* Sidebar Overlay for Mobile */}
      <div className={`docs-sidebar-overlay ${mobileMenuOpen ? 'open' : ''}`} onClick={() => setMobileMenuOpen(false)}>
        {/* <DocsSidebar activeTab={activeTab} setActiveTab={(tab) => { setActiveTab(tab); setMobileMenuOpen(false); }} /> */}
      </div>

      <div className="docs-container container ">
        <DocsSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        <main className="docs-main content-area">
          <div className="docs-content reveal in">
            {activeContent.content}
          </div>

          {/* Navigation Buttons */}
          <div className="docs-nav-footer">
            {prevTab ? (
              <button className="nav-btn prev" onClick={() => setActiveTab(prevTab)}>
                <ArrowLeft size={18} />
                <div>
                  <span>Previous</span>
                  <strong>{DOCS_CONTENT[prevTab].title}</strong>
                </div>
              </button>
            ) : <div />}

            {nextTab ? (
              <button className="nav-btn next" onClick={() => setActiveTab(nextTab)}>
                <div>
                  <span>Next</span>
                  <strong>{DOCS_CONTENT[nextTab].title}</strong>
                </div>
                <ArrowRight size={18} />
              </button>
            ) : <div />}
          </div>
        </main>

        {/* Right Sidebar - On this page (Mockup) */}
        <aside className="docs-on-page">
          <h5>On This Page</h5>
          <ul>
            <li><a href="#introduction">Introduction</a></li>
            <li><a href="#installation">Installation</a></li>
            <li><a href="#first-launch">First Launch</a></li>
          </ul>
        </aside>
      </div>
    </div>
  );
};

export default Docs;
