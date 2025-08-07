import React from 'react';

const Services = () => {
  const serviceList = [
    { name: 'Healthcare Access', description: 'Nearest health camps, PHCs, ambulance info.' },
    { name: 'Education Support', description: 'Scholarships, schools, e-learning portals.' },
    { name: 'Water & Sanitation', description: 'Clean water access points, hygiene programs.' },
    { name: 'Government Schemes', description: 'Latest rural schemes with application links.' },
  ];

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-6">Available Rural Services</h2>
      {serviceList.map((service, index) => (
        <div key={index} className="mb-4 border p-4 rounded shadow-sm">
          <h3 className="text-xl font-semibold">{service.name}</h3>
          <p>{service.description}</p>
        </div>
      ))}
    </div>
  );
};

export default Services;
