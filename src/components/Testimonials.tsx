import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const testimonials = [
    {
      quote: "Quality and sustainability are critical for our brand, and Jeelani Marine delivers consistently. Their seafood products have been an absolute hit in the Australian market.",
      name: "Jessica Lee",
      role: "Global Importer",
      country: "Australia",
      flag: "🇦🇺",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80"
    },
    {
      quote: "The diversity and freshness of cephalopods and shrimps supplied by Jeelani Marine has elevated our business. Their logistical speed from Ratnagiri to the USA is incredible.",
      name: "Carlos Mendes",
      role: "Seafood Distributor",
      country: "USA",
      flag: "🇺🇸",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80"
    },
    {
      quote: "Their Black Tiger shrimp is unmatched in freshness and flavor. Our premium restaurant clients in Tokyo ask for Jeelani Marine products by name. A truly elite partner.",
      name: "Hiroshi Tanaka",
      role: "Premium Importer",
      country: "Japan",
      flag: "🇯🇵",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80"
    },
    {
      quote: "Jeelani Marine meets the highest EU food safety standards. Their transparency in documentation and rigorous QC audits make them our primary sourcing partner in India.",
      name: "Klaus Müller",
      role: "Quality Assurance Director",
      country: "Germany",
      flag: "🇩🇪",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&h=120&q=80"
    },
    {
      quote: "Consistency in quality is what we look for, and they have maintained this across seasons. Their pomfret shipments are always fresh, creating a strong market presence for us.",
      name: "Michael Adams",
      role: "Wholesale Buyer",
      country: "USA",
      flag: "🇺🇸",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=120&h=120&q=80"
    },
    {
      quote: "Having worked with many exporters in India, Jeelani Marine stands out. They have a strong reputation locally and exceptional customer care with quick dispute resolutions.",
      name: "Nhlanhla Dlamini",
      role: "Logistics Manager",
      country: "South Africa",
      flag: "🇿🇦",
      avatar: "https://images.unsplash.com/photo-1489980508314-941910ded1f4?auto=format&fit=crop&w=120&h=120&q=80"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);
  const autoPlayRef = useRef<(() => void) | null>(null);

  // Handle responsiveness of items visible in carousel
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setItemsPerView(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2);
      } else {
        setItemsPerView(3);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => {
      const maxIndex = testimonials.length - itemsPerView;
      return prevIndex >= maxIndex ? 0 : prevIndex + 1;
    });
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => {
      const maxIndex = testimonials.length - itemsPerView;
      return prevIndex === 0 ? maxIndex : prevIndex - 1;
    });
  };

  useEffect(() => {
    autoPlayRef.current = nextSlide;
  });

  useEffect(() => {
    const play = () => {
      if (autoPlayRef.current) {
        autoPlayRef.current();
      }
    };
    const interval = setInterval(play, 4000);
    return () => clearInterval(interval);
  }, []);

  const totalDots = testimonials.length - itemsPerView + 1;

  return (
    <section id="testimonials" className="testimonials-section reveal">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <span className="overline-text">Testimonials</span>
          <h2 className="testimonials-heading">Trusted Across the Globe</h2>
        </div>

        {/* Carousel Container */}
        <div className="testimonials-carousel-wrapper">
          <div 
            className="testimonials-track"
            style={{
              transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
              width: `${(testimonials.length / itemsPerView) * 100}%`
            }}
          >
            {testimonials.map((t, idx) => (
              <div 
                key={idx} 
                className="testimonial-card-wrapper"
                style={{ width: `${100 / testimonials.length}%` }}
              >
                <div className="testimonial-card">
                  {/* Decorative quote mark */}
                  <span className="quote-mark">“</span>
                  
                  <p className="testimonial-quote-text">
                    {t.quote}
                  </p>

                  <div className="testimonial-divider" />

                  <div className="testimonial-user-row">
                    <div className="testimonial-avatar-wrapper">
                      <img src={t.avatar} alt={t.name} className="testimonial-avatar" />
                    </div>
                    <div className="testimonial-user-meta">
                      <h4 className="testimonial-user-name">{t.name}</h4>
                      <span className="testimonial-user-role">
                        {t.role}, {t.country} {t.flag}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Chevrons */}
          <button className="carousel-control-btn prev" onClick={prevSlide} aria-label="Previous Slide">
            <ChevronLeft size={20} />
          </button>
          <button className="carousel-control-btn next" onClick={nextSlide} aria-label="Next Slide">
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Indicator Dots */}
        {totalDots > 1 && (
          <div className="carousel-dots">
            {Array.from({ length: totalDots }).map((_, idx) => (
              <button
                key={idx}
                className={`carousel-dot ${currentIndex === idx ? 'active' : ''}`}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
