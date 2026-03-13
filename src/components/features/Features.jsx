import React from 'react';
import { Brain, Battery, Timer, Eye, Droplets, Coffee, Target, Zap, Bell, CheckCircle2 } from 'lucide-react';

const Features = () => {
  return (
    <section className="section" id="features" aria-labelledby="features-heading">
      <div className="container">
        <div className="section-header center reveal">
          <div className="eyebrow">Enterprise Suite</div>
          <h2 id="features-heading">
            Precision Engineering for <br />Cognitive Sustainability
          </h2>
          <p>
            An invisible, high-performance layer that manages your wellness 
            without interrupting your flow.
          </p>
        </div>
        <div className="feats-grid">
          <article className="feat reveal">
            <div className="feat-chip g"><Brain size={20} /></div>
            <h3>Cognitive Signal Analysis</h3>
            <p>
              Hardware-level monitoring of input velocity to detect 
              fatigue signatures before they impact your output.
            </p>
          </article>
          <article className="feat reveal">
            <div className="feat-chip g"><Battery size={20} /></div>
            <h3>Biometric Capacity Modeling</h3>
            <p>
              An adaptive health battery that models real-time cognitive capacity, 
              orchestrating recovery when the engineering load is highest.
            </p>
          </article>
          <article className="feat reveal">
            <div className="feat-chip g"><Timer size={20} /></div>
            <h3>Adaptive Interruption Protocols</h3>
            <p>
              Intelligently staggered break cycles designed to mitigate habituation 
              and maintain high behavioral compliance.
            </p>
          </article>
          <article className="feat purple reveal">
            <div className="feat-chip p"><Eye size={20} /></div>
            <h3>Dynamic Ocular Safeguarding</h3>
            <p>
              Automated visual reset cycles to maintain optimal macular hydration 
              and neutralize the effects of prolonged focal convergence.
            </p>
          </article>
          <article className="feat blue reveal">
            <div className="feat-chip b"><Droplets size={20} /></div>
            <h3>Hydration Optimization</h3>
            <p>
              Smart fluid intake reminders synchronized with activity 
              intensity to maintain optimal cognitive hydration levels.
            </p>
          </article>
          <article className="feat orange reveal">
            <div className="feat-chip o"><Coffee size={20} /></div>
            <h3>Peak State Nutrition</h3>
            <p>
              Coordinated nutrient and hydration prompts to sustain 
              energy without the crash of over-caffeination.
            </p>
          </article>
          <article className="feat reveal">
            <div className="feat-chip g"><Target size={20} /></div>
            <h3>Operational Modes</h3>
            <p>
              Programmable strictness levels to match your current 
              deadline pressure and behavioral goals.
            </p>
            <div className="feat-tags">
              <span className="ftag">Focused</span>
              <span className="ftag o">Balanced</span>
              <span className="ftag g">Full Wellness</span>
            </div>
          </article>
          <article className="feat reveal">
            <div className="feat-chip g"><Zap size={20} /></div>
            <h3>Instant Wellness Hooks</h3>
            <p>
              Direct system access to trigger immediate wellness protocols 
              independent of automated scheduling.
            </p>
          </article>
          <article className="feat reveal">
            <div className="feat-chip g"><Bell size={20} /></div>
            <h3>Native System Integration</h3>
            <p>
              Low-overhead background execution with native OS notification 
              bridging for a seamless enterprise experience.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Features;
