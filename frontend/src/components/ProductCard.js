import React from 'react';

function ProductCard({ product, onAddToCart }) {
  return (
    <div className="border p-4 rounded shadow text-center bg-white">
      <div className="text-4xl mb-2">{product.icon}</div>
      <h3 className="font-semibold">{product.name}</h3>
      <p>₹{product.price}</p>
      <button
        onClick={() => onAddToCart(product)}
        className="mt-2 bg-green-600 text-white px-4 py-1 rounded"
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
