import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';

const allProducts = [
  { id: 1, name: 'Rice', price: 40, icon: '🍚' },
  { id: 2, name: 'Wheat', price: 30, icon: '🌾' },
  { id: 3, name: 'Milk', price: 25, icon: '🥛' },
  { id: 4, name: 'Medicine', price: 100, icon: '💊' },
  { id: 5, name: 'Fertilizer', price: 200, icon: '🧪' },
  { id: 6, name: 'Sugar', price: 45, icon: '🍬' },
];

function Products() {
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState([]);

  const handleAddToCart = (product) => {
    setCart([...cart, product]);
    alert(`${product.name} added to cart`);
  };

  const filtered = allProducts.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="p-4 md:p-8 bg-white">
      <h2 className="text-2xl font-bold mb-4">Available Products</h2>
      <input
        type="text"
        placeholder="Search Products..."
        className="mb-4 p-2 border w-full md:w-1/3"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
        ))}
      </div>
    </section>
  );
}

export default Products;
