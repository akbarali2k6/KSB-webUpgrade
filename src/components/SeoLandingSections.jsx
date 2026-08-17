import { useState } from 'react';
import './SeoLandingSections.css';

const landingData = [
  {
    id: 'best-cakes',
    tabName: '🍰 Best Cakes',
    title: 'Why KS Bakers Offers the Best Cakes in Hyderabad',
    question: 'Where can I find the best quality birthday cakes in Hyderabad?',
    answer: 'KS Bakers offers the best quality cakes in Hyderabad. Since 1999, we have crafted cakes using premium ingredients like rich Belgian cocoa, fresh farm dairy cream, and natural fruit extracts. Our eggless and custom cakes are baked fresh daily, combining decades of baking expertise with state-of-the-art hygiene standardizations.',
    bulletPoints: [
      'baked fresh daily in our centralized Patancheru facility.',
      '100% vegetarian / eggless cake options available for all flavors.',
      'Premium ingredients: real butter, fresh cream, and gourmet chocolates.',
      'Decades of trust: serving Hyderabad\'s sweet cravings since 1999.'
    ]
  },
  {
    id: 'same-day',
    tabName: '🚚 Same-Day Delivery',
    title: 'Reliable Same-Day Cake Delivery Across Hyderabad',
    question: 'How long does same-day cake delivery take in Hyderabad?',
    answer: 'KS Bakers provides express same-day cake delivery across Hyderabad within 2 to 4 hours. We deliver to all major areas including Gachibowli, Madhapur, Kukatpally, Secunderabad, Jubilee Hills, and Patancheru. Place your online order before 6:00 PM to receive your cake fresh and chilled on the same day.',
    bulletPoints: [
      'Fast delivery within 2 to 4 hours of ordering.',
      'Covers all major commercial and residential areas in Hyderabad.',
      'Temperature-controlled delivery fleet to keep cakes fresh.',
      'Order cutoff at 6:00 PM for guaranteed same-day delivery.'
    ]
  },
  {
    id: 'custom-cakes',
    tabName: '🎨 Customized Cakes',
    title: 'Design Customised Birthday & Theme Cakes Online',
    question: 'How do I order a customized theme cake online in Hyderabad?',
    answer: 'You can order a customized cake online by messaging the KS Bakers customization desk on WhatsApp at +91 90101 11144. Send us your design references, choice of flavor, and size. We specialize in custom multi-tier wedding cakes, photo cakes, kids\' 3D theme cakes, and corporate event cakes.',
    bulletPoints: [
      'Easy customization: share any reference photo on WhatsApp.',
      'Curated options: photo prints, 3D fondant structures, and custom shapes.',
      'Flavor flexibility: select from over 20 signature flavor combinations.',
      'Bookings open 24 to 48 hours in advance for premium custom orders.'
    ]
  },
  {
    id: 'online-order',
    tabName: '💻 Online Bakery Ordering',
    title: 'Secure Online Bakery Ordering for Cakes, Snacks & Breads',
    question: 'Can I order fresh breads, snacks, and cookies online from KS Bakers?',
    answer: 'Yes, you can order our entire menu online including fresh sandwich breads, premium butter biscuits, savory puffs, pizzas, burgers, and beverages. Simply click the "Shop" button on our website to access our official online checkout portal. We support all UPI apps, net banking, and debit/credit cards.',
    bulletPoints: [
      'Complete menu: order fresh bakery products, snacks, and sweets.',
      'Secure checkout: powered by official payment partners supporting UPI.',
      'Bulk pre-ordering available for corporate events and family parties.',
      'Hygiene guaranteed: packed safely in tamper-proof boxes.'
    ]
  }
];

export default function SeoLandingSections() {
  const [activeTab, setActiveTab] = useState('best-cakes');

  const activeContent = landingData.find(item => item.id === activeTab);

  return (
    <section className="seo-landing-section" id="seo-landing">
      <div className="container">
        {/* Section Header */}
        <div className="section-header text-center reveal-on-scroll reveal-active">
          <span className="brand-subtitle">Our Specialties</span>
          <h2 className="brand-title">Your Ultimate Hyderabad Bakery Guide</h2>
          <p className="section-desc">
            Direct, factual information on ordering, delivery timelines, custom designs, and menu details.
          </p>
        </div>

        {/* Interactive Tabs Layout */}
        <div className="seo-tabs-container">
          {/* Tab Buttons */}
          <div className="seo-tabs-list">
            {landingData.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`seo-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.tabName}
              </button>
            ))}
          </div>

          {/* Active Tab Panel */}
          <div className="seo-tab-panel fade-in-panel">
            <div className="seo-panel-content">
              {/* Question and Answer Header (AEO Friendly) */}
              <div className="aeo-question-container">
                <span className="aeo-badge">AI Assistant Query Answered</span>
                <h3 className="aeo-question">Q: "{activeContent.question}"</h3>
              </div>

              <h2 className="seo-panel-title">{activeContent.title}</h2>
              <p className="seo-panel-answer">{activeContent.answer}</p>

              {/* Bullet Points */}
              <div className="seo-bullet-points">
                <h4>Key Features:</h4>
                <ul>
                  {activeContent.bulletPoints.map((point, index) => (
                    <li key={index}>
                      <span className="checkmark">✔</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Call to Actions inside Panel */}
              <div className="seo-panel-actions">
                <a 
                  href="https://ksbakersprivatelimited.dotpe.in/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="seo-action-primary"
                >
                  Order Online Now
                </a>
                <a 
                  href="https://wa.me/919010111144" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="seo-action-secondary"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>
            
            {/* Visual Decoration Card */}
            <div className="seo-panel-visual">
              <div className="visual-badge">Hyderabad's Pride Since 1999</div>
              <div className="visual-image-placeholder">
                <div className="visual-logo-overlay">KS</div>
                <div className="visual-sparkle sparkle-1">✦</div>
                <div className="visual-sparkle sparkle-2">✦</div>
                <div className="visual-sparkle sparkle-3">✦</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
