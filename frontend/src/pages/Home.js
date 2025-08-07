import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => (
  <div className="p-8">
    <h1 className="text-4xl font-bold mb-4">Welcome to the Rural Access Platform</h1>
    <p className="mb-6 text-lg">
      Empowering rural communities with access to essential services, products, and verified updates.
      Navigate through our platform to discover government schemes, agricultural tools, and more.
    </p>
    <div className="space-x-4">
      <Link to="/services" className="bg-blue-600 text-white px-4 py-2 rounded">Explore Services</Link>
      <Link to="/products" className="bg-green-600 text-white px-4 py-2 rounded">View Products</Link>
    </div>
  </div>
);

export default Home;
