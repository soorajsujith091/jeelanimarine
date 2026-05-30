import React from 'react';
import { Ship, ShieldAlert, Snowflake, Sprout, Compass, Store, TrendingUp, Settings, Wind, Truck } from 'lucide-react';

interface DivisionsProps {
  onOpenEnquiry: (divisionName: string) => void;
}

export const Divisions: React.FC<DivisionsProps> = ({ onOpenEnquiry }) => {
  const divisionsList = [
    {
      title: 'Seafood Export',
      icon: <Ship size={20} />,
      image: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=400&h=267&q=80',
      desc: 'Premium exports of sea-caught and aquaculture marine products worldwide.'
    },
    {
      title: 'QC Inspection Services',
      icon: <ShieldAlert size={20} />,
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=400&h=267&q=80',
      desc: 'Strict international quality audits and inspection before container sealing.'
    },
    {
      title: 'Cold Chain',
      icon: <Snowflake size={20} />,
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&h=267&q=80',
      desc: 'End-to-end temperature monitoring to maintain absolute seafood freshness.'
    },
    {
      title: 'Farm (Aquaculture)',
      icon: <Sprout size={20} />,
      image: 'https://images.unsplash.com/photo-1534353436294-0dbd4bdac845?auto=format&fit=crop&w=400&h=267&q=80',
      desc: 'Responsible breeding and farming of tiger shrimps and vannamei varieties.'
    },
    {
      title: 'Fishing Fleet',
      icon: <Compass size={20} />,
      image: 'https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?auto=format&fit=crop&w=400&h=267&q=80',
      desc: 'Deep-sea trawlers sourcing fresh squid, cuttlefish, and premium fish.'
    },
    {
      title: 'Domestic Seafood',
      icon: <Store size={20} />,
      image: 'https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=400&h=267&q=80',
      desc: 'Sourcing premium grade marine products for domestic wholesale markets.'
    },
    {
      title: 'Seafood Marketing',
      icon: <TrendingUp size={20} />,
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=400&h=267&q=80',
      desc: 'Strategic global distribution networks and marketing for seafood buyers.'
    },
    {
      title: 'Pre-Processing',
      icon: <Settings size={20} />,
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&h=267&q=80',
      desc: 'State-of-the-art grading, peeling, cleaning, and sorting shoreline units.'
    },
    {
      title: 'Ice Manufacturing',
      icon: <Wind size={20} />,
      image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=400&h=267&q=80',
      desc: 'Flake and tube ice systems supporting fleets and packing operations.'
    },
    {
      title: 'Transportation',
      icon: <Truck size={20} />,
      image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=400&h=267&q=80',
      desc: 'Custom reefer transport trucks executing express port transits.'
    }
  ];

  return (
    <section id="divisions" className="divisions-section reveal">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <span className="overline-text">Our Operations</span>
          <h2 className="divisions-heading">Our Divisions</h2>
          <p className="divisions-subtitle">
            A vertically integrated seafood powerhouse managing quality from catch to container.
          </p>
        </div>

        {/* 5-Column Grid */}
        <div className="divisions-grid">
          {divisionsList.map((div, index) => (
            <div key={index} className="division-card">
              {/* Image Container with Grayscale Effect */}
              <div className="division-image-wrapper">
                <img
                  src={div.image}
                  alt={div.title}
                  loading="lazy"
                  className="division-image"
                />
                <div className="division-icon-overlay">
                  {div.icon}
                </div>
              </div>

              {/* Body */}
              <div className="division-card-body">
                <h3 className="division-title">{div.title}</h3>
                <p className="division-desc" title={div.desc}>{div.desc}</p>
                <button
                  className="division-view-more"
                  onClick={() => onOpenEnquiry(div.title)}
                >
                  View More <span className="arrow">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
