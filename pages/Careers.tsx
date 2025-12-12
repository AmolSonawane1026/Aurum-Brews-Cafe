import React from 'react';
import { Link } from 'react-router-dom';

const Careers: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-cream min-h-screen">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-matte-black mb-6">Join Our Tribe</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Build a career at Pune's most premium culinary destination. We are looking for passionate individuals who love coffee, food, and people.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
          <div className="bg-white p-8 rounded-xl shadow-md border-l-4 border-gold">
            <h3 className="text-2xl font-bold font-serif mb-2">Head Barista</h3>
            <p className="text-gray-500 mb-4">Location: Koregaon Park</p>
            <p className="text-gray-600 mb-6">Requires 3+ years of experience with specialty coffee, latte art, and manual brewing methods.</p>
            <button className="text-gold font-bold uppercase text-xs tracking-widest border-b border-gold pb-1">Apply Now</button>
          </div>
          
          <div className="bg-white p-8 rounded-xl shadow-md border-l-4 border-matte-black">
            <h3 className="text-2xl font-bold font-serif mb-2">Pastry Chef</h3>
            <p className="text-gray-500 mb-4">Location: Koregaon Park</p>
            <p className="text-gray-600 mb-6">Experience in French pastries, sourdough baking, and menu innovation required.</p>
            <button className="text-gold font-bold uppercase text-xs tracking-widest border-b border-gold pb-1">Apply Now</button>
          </div>
        </div>

        <div className="bg-soft-brown/20 p-12 rounded-2xl text-center max-w-4xl mx-auto">
          <h2 className="text-3xl font-serif font-bold mb-4">Why Work With Us?</h2>
          <p className="text-gray-700 mb-6">
            We offer competitive salaries, global training workshops, and a vibrant work culture in the heart of Pune. Be part of a team that is redefining the <strong>Pune restaurant scene</strong>.
          </p>
          <Link to="/contact" className="bg-matte-black text-white px-8 py-3 rounded-full font-bold uppercase tracking-wider hover:bg-gold transition-colors">
            Contact HR
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Careers;