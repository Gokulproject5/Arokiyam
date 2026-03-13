import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Github, Download, Menu, X } from 'lucide-react';
import ThemeToggle from '../common/ThemeToggle';

const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header role="banner" className={`nav-wrapper ${scrolled ? 'is-scrolled' : ''}`}>
      <nav id="nav" aria-label="Main navigation">
        <div className="nav-inner">
          <Link to="/" className="nav-logo" aria-label="Arokiyam home">
            <div className="nav-logo-mark" aria-hidden="true">
              <img src="/logo.png" alt="" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
            <span className="font-outfit font-bold tracking-tight">Arokiyam</span>
          </Link>
          
          <div className={`nav-menu ${mobileMenuOpen ? 'is-open' : ''}`} role="menubar">
            <a href="/#features" role="menuitem" onClick={() => setMobileMenuOpen(false)}>Features</a>
            <a href="/#developer" role="menuitem" onClick={() => setMobileMenuOpen(false)}>Developer</a>
            <a href="/#platforms" role="menuitem" onClick={() => setMobileMenuOpen(false)}>Platforms</a>
            <a href="/#faq" role="menuitem" onClick={() => setMobileMenuOpen(false)}>FAQ</a>
            <Link to="/docs" role="menuitem" onClick={() => setMobileMenuOpen(false)}>Docs</Link>
          </div>

          <div className="nav-actions">
            <ThemeToggle />
            <a
              href="https://github.com/anburocky3/arokiyam-app"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-gh-link"
              aria-label="View on GitHub"
            >
              <Github size={18} />
              <span className="hide-mobile">Source</span>
            </a>
            <a href="#platforms" className="btn btn-primary btn-sm">
              <Download size={14} />
              <span>Get Started</span>
            </a>
            <button 
              className="nav-mobile-toggle" 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Nav;
