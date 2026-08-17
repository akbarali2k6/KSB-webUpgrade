import { useState, useEffect } from 'react';
import './Header.css';

export default function Header({ currentPage, onNavigate }) {
  const [isShrunk, setIsShrunk] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsShrunk(true);
      } else {
        setIsShrunk(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleDropdownToggle = (menuName) => {
    if (activeDropdown === menuName) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(menuName);
    }
  };

  return (
    <>
      <header className={`site-header ${isShrunk ? 'shrunk' : ''}`}>
        <div className="header-container">
          {/* Logo */}
          <div className="logo-wrap">
            <a 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
            >
              <img 
                src="https://ksbakers.com/wp-content/uploads/2023/11/KS-Bakers-logo-V1.1.png" 
                alt="KS Bakers Logo" 
                className="site-logo" 
              />
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="desktop-nav">
            <ul className="nav-menu">
              <li>
                <a 
                  href="#" 
                  className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home');
                  }}
                >
                  Home
                </a>
              </li>
              <li>
                <a 
                  href="#about" 
                  className={`nav-link ${currentPage === 'about' ? 'active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('about', '#about');
                  }}
                >
                  About
                </a>
              </li>
              
              <li className="dropdown-parent">
                <a href="#products" className="nav-link">
                  Products <span className="arrow-down"></span>
                </a>
                <ul className="dropdown-menu">
                  <li><a href="#cakes">Cakes</a></li>
                  <li><a href="#desserts">Desserts</a></li>
                  <li><a href="#biscuits">Biscuits</a></li>
                  <li><a href="#breads">Breads</a></li>
                  <li><a href="#snacks">Snacks</a></li>
                  <li><a href="#beverages">Beverages</a></li>
                </ul>
              </li>

              <li className="dropdown-parent">
                <a href="#custom-orders" className="nav-link">
                  Custom Orders <span className="arrow-down"></span>
                </a>
                <ul className="dropdown-menu">
                  <li><a href="#gifting">Gifting</a></li>
                  <li><a href="#corporate-orders">Corporate Orders</a></li>
                </ul>
              </li>

              <li><a href="#customised-cake" className="nav-link">Customised Cake</a></li>
              <li><a href="#blogs" className="nav-link">Blogs</a></li>

              <li className="dropdown-parent">
                <a href="#contact" className="nav-link">
                  Contact <span className="arrow-down"></span>
                </a>
                <ul className="dropdown-menu">
                  <li><a href="#outlets">Our Outlets</a></li>
                  <li><a href="#faqs">FAQ's</a></li>
                  <li><a href="#policies">Policies</a></li>
                </ul>
              </li>
            </ul>
          </nav>

          {/* Right CTA Button */}
          <div className="header-actions">
            <a 
              href="https://ksbakersprivatelimited.dotpe.in/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="shop-btn"
            >
              <span className="heart-icon">♥</span> Shop
            </a>
            
            {/* Hamburger Icon */}
            <button className="mobile-toggle" onClick={toggleMobileMenu} aria-label="Toggle menu">
              <span className={`bar ${isMobileMenuOpen ? 'open' : ''}`}></span>
              <span className={`bar ${isMobileMenuOpen ? 'open' : ''}`}></span>
              <span className={`bar ${isMobileMenuOpen ? 'open' : ''}`}></span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar Navigation */}
      <div className={`mobile-sidebar ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <a 
            href="#" 
            onClick={(e) => {
              e.preventDefault();
              toggleMobileMenu();
              onNavigate('home');
            }}
          >
            <img 
              src="https://ksbakers.com/wp-content/uploads/2023/11/KS-Bakers-logo-V1.1.png" 
              alt="KS Bakers Logo" 
              className="sidebar-logo" 
            />
          </a>
          <button className="close-sidebar" onClick={toggleMobileMenu} aria-label="Close menu">×</button>
        </div>
        <div className="sidebar-content">
          <ul className="mobile-menu-list">
            <li>
              <a 
                href="#" 
                className={currentPage === 'home' ? 'active' : ''} 
                onClick={(e) => {
                  e.preventDefault();
                  toggleMobileMenu();
                  onNavigate('home');
                }}
              >
                Home
              </a>
            </li>
            <li>
              <a 
                href="#about" 
                className={currentPage === 'about' ? 'active' : ''} 
                onClick={(e) => {
                  e.preventDefault();
                  toggleMobileMenu();
                  onNavigate('about', '#about');
                }}
              >
                About
              </a>
            </li>
            
            <li className="mobile-dropdown-parent">
              <div className="mobile-menu-item-row" onClick={() => handleDropdownToggle('products')}>
                <span>Products</span>
                <span className={`arrow ${activeDropdown === 'products' ? 'up' : 'down'}`}></span>
              </div>
              <ul className={`mobile-submenu ${activeDropdown === 'products' ? 'expanded' : ''}`}>
                <li><a href="#cakes" onClick={toggleMobileMenu}>Cakes</a></li>
                <li><a href="#desserts" onClick={toggleMobileMenu}>Desserts</a></li>
                <li><a href="#biscuits" onClick={toggleMobileMenu}>Biscuits</a></li>
                <li><a href="#breads" onClick={toggleMobileMenu}>Breads</a></li>
                <li><a href="#snacks" onClick={toggleMobileMenu}>Snacks</a></li>
                <li><a href="#beverages" onClick={toggleMobileMenu}>Beverages</a></li>
              </ul>
            </li>

            <li className="mobile-dropdown-parent">
              <div className="mobile-menu-item-row" onClick={() => handleDropdownToggle('custom-orders')}>
                <span>Custom Orders</span>
                <span className={`arrow ${activeDropdown === 'custom-orders' ? 'up' : 'down'}`}></span>
              </div>
              <ul className={`mobile-submenu ${activeDropdown === 'custom-orders' ? 'expanded' : ''}`}>
                <li><a href="#gifting" onClick={toggleMobileMenu}>Gifting</a></li>
                <li><a href="#corporate-orders" onClick={toggleMobileMenu}>Corporate Orders</a></li>
              </ul>
            </li>

            <li><a href="#customised-cake" onClick={toggleMobileMenu}>Customised Cake</a></li>
            <li><a href="#blogs" onClick={toggleMobileMenu}>Blogs</a></li>

            <li className="mobile-dropdown-parent">
              <div className="mobile-menu-item-row" onClick={() => handleDropdownToggle('contact')}>
                <span>Contact</span>
                <span className={`arrow ${activeDropdown === 'contact' ? 'up' : 'down'}`}></span>
              </div>
              <ul className={`mobile-submenu ${activeDropdown === 'contact' ? 'expanded' : ''}`}>
                <li><a href="#outlets" onClick={toggleMobileMenu}>Our Outlets</a></li>
                <li><a href="#faqs" onClick={toggleMobileMenu}>FAQ's</a></li>
                <li><a href="#policies" onClick={toggleMobileMenu}>Policies</a></li>
              </ul>
            </li>
          </ul>

          <div className="sidebar-footer">
            <a 
              href="https://ksbakersprivatelimited.dotpe.in/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="shop-btn-mobile"
              onClick={toggleMobileMenu}
            >
              Shop Now
            </a>
            <div className="sidebar-socials">
              <a href="https://www.instagram.com/ks_bakers/" target="_blank" rel="nofollow noopener noreferrer" aria-label="Instagram">Instagram</a>
              <a href="https://www.facebook.com/KSBakersofficial/" target="_blank" rel="nofollow noopener noreferrer" aria-label="Facebook">Facebook</a>
              <a href="https://twitter.com/KSBAKERS" target="_blank" rel="nofollow noopener noreferrer" aria-label="Twitter">Twitter</a>
            </div>
            <p className="sidebar-copy">© Copyright 2026 | KS Bakers Pvt. Ltd.</p>
          </div>
        </div>
      </div>
      <div className={`sidebar-overlay ${isMobileMenuOpen ? 'show' : ''}`} onClick={toggleMobileMenu}></div>
    </>
  );
}
