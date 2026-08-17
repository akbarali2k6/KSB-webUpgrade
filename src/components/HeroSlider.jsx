import './HeroSlider.css';

export default function HeroSlider() {
  return (
    <section className="hero-slider">
      <div className="slide">
        {/* Background Image */}
        <div 
          className="slide-bg" 
          style={{ backgroundImage: "url('https://ksbakers.com/wp-content/uploads/2023/12/Slider-Banner-1.6.png')" }}
        ></div>
        
        {/* Dark overlay for readability */}
        <div className="slide-overlay"></div>

        {/* Slide Content Wrapper */}
        <div className="container slide-container-inner">
          <div className="slide-content">
            <h1 className="slide-title">KS Bakers</h1>
            <p className="slide-subtitle">
              Baking hearty moments <br />
              <span className="subtitle-highlight">since 1999</span>
            </p>
            <a href="#products" className="discover-btn">
              DISCOVER
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
