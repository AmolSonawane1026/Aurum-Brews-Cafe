import React from 'react';
import { Link } from 'react-router-dom';
import { MenuItem } from '../types';

interface MenuCardProps {
  item: MenuItem;
}

const MenuCard: React.FC<MenuCardProps> = ({ item }) => {
  return (
    <div className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={item.image} 
          alt={`${item.name} - Best food in Pune`} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
        />
        {item.isBestseller && (
          <span className="absolute top-3 right-3 bg-gold text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
            Bestseller
          </span>
        )}
        {item.isChefSpecial && (
          <span className="absolute top-3 left-3 bg-matte-black text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
            Chef's Special
          </span>
        )}
      </div>
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-serif text-lg font-bold text-matte-black group-hover:text-gold transition-colors line-clamp-1">
            {item.name}
          </h3>
          <span className="text-gold font-bold">{item.price}</span>
        </div>
        <p className="text-gray-500 text-sm line-clamp-2 mb-4 h-10">
          {item.description}
        </p>
        <Link 
          to={`/menu/${item.id}`} 
          className="inline-block text-xs font-bold uppercase tracking-widest text-matte-black border-b border-gold hover:text-gold transition-colors pb-1"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default MenuCard;