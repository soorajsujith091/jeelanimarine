import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Phone, Anchor } from 'lucide-react';

interface NavbarProps {
  onOpenEnquiry: (productInterest?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenEnquiry }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDrawer = () => setIsDrawerOpen(!isDrawerOpen);
  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);

  const handleLinkClick = (id: string) => {
    setIsDrawerOpen(false);
    setIsDropdownOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <header className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
        <div className="navbar-container container">
          {/* Logo */}
          <a href="#hero" className="navbar-logo" onClick={(e) => { e.preventDefault(); handleLinkClick('hero'); }}>
            <div className="logo-icon-wrapper">
              <Anchor className="logo-icon" />
              <svg className="logo-wave" viewBox="0 0 100 20" fill="none">
                <path d="M0 10 Q25 20 50 10 T100 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <span className="logo-text">
              JEELANI <span className="logo-accent">MARINE</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="navbar-desktop-nav">
            <a href="#about" className="nav-link" onClick={(e) => { e.preventDefault(); handleLinkClick('about'); }}>Markets</a>
            
            {/* The Fleet Dropdown */}
            <div 
              className={`nav-dropdown-trigger ${isDropdownOpen ? 'active' : ''}`}
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <button className="nav-link dropdown-btn" onClick={toggleDropdown}>
                The Fleet <ChevronDown className="dropdown-chevron" />
              </button>
              {isDropdownOpen && (
                <div className="dropdown-menu">
                  <a href="#about" className="dropdown-item" onClick={(e) => { e.preventDefault(); handleLinkClick('about'); }}>
                    Heritage
                  </a>
                  <a href="#blog" className="dropdown-item" onClick={(e) => { e.preventDefault(); handleLinkClick('blog'); }}>
                    Chronicles
                  </a>
                </div>
              )}
            </div>

            <a href="#blog" className="nav-link" onClick={(e) => { e.preventDefault(); handleLinkClick('blog'); }}>Directories</a>
            <a href="#contact" className="nav-link" onClick={(e) => { e.preventDefault(); handleLinkClick('footer'); }}>Club</a>
          </nav>

          {/* Desktop Contact & CTA */}
          <div className="navbar-actions">
            <a href="tel:+912352232054" className="phone-link">
              <Phone size={16} />
              <span>+91 2352 232054</span>
            </a>
            <button className="btn btn-gold cta-btn" onClick={() => onOpenEnquiry()}>
              Inquire
            </button>
          </div>

          {/* Mobile Hamburger Icon */}
          <button className="mobile-hamburger" onClick={toggleDrawer} aria-label="Toggle Menu">
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* Mobile Drawer (Sheet) */}
      <div className={`mobile-drawer-overlay ${isDrawerOpen ? 'open' : ''}`} onClick={toggleDrawer}>
        <div className={`mobile-drawer ${isDrawerOpen ? 'open' : ''}`} onClick={(e) => e.stopPropagation()}>
          <div className="drawer-header">
            <span className="logo-text">
              JEELANI <span className="logo-accent">MARINE</span>
            </span>
            <button className="drawer-close" onClick={toggleDrawer} aria-label="Close Menu">
              <X size={24} />
            </button>
          </div>

          <nav className="drawer-nav">
            <a href="#hero" className="drawer-link" onClick={(e) => { e.preventDefault(); handleLinkClick('hero'); }}>Home</a>
            <a href="#about" className="drawer-link" onClick={(e) => { e.preventDefault(); handleLinkClick('about'); }}>About Us</a>
            
            <div className="drawer-submenu-group">
              <span className="drawer-submenu-title">Products</span>
              <div className="drawer-submenu-items">
                <a href="#products" className="drawer-submenu-link" onClick={(e) => { e.preventDefault(); handleLinkClick('products'); }}>Crustaceans</a>
                <a href="#products" className="drawer-submenu-link" onClick={(e) => { e.preventDefault(); handleLinkClick('products'); }}>Cephalopods</a>
                <a href="#products" className="drawer-submenu-link" onClick={(e) => { e.preventDefault(); handleLinkClick('products'); }}>Fish</a>
              </div>
            </div>

            <a href="#divisions" className="drawer-link" onClick={(e) => { e.preventDefault(); handleLinkClick('divisions'); }}>Divisions</a>
            <a href="#blog" className="drawer-link" onClick={(e) => { e.preventDefault(); handleLinkClick('blog'); }}>Blog</a>
            <a href="#contact" className="drawer-link" onClick={(e) => { e.preventDefault(); handleLinkClick('footer'); }}>Contact Us</a>
          </nav>

          <div className="drawer-footer">
            <a href="tel:+912352232054" className="drawer-phone-link">
              <Phone size={18} />
              <span>+91 2352 232054</span>
            </a>
            <button className="btn btn-gold drawer-cta" onClick={() => { toggleDrawer(); onOpenEnquiry(); }}>
              Inquire
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
