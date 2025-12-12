import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, MapPin, Phone, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-matte-black text-cream pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-gray-700 pb-12">
          
          {/* Brand & Intro */}
          <div className="space-y-4">
            <h3 className="font-serif text-3xl text-gold">Aurum Brews</h3>
            <p className="text-gray-400 leading-relaxed text-sm">
              Crafting unforgettable dining experiences in Pune. We are a premium café located in Koregaon Park, serving the finest artisan coffee, Italian specialties, and soulful vibes. Inspired by culture, community, and creativity.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="hover:text-gold transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-gold transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-gold transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4 md:pl-10">
            <h4 className="font-serif text-xl text-white">Discover</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/menu" className="hover:text-gold transition-colors">Our Menu</Link></li>
              <li><Link to="/reservations" className="hover:text-gold transition-colors">Book a Table</Link></li>
              <li><Link to="/gallery" className="hover:text-gold transition-colors">Gallery</Link></li>
              <li><Link to="/events" className="hover:text-gold transition-colors">Events & Live Music</Link></li>
              <li><Link to="/careers" className="hover:text-gold transition-colors">Careers - Join Us</Link></li>
              <li><Link to="/blog" className="hover:text-gold transition-colors">Coffee Culture Blog</Link></li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="space-y-4">
            <h4 className="font-serif text-xl text-white">Visit Us</h4>
            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex items-start space-x-3">
                <MapPin size={18} className="text-gold shrink-0 mt-1" />
                <p>Lane 5, Koregaon Park, Pune, Maharashtra 411001.<br/>Near Viman Nagar & Kalyani Nagar.</p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-gold shrink-0" />
                <p>+91 98765 43210</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-gold shrink-0" />
                <p>hello@aurumbrews.com</p>
              </div>
              <div className="pt-2">
                <p className="text-white font-medium">Open Daily</p>
                <p>8:00 AM - 11:30 PM</p>
              </div>
            </div>
          </div>
        </div>

        {/* SEO Keywords Block (Subtle) */}
        <div className="pt-8 text-center">
          <p className="text-xs text-gray-600">
            Best Café in Pune | Koregaon Park Restaurants | Artistic Cafés near Viman Nagar | Specialty Coffee Pune | Breakfast Places in Balewadi | Italian Café Pune | Live Music Pune
          </p>
          <p className="text-xs text-gray-600 mt-2">
            © {new Date().getFullYear()} Aurum Brews. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;