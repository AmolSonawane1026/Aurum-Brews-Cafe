import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="pt-24 pb-0 bg-cream min-h-screen">
      <div className="container mx-auto px-4 mb-20">
        <header className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-matte-black mb-4">Visit Us Today</h1>
          <p className="text-gray-600">The heart of Koregaon Park, Pune.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto items-start">
          <div className="bg-white p-10 rounded-2xl shadow-xl space-y-8">
            <h2 className="text-2xl font-serif font-bold text-matte-black">Get In Touch</h2>
            
            <div className="flex items-start">
              <div className="bg-soft-brown p-3 rounded-full mr-4 text-matte-black"><MapPin size={24} /></div>
              <div>
                <h4 className="font-bold text-lg mb-1">Our Location</h4>
                <p className="text-gray-600">Shop No. 5, Lane 5, Koregaon Park,<br/>Pune, Maharashtra 411001</p>
                <p className="text-xs text-gray-400 mt-2">Landmark: Near Osho Ashram</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-soft-brown p-3 rounded-full mr-4 text-matte-black"><Phone size={24} /></div>
              <div>
                <h4 className="font-bold text-lg mb-1">Call Us</h4>
                <p className="text-gray-600">+91 98765 43210</p>
                <p className="text-gray-600">+91 20 1234 5678</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-soft-brown p-3 rounded-full mr-4 text-matte-black"><Mail size={24} /></div>
              <div>
                <h4 className="font-bold text-lg mb-1">Email</h4>
                <p className="text-gray-600">reservations@aurumbrews.com</p>
                <p className="text-gray-600">careers@aurumbrews.com</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-soft-brown p-3 rounded-full mr-4 text-matte-black"><Clock size={24} /></div>
              <div>
                <h4 className="font-bold text-lg mb-1">Opening Hours</h4>
                <p className="text-gray-600">Mon - Thu: 8 AM - 10:30 PM</p>
                <p className="text-gray-600">Fri - Sun: 8 AM - 11:30 PM</p>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="h-full min-h-[400px] bg-gray-200 rounded-2xl overflow-hidden relative shadow-lg">
             <iframe 
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.997935405673!2d73.88607697503833!3d18.53456398256165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c056fa4d8169%3A0x9b9c0c1b00000000!2sKoregaon%20Park%2C%20Pune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1698765432100!5m2!1sen!2sin" 
               width="100%" 
               height="100%" 
               style={{border:0}} 
               allowFullScreen={true} 
               loading="lazy" 
               className="absolute inset-0 w-full h-full"
             ></iframe>
          </div>
        </div>
        
        <div className="mt-16 text-center max-w-3xl mx-auto">
          <p className="text-gray-500 text-sm">
            Whether you are searching for <strong>cafés in Kalyani Nagar</strong> or <strong>restaurants in Bund Garden</strong>, we are just a short drive away. Valet parking is available for all our guests.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contact;