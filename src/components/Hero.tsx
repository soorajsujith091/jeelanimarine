interface HeroProps {
  onOpenEnquiry: () => void;
  onExploreProducts: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenEnquiry, onExploreProducts }) => {
  return (
    <section id="hero" className="hero-section">
      <div className="container hero-container">
        <div className="hero-content reveal active">
          {/* Eyebrow Badge */}
          <div className="hero-badge-wrapper">
            <span className="hero-badge">EST. 1894</span>
          </div>

          {/* Heading */}
          <h1 className="hero-title">
            Navigating the Tides of<br />
            <span className="text-gradient-teal">Global Excellence.</span>
          </h1>

          {/* Subheading */}
          <p className="hero-subtitle">
            A century of maritime mastery forged in the coastal waters of
            Ratnagiri, we've been travelling the global horizons with
            ocean-protecting past and modernist marine spirit.
          </p>

          {/* Action Buttons */}
          <div className="hero-actions">
            <button className="btn hero-btn-explore" onClick={onExploreProducts}>
              Explore Heritage
            </button>
            <button className="btn hero-btn-contact" onClick={onOpenEnquiry}>
              The Archives
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
