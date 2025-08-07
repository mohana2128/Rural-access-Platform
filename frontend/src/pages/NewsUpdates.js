import React from 'react';

const NewsUpdates = () => {
  const updates = [
    { title: 'New Irrigation Scheme Announced', date: 'Aug 2025' },
    { title: 'Free Medical Camp in Village A', date: 'Aug 2025' },
    { title: 'Organic Farming Workshop', date: 'July 2025' },
  ];

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-6">Latest Rural News & Updates</h2>
      <ul className="list-disc list-inside">
        {updates.map((news, index) => (
          <li key={index} className="mb-3">
            <strong>{news.title}</strong> – <span>{news.date}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NewsUpdates;
