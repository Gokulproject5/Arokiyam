import React from 'react';

const Platforms = () => {
  return (
    <section
      className="section"
      id="platforms"
      aria-labelledby="platforms-heading"
    >
      <div className="container">
        <div className="section-header center reveal">
          <div className="eyebrow">Download</div>
          <h2 id="platforms-heading">
            Works Everywhere.<br />Download for Your Platform.
          </h2>
          <p>
            Free forever. No account. No telemetry. Pick your platform and get
            started in seconds.
          </p>
        </div>

        {/* Version badge bar */}
        <div className="dl-version-bar reveal">
          <span className="dl-ver-tag">
            <span className="dl-ver-dot"></span>Latest Stable
          </span>
          <strong>v1.0.6</strong>
          <span className="dl-sep"></span>
          <span>Released March 2026</span>
          <span className="dl-sep"></span>
          <span>MIT License</span>
          <span className="dl-sep"></span>
          <span>Built with Electron + React + TypeScript</span>
        </div>

        {/* Three-panel grid */}
        <div className="plats-wrap reveal">
          {/* WINDOWS */}
          <article
            className="plat-panel pp-win"
            aria-labelledby="plat-win-heading"
          >
            <div className="plat-head">
              <div className="plat-os-icon" aria-hidden="true">
                <svg
                  viewBox="0 0 28 28"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M3 4.8L13.2 3.3V13.2H3V4.8Z" fill="#0078d4" />
                  <path d="M14.4 3.1L25 1.5V13.2H14.4V3.1Z" fill="#0078d4" />
                  <path d="M3 14.4H13.2V24.2L3 22.7V14.4Z" fill="#0078d4" />
                  <path
                    d="M14.4 14.4H25V26.1L14.4 24.5V14.4Z"
                    fill="#0078d4"
                  />
                </svg>
              </div>
              <div className="plat-head-text">
                <h3 id="plat-win-heading">Windows</h3>
                <p className="plat-desc">Windows 10 / 11 · x64</p>
              </div>
            </div>
            <div className="plat-features">
              <div className="plat-feat">
                Native Windows installer with silent mode
              </div>
              <div className="plat-feat">
                System tray &amp; auto-start on login
              </div>
              <div className="plat-feat">Windows 10 / 11 toast notifications</div>
              <div className="plat-feat">
                Low background CPU &amp; memory usage
              </div>
            </div>
            <div className="plat-dl-zone">
              <a
                href="https://github.com/anburocky3/arokiyam-app/releases/download/v1.0.6/arokiyam-1.0.6-setup.exe"
                className="dl-btn-primary"
                aria-label="Download Arokiyam installer for Windows"
              >
                <div className="dl-btn-icon">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 4v12M8 16l4 4 4-4" />
                    <path d="M4 20h16" />
                  </svg>
                </div>
                <div className="dl-btn-body">
                  <div className="dl-type">Windows Installer</div>
                  <div className="dl-filename">arokiyam-1.0.6-setup.exe</div>
                </div>
                <div className="dl-btn-arrow">
                  <svg viewBox="0 0 24 24">
                    <path d="M7 17L17 7M7 7h10v10" />
                  </svg>
                </div>
              </a>
            </div>
          </article>

          {/* MACOS */}
          <article
            className="plat-panel pp-mac"
            aria-labelledby="plat-mac-heading"
          >
            <div className="plat-head">
              <div className="plat-os-icon" aria-hidden="true">
                <svg
                  viewBox="0 0 28 28"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M18.5 2C17 3.5 15.8 5.7 16.2 8c2.4-.1 4.8-1.7 6-3.5C21 2.5 19 1.5 18.5 2z"
                    fill="#ccc"
                  />
                  <path
                    d="M22.5 8.8c-1.3-.1-3.5.4-5.1 1.9-1.7 1.5-2.6 3.7-2.3 6.2.3 2.3 1.4 4.5 3.2 5.9.8.6 1.8 1.2 2.9 1.2.8 0 1.5-.3 2.1-.6.4-.2 1.1-.5 1.7-.5.6 0 1.2.3 1.6.5.6.3 1.2.6 2 .6 1.2 0 2.3-.7 3.1-1.3 1.1-.9 2-2.2 2.4-3.5-1.9-.8-3.2-2.9-3.1-5.1.1-1.9 1.1-3.5 2.7-4.4-.9-1.8-2.6-3-4.4-3.3-.7-.1-1.4-.1-2.1.2-.5.2-1.3.5-2 .5-.7 0-1.4-.2-2-.4-.5-.2-1-.4-1.7-.4z"
                    fill="#ccc"
                  />
                </svg>
              </div>
              <div className="plat-head-text">
                <h3 id="plat-mac-heading">macOS</h3>
                <p className="plat-desc">
                  macOS 11+ · Universal (Intel + Apple Silicon)
                </p>
              </div>
            </div>
            <div className="plat-features">
              <div className="plat-feat">
                Universal binary — Intel &amp; Apple Silicon
              </div>
              <div className="plat-feat">Login Items auto-start support</div>
              <div className="plat-feat">Native macOS notification centre</div>
              <div className="plat-feat">Signed &amp; notarized DMG package</div>
            </div>
            <div className="plat-dl-zone">
              <a
                href="https://github.com/anburocky3/arokiyam-app/releases/download/v1.0.6/arokiyam-1.0.6.dmg"
                className="dl-btn-primary"
                aria-label="Download Arokiyam DMG for macOS"
              >
                <div className="dl-btn-icon">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 4v12M8 16l4 4 4-4" />
                    <path d="M4 20h16" />
                  </svg>
                </div>
                <div className="dl-btn-body">
                  <div className="dl-type">macOS Disk Image</div>
                  <div className="dl-filename">arokiyam-1.0.6.dmg</div>
                </div>
                <div className="dl-btn-arrow">
                  <svg viewBox="0 0 24 24">
                    <path d="M7 17L17 7M7 7h10v10" />
                  </svg>
                </div>
              </a>
            </div>
          </article>

          {/* LINUX */}
          <article
            className="plat-panel pp-lnx"
            aria-labelledby="plat-lnx-heading"
          >
            <div className="plat-head">
              <div className="plat-os-icon" aria-hidden="true">
                <svg
                  viewBox="0 0 28 28"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M14 2C7.37 2 2 7.37 2 14s5.37 12 12 12 12-5.37 12-12S20.63 2 14 2z"
                    fill="none"
                    stroke="#f97316"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M11 10.5c0-1.66 1.34-3 3-3s3 1.34 3 3c0 1.2-.71 2.24-1.73 2.73L15 19h-2l-.27-5.77A3 3 0 0111 10.5z"
                    fill="#f97316"
                    opacity=".8"
                  />
                  <path
                    d="M10 21h8"
                    stroke="#f97316"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div className="plat-head-text">
                <h3 id="plat-lnx-heading">Linux</h3>
                <p className="plat-desc">
                  Ubuntu, Debian, Fedora &amp; more · x64
                </p>
              </div>
            </div>
            <div className="plat-features">
              <div className="plat-feat">
                AppImage — portable, no install required
              </div>
              <div className="plat-feat">DEB package for apt-based systems</div>
              <div className="plat-feat">XDG desktop auto-start support</div>
              <div className="plat-feat">
                libnotify desktop notification support
              </div>
            </div>
            <div className="plat-dl-zone">
              <a
                href="https://github.com/anburocky3/arokiyam-app/releases/download/v1.0.6/arokiyam-1.0.6.AppImage"
                className="dl-btn-primary"
                aria-label="Download Arokiyam AppImage for Linux"
              >
                <div className="dl-btn-icon">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 4v12M8 16l4 4 4-4" />
                    <path d="M4 20h16" />
                  </svg>
                </div>
                <div className="dl-btn-body">
                  <div className="dl-type">AppImage · Portable</div>
                  <div className="dl-filename">arokiyam-1.0.6.AppImage</div>
                </div>
                <div className="dl-btn-arrow">
                  <svg viewBox="0 0 24 24">
                    <path d="M7 17L17 7M7 7h10v10" />
                  </svg>
                </div>
              </a>
              <a
                href="https://github.com/anburocky3/arokiyam-app/releases/download/v1.0.6/arokiyam-1.0.6-amd64.deb"
                className="dl-btn-alt"
                aria-label="Download Arokiyam DEB package for Linux"
              >
                <span>arokiyam-1.0.6-amd64.deb — Debian / Ubuntu</span>
                <svg viewBox="0 0 24 24">
                  <path d="M7 17L17 7M7 7h10v10" />
                </svg>
              </a>
            </div>
          </article>
        </div>
        {/* /plats-wrap */}

        {/* Release notes strip */}
        <div className="dl-release-strip reveal">
          <a
            href="https://github.com/anburocky3/arokiyam-app/releases"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg viewBox="0 0 24 24">
              <path
                d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
              />
            </svg>
            View all releases
          </a>
          <div className="dl-sep"></div>
          <a
            href="https://github.com/anburocky3/arokiyam-app/blob/main/README.md"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg viewBox="0 0 24 24">
              <path
                d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"
              />
              <polyline points="14 2 14 8 20 8" />
            </svg>
            Read the docs
          </a>
          <div className="dl-sep"></div>
          <a
            href="https://github.com/anburocky3/arokiyam-app/issues"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            Report an issue
          </a>
          <div className="dl-sep"></div>
          <a
            href="https://github.com/anburocky3/arokiyam-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg viewBox="0 0 24 24">
              <polygon
                points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
              />
            </svg>
            Star on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Platforms;
