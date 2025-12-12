import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Background Image with Parallax Effect */}
      <div 
        className="absolute inset-0 bg-fixed bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop")' }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4">
        <span className="text-gold uppercase tracking-[0.3em] text-sm md:text-base mb-4 animate-fade-in font-bold">
          Located in Koregaon Park, Pune
        </span>
        <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-white font-bold mb-6 leading-tight animate-slide-up max-w-4xl">
          Pune’s Most Loved <br/> <span className="italic text-gold">Café Experience</span>
        </h1>
        <p className="text-gray-200 text-lg md:text-xl max-w-2xl mb-10 animate-fade-in delay-200 font-light">
          Brewed Fresh, Served Warm. Experience the fusion of art, culture, and culinary excellence in the heart of the city.
        </p>
        
        <div className="flex flex-col md:flex-row gap-4 animate-fade-in delay-300">
          <Link to="/reservations" className="bg-gold text-white px-8 py-3 rounded-full font-bold uppercase tracking-wider hover:bg-white hover:text-gold transition-all shadow-lg hover:shadow-gold/50">
            Reserve a Table
          </Link>
          <Link to="/menu" className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-bold uppercase tracking-wider hover:bg-white hover:text-matte-black transition-all">
            View Menu
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-white/70">
        <ChevronDown size={32} />
      </div>
    </div>
  );
};

export default Hero;