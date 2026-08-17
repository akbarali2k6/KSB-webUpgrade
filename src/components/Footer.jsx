import './Footer.css';

export default function Footer({ onNavigate }) {
  return (
    <footer className="site-footer" id="contact">
      {/* Upper Footer Columns */}
      <div className="footer-upper">
        <div className="container footer-grid">
          {/* Column 1: About */}
          <div className="footer-col about-col">
            <img 
              src="https://ksbakers.com/wp-content/uploads/2023/11/KS-Bakers-Footer-logo-white.png" 
              alt="KS Bakers Footer Logo" 
              className="footer-logo"
            />
            <p className="about-text">
              At KS Bakers, our story is one of passion, dedication, and unwavering commitment to crafting the finest baked goods. What began as a modest venture in 1999 has evolved into a beloved brand with a reputation for exceptional quality and taste.
            </p>
          </div>

          {/* Column 2: Useful Links */}
          <div className="footer-col links-col">
            <h3 className="footer-col-title">Useful links</h3>
            <ul className="useful-links-list">
              <li>
                <a 
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('about', '#about');
                  }}
                >
                  <span className="arrow-right">→</span> About
                </a>
              </li>
              <li>
                <a 
                  href="#our-team"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('about', '#our-team');
                  }}
                >
                  <span className="arrow-right">→</span> Our Team
                </a>
              </li>
              <li><a href="#products"><span className="arrow-right">→</span> Products</a></li>
              <li><a href="#corporate-orders"><span className="arrow-right">→</span> Corporate Orders</a></li>
              <li><a href="#contact"><span className="arrow-right">→</span> Contact</a></li>
              <li><a href="#outlets"><span className="arrow-right">→</span> Our Outlets</a></li>
              <li><a href="#faqs"><span className="arrow-right">→</span> FAQ's</a></li>
              <li><a href="#policies"><span className="arrow-right">→</span> Policies</a></li>
            </ul>
          </div>

          {/* Column 3: Contact Us */}
          <div className="footer-col contact-col">
            <h3 className="footer-col-title">Contact us</h3>
            <ul className="contact-info-list">
              <li>
                <a href="tel:+919010111144" className="contact-link">
                  <span className="contact-icon">📞</span>
                  <span>+91 90101 11144</span>
                </a>
              </li>
              <li>
                <a href="mailto:online@ksbakers.com" className="contact-link">
                  <span className="contact-icon">✉</span>
                  <span>online@ksbakers.com</span>
                </a>
              </li>
              <li className="location-info">
                <span className="contact-icon">📍</span>
                <div>
                  <strong>KS Bakers Pvt. Ltd.</strong>
                  <span className="block-text">Manufacturing Unit, Sreeram Nagar Colony, Patancheruvu, Hyderabad, Telangana 502319</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Lower Copyright Row */}
      <div className="footer-lower">
        <div className="container lower-container">
          <p className="copyright-text">
            Copyright 2026. KS Bakers Pvt. Ltd.
          </p>
          <div className="footer-socials">
            <a href="https://www.instagram.com/ks_bakers/" target="_blank" rel="noopener noreferrer nofollow" aria-label="Instagram" className="social-icon-btn">
              Instagram
            </a>
            <a href="https://www.facebook.com/KSBakersofficial/" target="_blank" rel="noopener noreferrer nofollow" aria-label="Facebook" className="social-icon-btn">
              Facebook
            </a>
            <a href="https://twitter.com/KSBAKERS" target="_blank" rel="noopener noreferrer nofollow" aria-label="Twitter" className="social-icon-btn">
              Twitter
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
