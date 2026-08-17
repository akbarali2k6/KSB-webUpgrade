import './Testimonials.css';

const testimonialsData = [
  {
    quote: "One of my favorite Bakers ever, It's close to my home now. So, wish the bakery lovers to visit this amazing place for sure. Both vegan and Non vegan lovers. You get best Pizzas, Cakes, Puffs, Rolls and what not. Yummy.",
    name: "Eswar Sane",
    avatar: "/images/user-testimonial.png",
  },
  {
    quote: "Good small restaurant in the area. Has some sitting and good option for quick bites. Burger sandwich n chat options are good. Pizza is also good. Coffee is nicer too. One can take delivery too.",
    name: "Amit Kulkarni",
    avatar: "/images/user-testimonial.png",
  },
  {
    quote: "Always loved a cake from them. On top of that KSB gave us loyalty discount which is cherry on top. All guest loved the quality of cake delivered by KS Bakers.",
    name: "Mahesh Dubey",
    avatar: "/images/user-testimonial.png",
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials-section" id="testimonials">
      <div className="container">
        {/* Title */}
        <div className="section-header text-center">
          <h2 className="testimonials-title">Taste of Approval</h2>
          <p className="testimonials-subtitle">Baking hearty moments</p>
        </div>

        {/* Reviews Grid */}
        <div className="grid-3 testimonials-grid">
          {testimonialsData.map((item, index) => (
            <div key={index} className="testimonial-card">
              <div className="testimonial-content">
                <p>"{item.quote}"</p>
                <div className="arrow-down-bubble"></div>
              </div>
              <div className="testimonial-meta">
                <img 
                  src={item.avatar} 
                  alt={item.name} 
                  className="testimonial-avatar" 
                  loading="lazy"
                />
                <h4 className="testimonial-name">{item.name}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
