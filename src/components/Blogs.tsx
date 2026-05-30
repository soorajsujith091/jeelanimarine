interface BlogsProps {
  onOpenEnquiry: (blogTitle: string) => void;
}

export const Blogs: React.FC<BlogsProps> = ({ onOpenEnquiry }) => {
  const blogPosts = [
    {
      title: 'The Mumbai Crossing',
      category: 'ARCHIVES',
      date: 'DECEMBER 2024',
      excerpt: 'Documenting the expansion of our merchant fleet from the Northern coastline.',
      image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?auto=format&fit=crop&w=500&h=400&q=80',
    },
    {
      title: 'The Horology Series',
      category: 'HISTORY',
      date: 'OCTOBER 2024',
      excerpt: 'Exploring the synergy between maritime chronometry and deep-sea exploration.',
      image: 'https://images.unsplash.com/photo-1534275526200-83e74e0a5f44?auto=format&fit=crop&w=500&h=400&q=80',
    },
    {
      title: 'Artisanal Shipwrights',
      category: 'CRAFT',
      date: 'AUGUST 2024',
      excerpt: 'An intimate look into Ratnagiri\'s heritage boat-building traditions and craftsmanship.',
      image: 'https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?auto=format&fit=crop&w=500&h=400&q=80',
    }
  ];

  return (
    <section id="blog" className="blog-section reveal">
      <div className="container">
        {/* Header Row */}
        <div className="blog-header-row">
          <div className="blog-header-left">
            <span className="overline-text">The Archives</span>
            <h2 style={{ color: 'var(--color-text-dark)' }}>Fleet Chronicles</h2>
          </div>
          <a href="#blog" className="blog-view-all" onClick={(e) => { e.preventDefault(); onOpenEnquiry('View All Records'); }}>
            View All Records <span className="arrow">→</span>
          </a>
        </div>

        {/* 3-Column Grid */}
        <div className="blogs-grid">
          {blogPosts.map((post, index) => (
            <div key={index} className="blog-card">
              <div className="blog-image-wrapper">
                <img src={post.image} alt={post.title} loading="lazy" className="blog-image" />
                <span className="blog-badge">{post.category}</span>
              </div>
              <div className="blog-card-body">
                <span className="blog-date">{post.date}</span>
                <h3 className="blog-title" onClick={() => onOpenEnquiry(post.title)}>
                  {post.title}
                </h3>
                <p className="blog-excerpt">{post.excerpt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
