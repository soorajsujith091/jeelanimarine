import React from 'react';

interface ProductsProps {
  onOpenEnquiry: (category: string) => void;
}

export const Products: React.FC<ProductsProps> = ({ onOpenEnquiry }) => {
  const productsList = [
    {
      id: 'crustaceans',
      title: 'Crustaceans',
      tag: 'Sea Caught & Aquaculture',
      description: 'Black Tiger Shrimp, Sea Tiger, Vannamei & more. Premium quality for global markets.',
      image: 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?auto=format&fit=crop&w=600&h=600&q=80',
      alt: 'Premium shrimps and tiger prawns'
    },
    {
      id: 'cephalopods',
      title: 'Cephalopods',
      tag: 'Deep Sea Caught',
      description: 'Squid, Cuttlefish & Octopus. Sourced fresh, processed with international standards.',
      image: 'https://images.unsplash.com/photo-1559628233-100c7986ec27?auto=format&fit=crop&w=600&h=600&q=80',
      alt: 'Fresh squid and cuttlefish'
    },
    {
      id: 'fish',
      title: 'Fish',
      tag: 'Wild Caught',
      description: "Silver Pomfret, Surmai & more from Ratnagiri's rich coastal waters.",
      image: 'https://images.unsplash.com/photo-1544943910-4357be807e32?auto=format&fit=crop&w=600&h=600&q=80',
      alt: 'Silver pomfret and premium wild fish'
    }
  ];

  return (
    <section id="products" className="products-section reveal">
      <div className="container products-container">
        {/* Section Headers */}
        <div className="section-header">
          <span className="overline-text">What We Export</span>
          <h2 className="products-title-heading">Our Products</h2>
        </div>

        {/* Products Grid (CSS switches this to a horizontal carousel on mobile) */}
        <div className="products-carousel-wrapper">
          <div className="products-grid">
            {productsList.map((product) => (
              <div key={product.id} className="product-card">
                {/* Image Container */}
                <div className="product-image-container">
                  <img
                    src={product.image}
                    alt={product.alt}
                    loading="lazy"
                    className="product-image"
                  />
                  <div className="product-image-overlay" />
                </div>

                {/* Card Info */}
                <div className="product-card-body">
                  <span className="badge product-category-badge">{product.tag}</span>
                  <h3 className="product-name">{product.title}</h3>
                  <p className="product-description">{product.description}</p>
                  
                  <button
                    className="btn btn-ghost-teal product-cta-btn"
                    onClick={() => onOpenEnquiry(product.title)}
                  >
                    Explore Products <span className="arrow">→</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
