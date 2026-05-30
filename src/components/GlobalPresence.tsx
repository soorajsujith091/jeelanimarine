import React, { useState } from 'react';

export const GlobalPresence: React.FC = () => {
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

  // List of export destinations
  const destinations = [
    { name: 'USA', flag: '🇺🇸', x: 180, y: 140 },
    { name: 'Canada', flag: '🇨🇦', x: 160, y: 100 },
    { name: 'Germany', flag: '🇩🇪', x: 420, y: 120 },
    { name: 'EU Region', flag: '🇪🇺', x: 440, y: 140 },
    { name: 'UAE', flag: '🇦🇪', x: 520, y: 190 },
    { name: 'South Africa', flag: '🇿🇦', x: 480, y: 320 },
    { name: 'China', flag: '🇨🇳', x: 640, y: 160 },
    { name: 'Thailand', flag: '🇹🇭', x: 660, y: 220 },
    { name: 'Japan', flag: '🇯🇵', x: 730, y: 150 },
    { name: 'Australia', flag: '🇦🇺', x: 740, y: 310 },
  ];

  // Headquarter location (India)
  const hq = { name: 'Ratnagiri, India (HQ)', x: 575, y: 210 };

  return (
    <section id="global" className="global-section reveal">
      <div className="container global-container">
        {/* Left Column — SVG Map */}
        <div className="global-map-column">
          <div className="map-wrapper">
            <svg viewBox="0 0 800 400" className="world-svg" xmlns="http://www.w3.org/2000/svg">
              {/* Stylized background continent shapes (simplified vectors for high aesthetic value) */}
              <g fill="#112240" stroke="#00B4D8" strokeWidth="0.4" strokeOpacity="0.4" fillOpacity="0.6">
                {/* North America */}
                <path d="M70,80 L180,70 L240,110 L220,160 L180,180 L140,190 L90,170 L60,130 Z" />
                {/* South America */}
                <path d="M180,210 L230,230 L250,280 L220,350 L190,370 L180,310 L160,250 Z" />
                {/* Greenland */}
                <path d="M230,30 L280,30 L260,60 L210,50 Z" />
                {/* Africa */}
                <path d="M380,190 L440,180 L480,210 L500,260 L480,330 L450,340 L430,290 L390,250 L370,210 Z" />
                {/* Europe */}
                <path d="M370,110 L440,80 L470,110 L440,160 L380,160 Z" />
                {/* Asia */}
                <path d="M470,110 L560,70 L720,80 L760,140 L720,230 L660,260 L590,260 L540,240 L500,160 Z" />
                {/* Australia */}
                <path d="M700,290 L750,290 L780,330 L730,360 L690,330 Z" />
              </g>

              {/* Ocean Grid lines for tech styling */}
              <line x1="0" y1="100" x2="800" y2="100" stroke="rgba(0,180,216,0.05)" strokeDasharray="5,5" />
              <line x1="0" y1="200" x2="800" y2="200" stroke="rgba(0,180,216,0.05)" strokeDasharray="5,5" />
              <line x1="0" y1="300" x2="800" y2="300" stroke="rgba(0,180,216,0.05)" strokeDasharray="5,5" />
              <line x1="200" y1="0" x2="200" y2="400" stroke="rgba(0,180,216,0.05)" strokeDasharray="5,5" />
              <line x1="400" y1="0" x2="400" y2="400" stroke="rgba(0,180,216,0.05)" strokeDasharray="5,5" />
              <line x1="600" y1="0" x2="600" y2="400" stroke="rgba(0,180,216,0.05)" strokeDasharray="5,5" />

              {/* Export routes from HQ (India) */}
              <g stroke="var(--color-accent-teal)" strokeWidth="0.8" strokeDasharray="4,4" opacity="0.35">
                {destinations.map((d, index) => (
                  <path
                    key={`route-${index}`}
                    d={`M ${hq.x} ${hq.y} Q ${(hq.x + d.x) / 2} ${(hq.y + d.y) / 2 - 40} ${d.x} ${d.y}`}
                    fill="none"
                  />
                ))}
              </g>

              {/* Pulsing Dot Hotspots */}
              {destinations.map((d, index) => (
                <g
                  key={`dot-${index}`}
                  className="map-hotspot"
                  onMouseEnter={() => setActiveTooltip(d.name)}
                  onMouseLeave={() => setActiveTooltip(null)}
                  style={{ cursor: 'pointer' }}
                >
                  {/* Ripple Rings */}
                  <circle cx={d.x} cy={d.y} r="8" className="ripple-ring-1" />
                  <circle cx={d.x} cy={d.y} r="14" className="ripple-ring-2" />
                  <circle cx={d.x} cy={d.y} r="20" className="ripple-ring-3" />
                  {/* Center Dot */}
                  <circle cx={d.x} cy={d.y} r="4.5" fill="var(--color-accent-teal)" />
                </g>
              ))}

              {/* HQ Marker (India - Gold) */}
              <g
                className="map-hotspot hq-hotspot"
                onMouseEnter={() => setActiveTooltip(hq.name)}
                onMouseLeave={() => setActiveTooltip(null)}
              >
                <circle cx={hq.x} cy={hq.y} r="9" className="ripple-ring-gold" />
                <circle cx={hq.x} cy={hq.y} r="5" fill="var(--color-accent-gold)" />
              </g>
            </svg>

            {/* Custom Tooltip */}
            {activeTooltip && (
              <div
                className="map-tooltip"
                style={{
                  left: `${
                    activeTooltip === hq.name
                      ? hq.x / 8
                      : (destinations.find((d) => d.name === activeTooltip)?.x ?? 0) / 8
                  }%`,
                  top: `${
                    activeTooltip === hq.name
                      ? hq.y / 4
                      : (destinations.find((d) => d.name === activeTooltip)?.y ?? 0) / 4
                  }%`,
                }}
              >
                {activeTooltip === hq.name ? '🏢 ' : '🚢 Export to '}
                {activeTooltip}
              </div>
            )}
          </div>
        </div>

        {/* Right Column — Info & Badges */}
        <div className="global-info-column">
          <span className="overline-text">Where We Ship</span>
          <h2 className="global-heading">Connecting Oceans to Continents</h2>
          
          <p className="global-description-text">
            From our strategic headquarters in Ratnagiri along India's rich west coast, we have established a highly resilient, temperature-controlled cold chain network. We ensure that premium, sea-fresh seafood lands on processing and dining tables across major global hubs in pristine condition.
          </p>

          {/* Badges Grid */}
          <div className="destination-badge-grid">
            {destinations.map((d, index) => (
              <div key={index} className="destination-badge">
                <span className="dest-flag">{d.flag}</span>
                <span className="dest-name">{d.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
