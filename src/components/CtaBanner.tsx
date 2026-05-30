import React from 'react';
import { Phone, Mail } from 'lucide-react';

interface CtaBannerProps {
  onOpenEnquiry: () => void;
}

export const CtaBanner: React.FC<CtaBannerProps> = ({ onOpenEnquiry }) => {
  return (
    <section className="cta-banner-section reveal">
      {/* Decorative Wave Overlay */}
      <div className="cta-banner-wave-overlay">
        <svg viewBox="0 0 1440 120" fill="none" preserveAspectRatio="none">
          <path d="M0,32L120,42.7C240,53,480,75,720,74.7C960,75,1200,53,1320,42.7L1440,32L1440,120L1320,120C1200,120,960,120,720,120C480,120,240,120,120,120L0,120Z" fill="rgba(0,180,216,0.03)" />
        </svg>
      </div>

      <div className="container cta-banner-container">
        <h2 className="cta-banner-title">
          Ready to Source Premium Seafood?
        </h2>
        <p className="cta-banner-subtitle">
          Join 372+ trusted partners across 59 countries. Let's grow together.
        </p>

        <div className="cta-banner-actions">
          <button className="btn btn-gold cta-banner-btn-enquiry" onClick={onOpenEnquiry}>
            <Mail size={16} style={{ marginRight: '8px' }} />
            Send an Enquiry
          </button>
          
          <a href="tel:+912352232054" className="btn cta-banner-btn-call">
            <Phone size={16} style={{ marginRight: '8px' }} />
            Call Us: +91 2352 232054
          </a>
        </div>
      </div>
    </section>
  );
};
