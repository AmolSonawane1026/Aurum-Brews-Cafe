import React from 'react';
import Hero from '../components/Hero';
import MenuCard from '../components/MenuCard';
import { MENU_ITEMS, TESTIMONIALS } from '../constants';
import { Star, MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const featuredItems = MENU_ITEMS.filter(item => item.isBestseller || item.isChefSpecial).slice(0, 3);

  return (
    <div className="bg-cream">
      <Hero />
      
      {/* Intro Section - SEO Heavy */}
      <section className="py-20 px-4 md:px-8 container mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-matte-black mb-6">
          The Heart of <span className="text-gold italic">Culture & Cuisine</span>
        </h2>
        <div className="w-24 h-1 bg-gold mx-auto mb-8"></div>
        <p className="max-w-3xl mx-auto text-gray-600 text-lg leading-relaxed mb-8">
          Welcome to <strong>Aurum Brews</strong>, the <strong className="text-gold">best café in Pune</strong> for those who seek more than just coffee. Located in the vibrant lanes of <strong>Koregaon Park</strong>, we bring you a sanctuary where artisanal flavors meet artistic vibes. Whether you are driving down from <strong>Hinjawadi</strong> for a weekend brunch or walking in from <strong>Viman Nagar</strong> for an evening poetry session, our doors are open to serve you the finest Italian pastas, specialty breakfast bowls, and handcrafted desserts.
        </p>
        <p className="max-w-3xl mx-auto text-gray-600 text-lg leading-relaxed">
          We pride ourselves on being a <strong>Pune vegetarian-friendly café</strong> (with exquisite non-veg options) that champions local produce and sustainable brewing. Taste the soul of Pune in every bite.
        </p>
      </section>

      {/* Featured Menu */}
      <section className="py-16 bg-soft-brown/30">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-gold font-bold uppercase tracking-widest text-sm">Our Favorites</span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold mt-2">Chef's Recommendations</h2>
            </div>
            <Link to="/menu" className="hidden md:flex items-center text-matte-black font-bold hover:text-gold transition-colors">
              View Full Menu <ArrowRight size={18} className="ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredItems.map(item => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>

          <div className="mt-12 text-center md:hidden">
            <Link to="/menu" className="inline-flex items-center text-matte-black font-bold hover:text-gold transition-colors border-b border-matte-black pb-1">
              View Full Menu <ArrowRight size={18} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Parallax Quote */}
      <section className="py-32 bg-fixed bg-cover bg-center relative" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=2574&auto=format&fit=crop")' }}>
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h3 className="text-3xl md:text-5xl font-serif text-white italic leading-snug">
            "Where every sip tells a story, and every plate is a canvas."
          </h3>
          <p className="text-gold mt-6 uppercase tracking-widest font-bold">— The Aurum Philosophy</p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 container mx-auto px-4 md:px-8">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-center mb-16">What Pune Is Saying</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TESTIMONIALS.map(t => (
            <div key={t.id} className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <div className="flex text-gold mb-4">
                {[...Array(t.rating)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
              </div>
              <p className="text-gray-600 italic mb-6 text-lg">"{t.comment}"</p>
              <div>
                <h4 className="font-bold text-matte-black">{t.name}</h4>
                <span className="text-sm text-gray-400">{t.role}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Location CTA */}
      <section className="py-20 bg-matte-black text-white text-center">
        <div className="container mx-auto px-4">
          <MapPin size={40} className="text-gold mx-auto mb-6" />
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">Visit Us in Koregaon Park</h2>
          <p className="text-gray-400 max-w-2xl mx-auto mb-10 text-lg">
            Located conveniently near <strong>Osho Ashram</strong> and <strong>Viman Nagar</strong>. Experience the finest ambience, perfect for dates, work, or family dinners.
          </p>
          <Link to="/contact" className="inline-block bg-gold text-white px-10 py-4 rounded-full font-bold uppercase tracking-wider hover:bg-white hover:text-gold transition-all">
            Get Directions
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;