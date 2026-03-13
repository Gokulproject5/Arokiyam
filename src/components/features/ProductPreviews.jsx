import React from 'react';

const ProductPreviews = () => {
  return (
    <section
      className="section previews-section"
      aria-labelledby="previews-heading"
    >
      <div className="container">
        <div className="section-header center reveal">
          <div className="eyebrow">Wellness Overlays</div>
          <h2 id="previews-heading">
            Designed to Protect Your Health<br />While You Work
          </h2>
          <p>
            Four guided overlays that interrupt gently, lead purposefully, and
            get out of your way fast.
          </p>
        </div>
        <div className="previews-grid reveal">
          <article className="prev-card prev-green">
            <div className="prev-overlay">
              <span className="prev-ico">👁</span>
              <div className="prev-timer g">00:20</div>
              <div className="prev-hint">Blink slowly and look 20 feet away</div>
              <span className="prev-badge g">Eye Protection</span>
            </div>
            <h3>Blink Reminder</h3>
            <p>
              20-20-20 technique to reduce eye strain and prevent dry eye
              syndrome.
            </p>
          </article>
          <article className="prev-card prev-orange">
            <div className="prev-overlay">
              <span className="prev-ico">☕</span>
              <div className="prev-timer o">Sip Time</div>
              <div className="prev-hint">Stay energized — grab your drink</div>
              <span className="prev-badge o">Focus Drink</span>
            </div>
            <h3>Focus Drink</h3>
            <p>
              Scheduled prompts to refuel with coffee, tea, or juice during
              long sessions.
            </p>
          </article>
          <article className="prev-card prev-blue">
            <div className="prev-overlay">
              <span className="prev-ico">💧</span>
              <div className="prev-timer b">Hydrate</div>
              <div className="prev-hint">Drink 200ml of water now</div>
              <span className="prev-badge b">Hydration</span>
            </div>
            <h3>Hydration Lock</h3>
            <p>
              Regular water reminders to maintain cognitive function and
              energy levels.
            </p>
          </article>
          <article className="prev-card prev-purple">
            <div className="prev-overlay">
              <span className="prev-ico">⚡</span>
              <div className="prev-timer p">01:30</div>
              <div className="prev-hint">Stand, stretch, breathe deeply</div>
              <span className="prev-badge p">Energy Reset</span>
            </div>
            <h3>Energy Reset</h3>
            <p>
              Guided movement breaks to flush mental fatigue and restore full
              focus.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
};

export default ProductPreviews;
