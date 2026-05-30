import React from 'react';
import { ShieldCheck, Award, FileText, CheckCircle2, Bookmark, Compass, Star } from 'lucide-react';

export const Certifications: React.FC = () => {
  const row1Certificates = [
    { name: 'HACCP', desc: 'Food Safety Standard', icon: <ShieldCheck /> },
    { name: 'ISO 22000', desc: 'Quality Management', icon: <Award /> },
    { name: 'FSSAI', desc: 'Govt. of India Certified', icon: <CheckCircle2 /> },
    { name: 'BRCGS', desc: 'Global Standard', icon: <FileText /> },
    { name: 'BAP', desc: 'Aquaculture Practices', icon: <Bookmark /> },
    { name: 'FDA', desc: 'US Import Ready', icon: <Compass /> },
    { name: 'SMETA', desc: 'Ethical Sourcing', icon: <ShieldCheck /> },
  ];

  const row2Certificates = [
    { name: 'HALAL', desc: 'Islamic Quality Checked', icon: <CheckCircle2 /> },
    { name: 'IFS FOOD', desc: 'European Standard', icon: <Award /> },
    { name: 'FSSC 22000', desc: 'Safety System Cert', icon: <ShieldCheck /> },
    { name: 'ASC', desc: 'Responsible Aquaculture', icon: <Bookmark /> },
    { name: 'DUNS', desc: 'Global Registry', icon: <FileText /> },
    { name: 'AEO', desc: 'Customs & Logistics', icon: <Compass /> },
    { name: 'THREE STAR', desc: 'Export House Status', icon: <Star /> },
  ];

  // Double the lists to create a seamless infinite marquee effect
  const doubleRow1 = [...row1Certificates, ...row1Certificates];
  const doubleRow2 = [...row2Certificates, ...row2Certificates];

  return (
    <section id="certifications" className="certifications-section reveal">
      <div className="container">
        {/* Section Heading */}
        <div className="section-header cert-header">
          <h2 className="cert-title">
            Globally Certified. <span className="text-teal">Locally Committed.</span>
          </h2>
          <p className="cert-subtitle">
            Every product meets the highest international food safety standards.
          </p>
        </div>
      </div>

      {/* Marquee Container (Full Width) */}
      <div className="marquee-wrapper">
        {/* Row 1: Left Scroll */}
        <div className="marquee-container marquee-left-scroll">
          <div className="marquee-track track-left">
            {doubleRow1.map((cert, index) => (
              <div key={`r1-${index}`} className="cert-card">
                <div className="cert-card-icon">
                  {cert.icon}
                </div>
                <div className="cert-card-info">
                  <h3 className="cert-card-name">{cert.name}</h3>
                  <span className="cert-card-desc">{cert.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Right Scroll */}
        <div className="marquee-container marquee-right-scroll">
          <div className="marquee-track track-right">
            {doubleRow2.map((cert, index) => (
              <div key={`r2-${index}`} className="cert-card">
                <div className="cert-card-icon">
                  {cert.icon}
                </div>
                <div className="cert-card-info">
                  <h3 className="cert-card-name">{cert.name}</h3>
                  <span className="cert-card-desc">{cert.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
