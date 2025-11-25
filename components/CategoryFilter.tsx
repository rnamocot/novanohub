'use client';

import { useState } from 'react';

const categories = [
  'All Files',
  'Technical Drawings',
  'Installation Guides',
  'Product List',
  'Pricing',
  'Certificates',
];

export default function CategoryFilter() {
  const [selectedCategory, setSelectedCategory] = useState('All Files');

  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setSelectedCategory(category)}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            selectedCategory === category
              ? 'bg-primary text-white'
              : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
