import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { QuoteDivider } from './components/QuoteDivider';
import { Blogs } from './components/Blogs';
import { Footer } from './components/Footer';
import { MobileBottomBar } from './components/MobileBottomBar';
import { EnquiryModal } from './components/EnquiryModal';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalInterest, setModalInterest] = useState('General Enquiry');

  const handleOpenEnquiry = (subject?: string) => {
    setModalInterest(subject || 'General Enquiry');
    setIsModalOpen(true);
  };

  const handleCloseEnquiry = () => setIsModalOpen(false);

  // Scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar onOpenEnquiry={() => handleOpenEnquiry()} />
      <main>
        <Hero
          onOpenEnquiry={() => handleOpenEnquiry()}
          onExploreProducts={() => {
            const el = document.getElementById('about');
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
        />
        <About onOpenEnquiry={() => handleOpenEnquiry()} />
        <QuoteDivider />
        <Blogs onOpenEnquiry={handleOpenEnquiry} />
      </main>
      <Footer onOpenEnquiry={handleOpenEnquiry} />
      <MobileBottomBar onOpenEnquiry={() => handleOpenEnquiry()} />
      <EnquiryModal isOpen={isModalOpen} onClose={handleCloseEnquiry} defaultProductInterest={modalInterest} />
    </>
  );
}

export default App;
