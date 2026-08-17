import { useState, useEffect } from 'react';
import Header from './components/Header';
import HeroSlider from './components/HeroSlider';
import WaveSeparator from './components/WaveSeparator';
import StatsCounter from './components/StatsCounter';
import ProductCategories from './components/ProductCategories';
import MapSection from './components/MapSection';
import Testimonials from './components/Testimonials';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import Chatbot from './components/Chatbot';
import AboutPage from './components/AboutPage';
import SeoLandingSections from './components/SeoLandingSections';
import FAQSection from './components/FAQSection';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#about') {
        setCurrentPage('about');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (hash === '#our-team') {
        setCurrentPage('about');
        // Let About page render, then scroll to team
        setTimeout(() => {
          const teamEl = document.getElementById('our-team');
          if (teamEl) {
            teamEl.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      } else if (hash.startsWith('#') && hash.length > 1) {
        // Switch to home and scroll to section anchor
        setCurrentPage('home');
        setTimeout(() => {
          try {
            const element = document.querySelector(hash);
            if (element) {
              element.scrollIntoView({ behavior: 'smooth' });
            }
          } catch (e) {
            console.error('Invalid selector:', hash, e);
          }
        }, 100);
      } else {
        // No hash or default
        setCurrentPage('home');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    // Trigger on load
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page, hash = '') => {
    setCurrentPage(page);
    if (hash) {
      window.location.hash = hash;
    } else {
      // Clear hash cleanly
      window.history.pushState("", document.title, window.location.pathname + window.location.search);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="app-container">
      <Header currentPage={currentPage} onNavigate={navigateTo} />
      
      {currentPage === 'home' ? (
        <div className="home-view fade-in">
          <HeroSlider />
          <WaveSeparator />
          <StatsCounter />
          <ProductCategories />
          <SeoLandingSections />
          <MapSection />
          <Testimonials />
          <FAQSection />
          <CTASection />
        </div>
      ) : (
        <div className="about-view fade-in">
          <AboutPage />
        </div>
      )}

      <Footer onNavigate={navigateTo} />
      <WhatsAppButton />
      <Chatbot />
    </div>
  );
}

export default App;

