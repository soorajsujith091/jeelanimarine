import { Anchor, Globe } from 'lucide-react';

interface AboutProps {
  onOpenEnquiry: () => void;
}

export const About: React.FC<AboutProps> = ({ onOpenEnquiry }) => {
  return (
    <section id="about" className="about-section reveal">
      <div className="container about-container">
        {/* Left Column — Editorial Text */}
        <div className="about-story">
          <span className="overline-text">Centuries of Legacy</span>
          <h2 className="about-heading">Crafted for the Open Sea</h2>

          <div className="about-story-text">
            <p>
              Our roots began in 1894 as a small family-run fleet in
              Ratnagiri. Today Jeelani Marine represents the gold
              standard in maritime logistics and nautical
              craftsmanship, bridging the gap between historical
              tradition and future-ready technologies.
            </p>
          </div>

          {/* Icon Bullet Points */}
          <div className="about-features-grid">
            <div className="about-feature-card">
              <div className="about-card-icon-wrapper">
                <Anchor className="about-card-icon" />
              </div>
              <div>
                <h3 className="about-card-title">Three-Masted Resilience</h3>
                <p className="about-card-desc">
                  Preserving the critical traditions of ship building
                  and navigation, passed through four generations.
                </p>
              </div>
            </div>

            <div className="about-feature-card">
              <div className="about-card-icon-wrapper">
                <Globe className="about-card-icon" />
              </div>
              <div>
                <h3 className="about-card-title">Global Footprint</h3>
                <p className="about-card-desc">
                  Connecting major international ports with the
                  reliability and speed of a modern commercial giant.
                </p>
              </div>
            </div>
          </div>

          <a href="#contact" className="about-story-link" onClick={(e) => { e.preventDefault(); onOpenEnquiry(); }}>
            Read Full Story <span className="arrow">→</span>
          </a>
        </div>

        {/* Right Column — B&W Maritime Photo */}
        <div className="about-image-column">
          <img
            src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&h=750&q=80"
            alt="Maritime captain heritage"
            className="about-hero-photo"
            loading="lazy"
            style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(100%) contrast(1.1)', borderRadius: '4px' }}
          />
        </div>
      </div>
    </section>
  );
};
