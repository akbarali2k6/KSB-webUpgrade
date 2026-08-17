import { useEffect, useRef } from 'react';
import './AboutPage.css';

export default function AboutPage() {
  const pageRef = useRef(null);

  useEffect(() => {
    // Setup general scroll observer for elements with .reveal-on-scroll class
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-active');
            // Unobserve once revealed
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    const revealElements = pageRef.current?.querySelectorAll('.reveal-on-scroll') || [];
    revealElements.forEach((el) => observer.observe(el));

    // Scroll to section if hash exists
    const hash = window.location.hash;
    if (hash === '#our-team') {
      setTimeout(() => {
        const teamEl = document.getElementById('our-team');
        if (teamEl) {
          teamEl.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }

    return () => {
      revealElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <div className="about-page" ref={pageRef}>
      {/* 1. Page Title Banner */}
      <section className="about-hero">
        <div className="about-hero-overlay"></div>
        <div className="container about-hero-container">
          <h1 className="about-hero-title">About Us</h1>
          <div className="breadcrumbs">
            <a href="#">Home</a>
            <span className="separator">/</span>
            <span className="current">About</span>
          </div>
        </div>
      </section>

      {/* 2. Vision & Mission Section */}
      <section className="vision-mission-section">
        <div className="container">
          <div className="vision-mission-grid">
            {/* Left Column: Image */}
            <div className="about-image-wrap reveal-on-scroll">
              <div className="image-card">
                <img 
                  src="https://ksbakers.com/wp-content/uploads/2024/03/About.png" 
                  alt="KS Bakers Bakery" 
                  className="about-main-img"
                />
              </div>
            </div>

            {/* Right Column: Text Content */}
            <div className="vision-mission-content">
              {/* Vision Card */}
              <div className="vision-card reveal-on-scroll">
                <div className="card-header">
                  <div className="icon-wrapper vision-icon">
                    <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                  <h2>Vision</h2>
                </div>
                <p>
                  Spreading joy, one dessert at a time. At KS Bakers, we envision a world where every celebration is infused with happiness, where each dessert we craft becomes a sweet symphony of joy.
                </p>
              </div>

              {/* Mission Card */}
              <div className="mission-card reveal-on-scroll">
                <div className="card-header">
                  <div className="icon-wrapper mission-icon">
                    <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h2>Mission</h2>
                </div>
                <p>
                  At KS Bakers, we're on a mission to create happiness through our delicious desserts. Crafting with care and quality ingredients, we aim to make every bite a moment to cherish. From birthdays to weddings, and every special occasion in between, we're here to sprinkle sweetness and spread smiles, one dessert at a time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Values Section */}
      <section className="core-values-section">
        <div className="container">
          <div className="section-header text-center reveal-on-scroll">
            <h2 className="section-title">Core Values</h2>
            <p className="section-subtitle">Our recipe for success</p>
            <div className="divider"></div>
          </div>

          <div className="grid-5 values-grid">
            {/* Value 1: Integrity */}
            <div className="value-card reveal-on-scroll" style={{ animationDelay: '0.1s' }}>
              <div className="value-icon-box">
                <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3>Integrity</h3>
            </div>

            {/* Value 2: Respect */}
            <div className="value-card reveal-on-scroll" style={{ animationDelay: '0.2s' }}>
              <div className="value-icon-box">
                <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3>Respect</h3>
            </div>

            {/* Value 3: Responsibility */}
            <div className="value-card reveal-on-scroll" style={{ animationDelay: '0.3s' }}>
              <div className="value-icon-box">
                <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              </div>
              <h3>Responsibility</h3>
            </div>

            {/* Value 4: Learning */}
            <div className="value-card reveal-on-scroll" style={{ animationDelay: '0.4s' }}>
              <div className="value-icon-box">
                <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3>Learning</h3>
            </div>

            {/* Value 5: Synergy */}
            <div className="value-card reveal-on-scroll" style={{ animationDelay: '0.5s' }}>
              <div className="value-icon-box">
                <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3>Synergy</h3>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Strengths Section */}
      <section className="strengths-section">
        {/* Curved Wave Separator on Top */}
        <div className="strength-wave-top">
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
            <path fill="var(--white)" d="M0,32L120,42.7C240,53,480,75,720,74.7C960,75,1200,53,1320,42.7L1440,32L1440,0L1320,0C1200,0,960,0,720,0C480,0,240,0,120,0L0,0Z"></path>
          </svg>
        </div>

        <div className="container">
          <div className="section-header text-center reveal-on-scroll">
            <h2 className="section-title text-white">Our Strengths</h2>
            <p className="section-subtitle text-white-mute">Where quality meets expertise with global flavors</p>
            <div className="divider bg-white"></div>
          </div>

          <div className="grid-3 strengths-grid">
            {/* Strength 1: Quality first */}
            <div className="strength-card reveal-on-scroll" style={{ animationDelay: '0.1s' }}>
              <div className="strength-icon">
                <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3>Quality first</h3>
              <p>We insist on unwavering quality, using the finest ingredients and craftsmanship</p>
            </div>

            {/* Strength 2: In-house expertise */}
            <div className="strength-card reveal-on-scroll" style={{ animationDelay: '0.2s' }}>
              <div className="strength-icon">
                <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3>In-house expertise</h3>
              <p>Every product, from bread to cakes, is made in-house by our dedicated team of expert bakers</p>
            </div>

            {/* Strength 3: Global ingredients */}
            <div className="strength-card reveal-on-scroll" style={{ animationDelay: '0.3s' }}>
              <div className="strength-icon">
                <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              </div>
              <h3>Global ingredients</h3>
              <p>We source premium international ingredients for distinctive, rich, and authentic flavors</p>
            </div>
          </div>
        </div>

        {/* Curved Wave Separator on Bottom */}
        <div className="strength-wave-bottom">
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
            <path fill="var(--white)" d="M0,48L120,53.3C240,59,480,69,720,69.3C960,69,1200,59,1320,53.3L1440,48L1440,80L1320,80C1200,80,960,80,720,80C480,80,240,80,120,80L0,80Z"></path>
          </svg>
        </div>
      </section>

      {/* 5. Our Team Section */}
      <section className="our-team-section" id="our-team">
        <div className="container">
          <div className="section-header text-center reveal-on-scroll">
            <h2 className="section-title font-display">Our Team</h2>
            <p className="section-subtitle">The heart of everything we do</p>
            <div className="divider"></div>
          </div>

          <div className="team-text-content reveal-on-scroll">
            <p>
              At KS Bakers, our team is the heart of everything we do. With a passion for creating delightful moments through every bite, each member brings their unique expertise to the table. From the skilled hands in our kitchens crafting signature cakes, pastries, and savory treats, to the friendly faces serving you in-store, we are dedicated to delivering the freshest flavors with a personal touch.
            </p>
            <p>
              Our chefs ensure that every product meets the highest standards of quality, using only the finest ingredients to create mouth-watering delights that have made KS Bakers a household name. Behind the scenes, our logistics and delivery teams work around the clock to ensure your favorite treats reach you in perfect condition.
            </p>
            <p>
              We believe in celebrating every occasion, big or small, and our team strives to make every visit to KS Bakers a celebration of togetherness and joy. It's not just about baking; it's about creating moments that bring people closer.
            </p>

            <h3 className="team-footer-quote">Sharing the joy of baking with you</h3>
          </div>
        </div>
      </section>

      {/* 6. MGT-9 (Corporate Document) Section */}
      <section className="mgt-section">
        <div className="container text-center reveal-on-scroll">
          <div className="mgt-card">
            <div className="mgt-icon">
              <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3>MGT - 9</h3>
            <p>Extract of Annual Return pursuant to Section 92(3) of the Companies Act, 2013</p>
            <a 
              href="https://ksbakers.com/wp-content/uploads/2024/10/MGT-9.pdf" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="download-btn"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '8px' }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              View Document
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
