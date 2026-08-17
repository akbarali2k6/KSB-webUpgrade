import { useEffect, useState } from 'react';
import './ScrollToTop.css';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollTop = window.scrollY;
      
      if (scrollHeight > 0) {
        const percent = (scrollTop / scrollHeight) * 100;
        setProgress(percent);
      }

      if (scrollTop > 400) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // SVG dashOffset calculation
  const strokeWidth = 3;
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <button 
      className={`scroll-to-top-btn ${visible ? 'show' : ''}`}
      onClick={scrollToTop}
      aria-label="Scroll back to top"
    >
      <svg className="scroll-progress-svg" width="46" height="46" viewBox="0 0 46 46">
        <circle 
          className="progress-circle-bg" 
          cx="23" 
          cy="23" 
          r={radius} 
          strokeWidth={strokeWidth} 
        />
        <circle 
          className="progress-circle-bar" 
          cx="23" 
          cy="23" 
          r={radius} 
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
        />
      </svg>
      <span className="scroll-arrow">↑</span>
    </button>
  );
}
