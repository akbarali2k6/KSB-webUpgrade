import './ProductCategories.css';

const categories = [
  {
    id: 'cakes',
    name: 'Cakes',
    image: 'https://ksbakers.com/wp-content/uploads/2024/03/Cakes-cat-V1.5.png',
  },
  {
    id: 'desserts',
    name: 'Desserts',
    image: 'https://ksbakers.com/wp-content/uploads/2023/12/Desserts-cat-1.1.png',
  },
  {
    id: 'biscuits',
    name: 'Biscuits',
    image: 'https://ksbakers.com/wp-content/uploads/2023/12/Biscuits-Cat-1.1.png',
  },
  {
    id: 'breads',
    name: 'Breads',
    image: 'https://ksbakers.com/wp-content/uploads/2023/12/Breads-Cat-1.1.png',
  },
  {
    id: 'snacks',
    name: 'Snacks',
    image: 'https://ksbakers.com/wp-content/uploads/2023/12/Snacks-Cat-1.1.png',
  },
  {
    id: 'beverages',
    name: 'Beverages',
    image: 'https://ksbakers.com/wp-content/uploads/2024/03/Beverages-cat-V1.5.png',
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
