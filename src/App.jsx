import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Nav from './components/layout/Nav';
import Hero from './components/hero/Hero';
import Metrics from './components/metrics/Metrics';
import ProductPreviews from './components/features/ProductPreviews';
import Features from './components/features/Features';
import Developer from './components/features/Developer';
import Platforms from './components/platforms/Platforms';
import ProblemVsSolution from './components/features/ProblemVsSolution';
import FAQ from './components/faq/FAQ';
import CTA from './components/common/CTA';
import Footer from './components/layout/Footer';
import Docs from './pages/Docs';
import { ThemeProvider } from './context/ThemeContext';
import './index.css';

const Home = () => {
  return (
    <>
      <Hero />
      <Metrics />
      <ProductPreviews />
      <Features />
      <Developer />
      <Platforms />
      <ProblemVsSolution />
      <FAQ />
      <CTA />
    </>
  );
};

// Scroll to top and re-initialize reveal observer on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);

    /* ── scroll reveal ── */
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    /* stagger grids */
    document
      .querySelectorAll(
        ".feats-grid, .previews-grid, .plats-wrap, .metrics-grid, .foot-main"
      )
      .forEach((g) => {
        [...g.children].forEach((c, i) => {
          if (!c.classList.contains("reveal")) c.classList.add("reveal");
          c.style.transitionDelay = i * 0.07 + "s";
        });
      });

    // Observe all elements with .reveal class
    const elements = document.querySelectorAll(".reveal");
    elements.forEach((el) => io.observe(el));

    return () => {
      elements.forEach((el) => io.unobserve(el));
    };
  }, [pathname]);

  return null;
};

function App() {
  return (
    <ThemeProvider>
      <Router>
        <ScrollToTop />
        <Nav />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/docs" element={<Docs />} />
          </Routes>
        </main>
        <Footer />
      </Router>
    </ThemeProvider>
  );
}

export default App;
