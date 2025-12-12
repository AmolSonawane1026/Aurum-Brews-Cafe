import React, { useState } from 'react';
import MenuCard from '../components/MenuCard';
import { MENU_ITEMS } from '../constants';

const categories = ["All", "Coffee & Beverages", "Breakfast Bowls", "Italian Pastas", "Pastries & Desserts", "Sandwiches & Wraps"];

const Menu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems = activeCategory === "All" 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <div className="pt-24 pb-16 bg-cream min-h-screen">
      <div className="container mx-auto px-4 md:px-8">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-matte-black mb-4">Our Menu</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover a symphony of flavors crafted with passion. From the <strong>best coffee in Pune</strong> to artisan Italian pastas, every dish is a masterpiece.
          </p>
        </header>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all border ${
                activeCategory === cat 
                  ? 'bg-gold text-white border-gold shadow-lg' 
                  : 'bg-transparent text-gray-500 border-gray-300 hover:border-gold hover:text-gold'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map(item => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
        
        {filteredItems.length === 0 && (
          <p className="text-center text-gray-500 mt-10">No items found in this category.</p>
        )}

        <div className="mt-20 p-8 bg-soft-brown/30 rounded-xl text-center">
          <h3 className="font-serif text-2xl font-bold mb-2">Dietary Requirements?</h3>
          <p className="text-gray-600">
            We offer Vegan, Gluten-Free, and Jain options for most of our dishes. Please ask your server at our <strong>Koregaon Park café</strong> for assistance.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Menu;