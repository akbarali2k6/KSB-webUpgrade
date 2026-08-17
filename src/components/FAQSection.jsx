import './FAQSection.css';

const faqCategories = [
  {
    category: 'Ordering',
    items: [
      {
        question: 'How do I place an order online with KS Bakers?',
        answer: 'You can order online by clicking the "Shop" button in our top navigation bar, which redirects you to our official online ordering portal (dotpe). Alternatively, you can contact our order support desk on WhatsApp at +91 90101 11144 to browse the catalog and place an order directly with a support agent.'
      },
      {
        question: 'How far in advance should I order a customized theme cake?',
        answer: 'We request that customized theme cakes (such as multi-tier wedding cakes or complex 3D shape cakes) be ordered at least 24 to 48 hours in advance. This gives our culinary team sufficient time to source specific decorative items and build the structure safely.'
      }
    ]
  },
  {
    category: 'Delivery',
    items: [
      {
        question: 'Does KS Bakers offer same-day cake delivery in Hyderabad?',
        answer: 'Yes, we provide same-day cake delivery across all major regions in Hyderabad for orders placed before our 6:00 PM cutoff time. Standard delivery takes 2 to 4 hours depending on the distance between the nearest outlet and your location.'
      },
      {
        question: 'What are the delivery charges and coverage areas?',
        answer: 'We deliver to most locations in Hyderabad, including Madhapur, Gachibowli, Kukatpally, Secunderabad, Miyapur, Kondapur, and Patancheru. Delivery charges are calculated dynamically at checkout based on distance. Free delivery is available for orders above a specific threshold.'
      }
    ]
  },
  {
    category: 'Customization',
    items: [
      {
        question: 'Can I choose a custom flavor for my theme cake?',
        answer: 'Yes, our customized cakes are available in over 15 premium flavors, including Chocolate Truffle, Red Velvet, Butterscotch, Fruit Punch, Strawberry Fantasy, and Black Forest. You can also request custom fillings, cream textures, and eggless/vegetarian preparations.'
      },
      {
        question: 'Can I upload my own image or design reference for a cake?',
        answer: 'Yes, we accept custom references. You can send your image, sketch, or internet reference photo directly to our WhatsApp support line at +91 90101 11144. Our decorators will evaluate the design and provide a customized quote.'
      }
    ]
  },
  {
    category: 'Payments',
    items: [
      {
        question: 'What payment options are supported on the online shop?',
        answer: 'Our online storefront supports all major payment systems, including UPI apps (Google Pay, PhonePe, Paytm, Amazon Pay), credit cards, debit cards, net banking, and digital wallets. We employ industry-standard encryption to ensure transactions are safe.'
      }
    ]
  },
  {
    category: 'Contact & Support',
    items: [
      {
        question: 'How do I contact customer support regarding my active order?',
        answer: 'For immediate assistance with an active order or delivery status, please call our hotline at +91 90101 11144 or send an email to online@ksbakers.com. Our customer support desk is active from 9:00 AM to 10:00 PM daily.'
      }
    ]
  }
];

export default function FAQSection() {
  return (
    <section className="faq-section" id="faqs">
      <div className="container">
        {/* Section Header */}
        <div className="section-header text-center reveal-on-scroll reveal-active">
          <span className="brand-subtitle">Frequently Asked Questions</span>
          <h2 className="brand-title">Answers to Your Bakery Inquiries</h2>
          <p className="section-desc">
            Find immediate, factual answers regarding ordering, delivery, customizations, and store policies.
          </p>
        </div>

        {/* FAQ Grid by Categories */}
        <div className="faq-categories-grid">
          {faqCategories.map((cat, catIdx) => (
            <div key={catIdx} className="faq-category-block">
              <h3 className="faq-category-title">{cat.category}</h3>
              
              <div className="faq-accordion-group">
                {cat.items.map((item, itemIdx) => {
                  const accordionId = `faq-${catIdx}-${itemIdx}`;
                  return (
                    <details 
                      key={itemIdx} 
                      className="faq-disclosure" 
                      name="faq-accordion"
                      id={accordionId}
                    >
                      <summary className="faq-summary">
                        <span className="faq-question-text">{item.question}</span>
                        <span className="faq-toggle-icon">
                          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                          </svg>
                        </span>
                      </summary>
                      <div className="faq-answer-panel">
                        <p className="faq-answer-text">{item.answer}</p>
                      </div>
                    </details>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Call to Action */}
        <div className="faq-footer-cta text-center">
          <p>Still have questions about our ingredients or services?</p>
          <a href="#contact" className="faq-cta-btn">Contact Our Support Desk</a>
        </div>
      </div>
    </section>
  );
}
