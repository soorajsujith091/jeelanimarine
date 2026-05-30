interface FooterProps {
  onOpenEnquiry: (subject?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenEnquiry }) => {
  return (
    <footer className="footer-section">
      <div className="container footer-container">
        {/* Centered Logotype */}
        <a href="#hero" className="footer-logo" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
          JEELANI <span className="logo-accent">MARINE</span>
        </a>

        {/* Horizontal Links */}
        <div className="footer-bottom-links" style={{ marginTop: '8px' }}>
          <a href="#terms" onClick={(e) => { e.preventDefault(); onOpenEnquiry('Terms & Conditions'); }}>Terms & Conditions</a>
          <span className="separator">·</span>
          <a href="#privacy" onClick={(e) => { e.preventDefault(); onOpenEnquiry('Privacy Policy'); }}>Privacy Policy</a>
          <span className="separator">·</span>
          <a href="#marine" onClick={(e) => { e.preventDefault(); onOpenEnquiry('Marine Law'); }}>Marine Law</a>
          <span className="separator">·</span>
          <a href="#legality" onClick={(e) => { e.preventDefault(); onOpenEnquiry('Legality'); }}>Legality</a>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom-bar">
        <div className="container footer-bottom-container">
          <p className="copyright-text">
            © {new Date().getFullYear()} Jeelani Marine. All Rights Reserved. Navigational Excellence Guaranteed.
          </p>

          {/* Small social icons */}
          <div className="footer-social-bottom">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
