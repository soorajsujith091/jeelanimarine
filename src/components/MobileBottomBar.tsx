import React from 'react';
import { Phone, Mail } from 'lucide-react';

interface MobileBottomBarProps {
  onOpenEnquiry: () => void;
}

export const MobileBottomBar: React.FC<MobileBottomBarProps> = ({ onOpenEnquiry }) => {
  return (
    <div className="mobile-bottom-bar">
      <a href="tel:+912352232054" className="mobile-bar-btn call-btn">
        <Phone size={16} />
        <span>Call Us</span>
      </a>
      <button className="mobile-bar-btn enquiry-btn" onClick={onOpenEnquiry}>
        <Mail size={16} />
        <span>Enquiry</span>
      </button>
    </div>
  );
};
