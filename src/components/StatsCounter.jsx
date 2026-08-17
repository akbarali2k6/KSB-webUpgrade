import { useEffect, useState, useRef } from 'react';
import './StatsCounter.css';

const statItems = [
  { target: 25, suffix: '+', label: 'Years of excellence' },
  { target: 20, suffix: '+', label: 'Outlets' },
  { target: 100, suffix: '%', label: 'In-house production' },
  { target: 500, suffix: '+', label: 'Delicious creations' },
  { target: 1, suffix: 'M+', label: 'Customers served', isMillion: true },
];

function CountUpItem({ target, suffix, label, isMillion, startTriggered }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!startTriggered) return;

    let startTimestamp = null;
    const duration = 2000; // 2 seconds animation

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Quadratic ease out: f(t) = t * (2 - t)
      const easeProgress = progress * (2 - progress);
      const current = easeProgress * target;

      setCount(current);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    const animId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animId);
  }, [startTriggered, target]);

  const displayValue = isMillion ? count.toFixed(1) : Math.floor(count);

  return (
    <div className={`stat-card ${startTriggered ? 'animate-reveal' : ''}`}>
      <div className="stat-value">
        <span className="number">{displayValue}</span>
        <span className="suffix">{suffix}</span>
      </div>
      <p className="stat-label">{label}</p>
    </div>
  );
}

export default function StatsCounter() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const currentRef = sectionRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (currentRef) {
            observer.unobserve(currentRef);
          }
        }
      },
      { threshold: 0.2 }
    );

    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <section className="stats-section" ref={sectionRef} id="stats">
      <div className="container">
        <div className="grid-5 stats-grid">
          {statItems.map((item, index) => (
            <CountUpItem
              key={index}
              target={item.target}
              suffix={item.suffix}
              label={item.label}
              isMillion={item.isMillion}
              startTriggered={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
