import React from 'react';
import { EVENTS } from '../constants';
import { Calendar, Clock } from 'lucide-react';

const Events: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-cream min-h-screen">
      <div className="container mx-auto px-4">
        <header className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-matte-black mb-4">Events & Live Music</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Experience the vibrant culture of Pune. From <strong>Live Music</strong> to <strong>Poetry Nights</strong>, Aurum Brews is the hub for artists and enthusiasts in Koregaon Park.
          </p>
        </header>

        <div className="space-y-12 max-w-5xl mx-auto">
          {EVENTS.map((event, index) => (
            <div key={event.id} className={`flex flex-col md:flex-row gap-8 bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
              <div className="w-full md:w-1/2 h-64 md:h-auto relative">
                <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                <div className="absolute top-4 left-4 bg-gold text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  {event.type}
                </div>
              </div>
              <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                <div className="flex items-center space-x-6 mb-4 text-gray-500 text-sm font-bold uppercase tracking-wider">
                  <span className="flex items-center"><Calendar size={16} className="mr-2 text-gold" /> {event.date}</span>
                  <span className="flex items-center"><Clock size={16} className="mr-2 text-gold" /> {event.time}</span>
                </div>
                <h2 className="text-3xl font-serif font-bold text-matte-black mb-4">{event.title}</h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {event.description}
                </p>
                <button className="self-start px-8 py-3 border border-matte-black text-matte-black rounded-full font-bold uppercase text-xs tracking-widest hover:bg-matte-black hover:text-white transition-colors">
                  RSVP Now
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <h3 className="text-2xl font-serif font-bold mb-4">Want to Perform?</h3>
          <p className="text-gray-600 max-w-2xl mx-auto mb-6">
            We are always looking for local talent from Pune. Whether you are a stand-up comedian from Baner or a musician from FC Road, reach out to us.
          </p>
          <a href="mailto:events@aurumbrews.com" className="text-gold font-bold hover:underline">events@aurumbrews.com</a>
        </div>
      </div>
    </div>
  );
};

export default Events;