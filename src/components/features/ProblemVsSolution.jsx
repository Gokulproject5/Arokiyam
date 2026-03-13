import React from 'react';

const ProblemVsSolution = () => {
  return (
    <section
      className="section"
      style={{
        background: 'var(--bg-raise)',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
      }}
      aria-labelledby="compare-heading"
    >
      <div className="container">
        <div className="section-header center reveal">
          <div className="eyebrow">Why It Matters</div>
          <h2 id="compare-heading">
            Identifying Systemic Friction.<br />Architecting Solutions.
          </h2>
          <p>
            Arokiyam addresses the six most common health issues developers
            face during long coding sessions.
          </p>
        </div>
        <div className="compare-wrap reveal">
          <table
            className="compare-table"
            role="table"
            aria-label="Problem and solution comparison"
          >
            <thead>
              <tr>
                <th className="col-problem" scope="col">The Problem</th>
                <th scope="col" style={{ width: '52px' }}></th>
                <th className="col-solution" scope="col">Arokiyam's Solution</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Micro-fatigue from prolonged focal convergence</td>
                <td className="col-icon"><span className="sol">✓</span></td>
                <td>Automated visual resets using 20-20-20 protocols</td>
              </tr>
              <tr>
                <td>Sub-optimal hydration during intense cognitive load</td>
                <td className="col-icon"><span className="sol">✓</span></td>
                <td>Intelligent fluid-intake telemetry and alerting</td>
              </tr>
              <tr>
                <td>Cognitive depletion signatures in high-velocity output</td>
                <td className="col-icon"><span className="sol">✓</span></td>
                <td>Biometric modeled battery with guided resets</td>
              </tr>
              <tr>
                <td>Operational fatigue beyond sustainable throughput limits</td>
                <td className="col-icon"><span className="sol">✓</span></td>
                <td>
                  Non-linear alert scheduling to mitigate habituation
                </td>
              </tr>
              <tr>
                <td>Energy crashes and afternoon slumps</td>
                <td className="col-icon"><span className="sol">✓</span></td>
                <td>
                  Focus drink reminders to maintain steady energy levels
                </td>
              </tr>
              <tr>
                <td>Repetitive rigid reminders becoming background noise</td>
                <td className="col-icon"><span className="sol">✓</span></td>
                <td>
                  Intelligently randomized timing that always feels natural
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default ProblemVsSolution;
