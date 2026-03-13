import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Youtube, Twitter, Disc, Heart, ExternalLink, Shield, Cpu, Atom } from 'lucide-react';

const Footer = () => {
  return (
    <footer role="contentinfo" className="enterprise-footer">
      <div className="container">
        <div className="foot-main">
          {/* Brand */}
          <div className="foot-brand">
            <Link to="/" className="foot-logo" aria-label="Arokiyam home">
              <div className="nav-logo-mark" aria-hidden="true">
                <img src="/logo.png" alt="" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
              </div>
              <span className="font-outfit font-bold tracking-tight">Arokiyam</span>
            </Link>
            <p className="foot-tagline">
              The open-source standard for developer cognitive wellness. 
              Engineered for focus, built for performance.
            </p>
            <div className="foot-socials" aria-label="Social links">
              <a href="https://github.com/anburocky3/arokiyam-app" target="_blank" rel="noopener noreferrer" className="soc-btn" aria-label="GitHub">
                <Github size={18} />
              </a>
              <a href="https://discord.gg/6ktMR65YMy" target="_blank" rel="noopener noreferrer" className="soc-btn" aria-label="Discord">
                <Disc size={18} />
              </a>
              <a href="https://www.youtube.com/c/cyberdudenetworks" target="_blank" rel="noopener noreferrer" className="soc-btn" aria-label="YouTube">
                <Youtube size={18} />
              </a>
              <a href="https://twitter.com/anburocky3" target="_blank" rel="noopener noreferrer" className="soc-btn" aria-label="Twitter">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          <nav className="foot-col" aria-label="Product links">
            <h5>Product</h5>
            <ul>
              <li><a href="/#features">Features</a></li>
              <li><a href="/#platforms">Download</a></li>
              <li>
                <a href="https://github.com/anburocky3/arokiyam-app/releases" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1">
                  Releases <ExternalLink size={12} />
                </a>
              </li>
              <li><Link to="/docs">Documentation</Link></li>
              <li><a href="/#faq">Help Center</a></li>
            </ul>
          </nav>

          <nav className="foot-col" aria-label="Developer links">
            <h5>Engineers</h5>
            <ul>
              <li>
                <a href="https://github.com/anburocky3/arokiyam-app" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1">
                  Repository <ExternalLink size={12} />
                </a>
              </li>
              <li>
                <a href="https://github.com/anburocky3/arokiyam-app/pulls" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1">
                  Contribute <ExternalLink size={12} />
                </a>
              </li>
              <li><a href="/#developer">Tech Stack</a></li>
              <li>
                <a href="https://github.com/anburocky3/arokiyam-app/blob/main/LICENSE" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1">
                  MIT License <ExternalLink size={12} />
                </a>
              </li>
            </ul>
          </nav>

          <nav className="foot-col" aria-label="Community links">
            <h5>Collective</h5>
            <ul>
              <li><a href="https://discord.gg/6ktMR65YMy" target="_blank" rel="noopener noreferrer">Discord Community</a></li>
              <li><a href="https://www.youtube.com/c/cyberdudenetworks" target="_blank" rel="noopener noreferrer">CyberDude Channel</a></li>
              <li><a href="https://anbuselvan-annamalai.com" target="_blank" rel="noopener noreferrer">Author</a></li>
              <li>
                <a href="https://github.com/anburocky3/arokiyam-app/stargazers" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1">
                  Star on GitHub <ExternalLink size={12} />
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="foot-bottom">
          <div className="foot-copy">
            © 2026 Arokiyam Enterprise. Open Source MIT.
          </div>
          <div className="foot-made">
            Engineered with <Heart size={14} className="text-rose inline" /> by{' '}
            <a href="https://anbuselvan-annamalai.com" target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">
              Anbuselvan Rocky
            </a>
          </div>
          <div className="foot-badges" aria-label="Tech stack">
            <span className="f-badge"><Cpu size={12} /> Electron</span>
            <span className="f-badge"><Atom size={12} /> React</span>
            <span className="f-badge"><Shield size={12} /> v1.0.6</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
