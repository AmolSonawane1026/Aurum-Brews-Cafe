import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { MENU_ITEMS } from '../constants';
import { ArrowLeft, ChefHat, Info, Leaf } from 'lucide-react';

const DishDetails: React.FC = () => {
  const { id } = useParams();
  const item = MENU_ITEMS.find(i => i.id === id);

  if (!item) {
    return (
      <div className="pt-32 text-center h-screen bg-cream">
        <h2 className="text-2xl font-serif">Dish not found</h2>
        <Link to="/menu" className="text-gold underline mt-4 block">Back to Menu</Link>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16 bg-cream min-h-screen">
      <div className="container mx-auto px-4 md:px-8">
        <Link to="/menu" className="inline-flex items-center text-gray-500 hover:text-gold mb-8 transition-colors">
          <ArrowLeft size={18} className="mr-2" /> Back to Menu
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image */}
          <div className="rounded-2xl overflow-hidden shadow-2xl h-[400px] lg:h-[600px]">
            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center">
            <div className="flex items-center space-x-4 mb-4">
               <span className="text-gold uppercase tracking-widest text-sm font-bold">{item.category}</span>
               {item.isBestseller && <span className="bg-gold text-white text-xs px-2 py-1 rounded">Bestseller</span>}
            </div>
            
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-matte-black mb-4">{item.name}</h1>
            <p className="text-3xl text-gold font-bold mb-8">{item.price}</p>
            
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              {item.description}
            </p>

            <div className="space-y-6">
              <div className="flex items-start">
                <ChefHat className="text-gold mr-4 mt-1" />
                <div>
                  <h4 className="font-bold text-matte-black">Flavor Profile</h4>
                  <p className="text-gray-500">{item.flavorProfile || 'Balanced and delicious.'}</p>
                </div>
              </div>

              {item.ingredients && (
                <div className="flex items-start">
                  <Leaf className="text-gold mr-4 mt-1" />
                  <div>
                    <h4 className="font-bold text-matte-black">Key Ingredients</h4>
                    <p className="text-gray-500">{item.ingredients.join(', ')}</p>
                  </div>
                </div>
              )}

              {item.allergens && (
                <div className="flex items-start">
                  <Info className="text-gold mr-4 mt-1" />
                  <div>
                    <h4 className="font-bold text-matte-black">Allergen Info</h4>
                    <p className="text-gray-500">Contains: {item.allergens.join(', ')}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-10 pt-10 border-t border-gray-200">
               <h3 className="font-serif text-2xl font-bold mb-4">Why Try This?</h3>
               <p className="text-gray-600 mb-6">
                 Rated as one of the best <strong>{item.category.toLowerCase()} options in Pune</strong>, this dish represents our commitment to quality. Sourced from {item.origin || 'local farms in Maharashtra'}.
               </p>
               <Link to="/reservations" className="inline-block w-full text-center bg-matte-black text-white py-4 rounded-xl font-bold uppercase tracking-wider hover:bg-gold transition-colors">
                 Reserve a Table to Taste This
               </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DishDetails;