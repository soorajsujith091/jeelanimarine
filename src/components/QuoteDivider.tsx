export const QuoteDivider: React.FC = () => {
  return (
    <section className="quote-section reveal">
      <div className="container">
        {/* Compass/Anchor decorative logo */}
        <div className="quote-compass">
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="32" cy="32" r="28" stroke="#fff" strokeWidth="1" opacity="0.3" />
            <circle cx="32" cy="32" r="20" stroke="#fff" strokeWidth="0.5" opacity="0.2" />
            <line x1="32" y1="4" x2="32" y2="60" stroke="#fff" strokeWidth="0.5" opacity="0.3" />
            <line x1="4" y1="32" x2="60" y2="32" stroke="#fff" strokeWidth="0.5" opacity="0.3" />
            <path d="M32 8L35 28H29L32 8Z" fill="#B8945F" opacity="0.6" />
            <path d="M32 56L29 36H35L32 56Z" fill="#fff" opacity="0.4" />
            <circle cx="32" cy="32" r="3" fill="#B8945F" opacity="0.5" />
          </svg>
        </div>

        {/* Quote */}
        <p className="quote-text">
          "True navigation is not just knowing where you are, but honoring the legacy of where you came from."
        </p>

        {/* Stats */}
        <div className="quote-stats-row">
          <div className="quote-stat">
            <span className="quote-stat-number">120+</span>
            <span className="quote-stat-label">Active Fleet</span>
          </div>
          <div className="quote-stat">
            <span className="quote-stat-number accent">1894</span>
            <span className="quote-stat-label">Founded</span>
          </div>
          <div className="quote-stat">
            <span className="quote-stat-number">45</span>
            <span className="quote-stat-label">Global Ports</span>
          </div>
        </div>
      </div>
    </section>
  );
};
