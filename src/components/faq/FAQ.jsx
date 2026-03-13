import React, { useState } from 'react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      q: "Is Arokiyam commercially licensed?",
      a: "Arokiyam is an open-source project licensed under MIT. It is free for both individual and commercial enterprise use, with no hidden telemetry, premium tiers, or data-collection protocols."
    },
    {
      q: "How is telemetry handled?",
      a: "Arokiyam employs uiohook-napi to analyze hardware output velocity locally. We never store or transmit keyboard content. All cognitive modeling is executed on-device to ensure absolute data sovereignty."
    },
    {
      q: "What platforms are supported?",
      a: "Arokiyam v1.0.6 supports Windows (Installer .exe), macOS (DMG), and Linux via AppImage (portable) and Debian package (.deb). All builds are available on the GitHub Releases page."
    },
    {
      q: "What is the Health Strictness Mode?",
      a: "Three modes govern how firmly break reminders are enforced. Basic allows freely skipping and snoozing. Medium limits snooze frequency — the recommended default. Health Conscious minimizes skip options for those who want breaks to be non-negotiable."
    },
    {
      q: "How do I contribute to Arokiyam?",
      a: "Fork the repository on GitHub, create a feature branch from main, and submit a PR. Please follow the commit style guide in the README. All PRs should pass lint and type checks before review."
    }
  ];

  return (
    <section className="section" id="faq" aria-labelledby="faq-heading">
      <div className="container">
        <div className="section-header center reveal">
          <div className="eyebrow">FAQ</div>
          <h2 id="faq-heading">Frequently Asked Questions</h2>
          <p>Everything you need to know before downloading.</p>
        </div>
        <div className="faq-list reveal" role="list">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`faq-item ${openIndex === index ? 'open' : ''}`} 
              role="listitem"
            >
              <button
                className="faq-q"
                aria-expanded={openIndex === index}
                aria-controls={`faq-a-${index}`}
                onClick={() => toggleFaq(index)}
              >
                {faq.q}
                <span className="faq-chevron">
                  <svg viewBox="0 0 24 24">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </span>
              </button>
              <div className="faq-a" id={`faq-a-${index}`} role="region">
                {index === 1 ? (
                  <>
                    Arokiyam uses
                    <code
                      style={{
                        color: 'var(--green)',
                        background: 'var(--green-lo)',
                        padding: '1px 5px',
                        borderRadius: '4px',
                        margin: '0 4px'
                      }}
                    >
                      uiohook-napi
                    </code>
                    to capture only the frequency and intensity of keyboard and
                    mouse activity — never the content of what you type. All data
                    stays on your device and is never transmitted anywhere.
                  </>
                ) : index === 3 ? (
                  <>
                    Three modes govern how firmly break reminders are enforced.
                    <strong style={{ color: 'var(--txt)', margin: '0 4px' }}>Basic</strong> allows freely
                    skipping and snoozing.
                    <strong style={{ color: 'var(--txt)', margin: '0 4px' }}>Medium</strong> limits snooze
                    frequency — the recommended default.
                    <strong style={{ color: 'var(--txt)', margin: '0 4px' }}>Health Conscious</strong>
                    minimizes skip options for those who want breaks to be
                    non-negotiable.
                  </>
                ) : index === 4 ? (
                    <>
                    Fork the repository on GitHub, create a feature branch from
                    <code
                      style={{
                        color: 'var(--green)',
                        background: 'var(--green-lo)',
                        padding: '1px 5px',
                        borderRadius: '4px',
                        margin: '0 4px'
                      }}
                    >
                      main
                    </code>
                    , and submit a PR. Please follow the commit style guide in the
                    README. All PRs should pass lint and type checks before review.
                  </>
                ) : (
                  faq.a
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
