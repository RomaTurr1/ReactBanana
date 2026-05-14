import { useState } from 'react';
import ProductCard from '../components/ProductCard.jsx';
import { products } from '../data/products.js';

function Products() {
  const [search, setSearch] = useState('');

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="page">
      <h1>Товары</h1>

      <input
        className="search"
        type="text"
        placeholder="Поиск товара по названию..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <div className="products-grid">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            category={product.category}
          />
        ))}
      </div>

      {filteredProducts.length === 0 && <p>Товары не найдены.</p>}
    </section>
  );
}

export default Products;
