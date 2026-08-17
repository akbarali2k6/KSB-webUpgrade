import './ProductCategories.css';

const categories = [
  {
    id: 'cakes',
    name: 'Cakes',
    image: '/images/cakes.png',
  },
  {
    id: 'desserts',
    name: 'Desserts',
    image: '/images/desserts.png',
  },
  {
    id: 'biscuits',
    name: 'Biscuits',
    image: '/images/biscuits.png',
  },
  {
    id: 'breads',
    name: 'Breads',
    image: '/images/breads.png',
  },
  {
    id: 'snacks',
    name: 'Snacks',
    image: '/images/snacks.png',
  },
  {
    id: 'beverages',
    name: 'Beverages',
    image: '/images/beverages.png',
  },
];

export default function ProductCategories() {
  return (
    <section className="categories-section" id="products">
      <div className="container">
        {/* Heading */}
        <div className="section-header text-center">
          <span className="brand-subtitle">KS Bakers</span>
          <h2 className="brand-title">
            Where every ingredient is chosen with care to ensure exceptional taste
          </h2>
        </div>

        {/* Categories Grid */}
        <div className="grid-3 categories-grid">
          {categories.map((cat) => (
            <div key={cat.id} className="category-item-card">
              <a href={`#${cat.id}`} className="category-link">
                <div className="category-image-wrap">
                  <img 
                    src={cat.image} 
                    alt={`${cat.name} Category`} 
                    className="category-img"
                    loading="lazy" 
                  />
                  <div className="hover-overlay"></div>
                </div>
                <div className="category-caption">
                  <p>{cat.name}</p>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
