import React, { useState } from 'react';
import { Calendar, Clock, Users, CheckCircle } from 'lucide-react';

const Reservations: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    request: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Logic to send data to backend would go here
  };

  return (
    <div className="pt-24 pb-20 bg-cream min-h-screen">
      <div className="container mx-auto px-4">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-matte-black mb-4">Book A Table</h1>
          <p className="text-gray-600 max-w-xl mx-auto">
            Reserve your spot at the most aesthetic café in <strong>Koregaon Park</strong>. Priority seating available for pre-bookings.
          </p>
        </header>

        <div className="flex flex-col lg:flex-row gap-12 items-start max-w-6xl mx-auto">
          
          {/* Form */}
          <div className="w-full lg:w-2/3 bg-white p-8 md:p-12 rounded-2xl shadow-xl">
            {submitted ? (
              <div className="text-center py-12">
                <CheckCircle size={64} className="text-gold mx-auto mb-6" />
                <h3 className="text-2xl font-bold mb-2">Reservation Confirmed!</h3>
                <p className="text-gray-600">We look forward to hosting you at Aurum Brews.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Name</label>
                    <input type="text" required className="w-full bg-cream border-none p-4 rounded-lg focus:ring-2 focus:ring-gold" placeholder="John Doe" 
                      onChange={e => setFormData({...formData, name: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Phone</label>
                    <input type="tel" required className="w-full bg-cream border-none p-4 rounded-lg focus:ring-2 focus:ring-gold" placeholder="+91 9876543210" 
                      onChange={e => setFormData({...formData, phone: e.target.value})} />
                  </div>
                </div>

                <div>
                   <label className="block text-sm font-bold text-gray-700 mb-2">Email</label>
                   <input type="email" required className="w-full bg-cream border-none p-4 rounded-lg focus:ring-2 focus:ring-gold" placeholder="john@example.com" 
                     onChange={e => setFormData({...formData, email: e.target.value})} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2"><Calendar className="inline w-4 h-4 mr-1"/> Date</label>
                    <input type="date" required className="w-full bg-cream border-none p-4 rounded-lg focus:ring-2 focus:ring-gold" 
                      onChange={e => setFormData({...formData, date: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2"><Clock className="inline w-4 h-4 mr-1"/> Time</label>
                    <select className="w-full bg-cream border-none p-4 rounded-lg focus:ring-2 focus:ring-gold"
                      onChange={e => setFormData({...formData, time: e.target.value})}>
                      <option>Morning (8am - 12pm)</option>
                      <option>Lunch (12pm - 4pm)</option>
                      <option>Evening (4pm - 7pm)</option>
                      <option>Dinner (7pm - 11pm)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2"><Users className="inline w-4 h-4 mr-1"/> Guests</label>
                    <select className="w-full bg-cream border-none p-4 rounded-lg focus:ring-2 focus:ring-gold"
                      onChange={e => setFormData({...formData, guests: e.target.value})}>
                      {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n} People</option>)}
                      <option value="group">Large Group (8+)</option>
                    </select>
                  </div>
                </div>

                <div>
                   <label className="block text-sm font-bold text-gray-700 mb-2">Special Requests</label>
                   <textarea rows={3} className="w-full bg-cream border-none p-4 rounded-lg focus:ring-2 focus:ring-gold" placeholder="Birthday, Anniversary, Outdoor seating..." 
                     onChange={e => setFormData({...formData, request: e.target.value})} />
                </div>

                <button type="submit" className="w-full bg-gold text-white font-bold uppercase tracking-widest py-4 rounded-lg hover:bg-matte-black transition-colors shadow-lg">
                  Confirm Reservation
                </button>
              </form>
            )}
          </div>

          {/* Info */}
          <div className="w-full lg:w-1/3 space-y-8">
            <div className="bg-matte-black text-white p-8 rounded-2xl shadow-xl">
              <h3 className="font-serif text-2xl mb-4 text-gold">Opening Hours</h3>
              <div className="space-y-2 text-gray-300">
                <div className="flex justify-between"><span>Mon - Thu</span> <span>8:00 AM - 10:30 PM</span></div>
                <div className="flex justify-between text-white font-bold"><span>Fri - Sun</span> <span>8:00 AM - 11:30 PM</span></div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <h3 className="font-serif text-2xl mb-4 text-matte-black">Peak Hours Info</h3>
              <p className="text-gray-600 text-sm mb-4">
                We experience high traffic during weekends (7 PM - 9 PM). We recommend booking 24 hours in advance for <strong>Friday and Saturday evenings</strong>.
              </p>
              <p className="text-gray-600 text-sm">
                <strong>Location:</strong> Lane 5, Koregaon Park. Valet parking available.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Reservations;