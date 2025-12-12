import React from 'react';
import { User, Calendar, Settings } from 'lucide-react';

const Profile: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-cream min-h-screen">
      <div className="container mx-auto px-4 md:px-8">
        <h1 className="text-4xl font-serif font-bold mb-8">My Account</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Sidebar */}
          <div className="bg-white p-6 rounded-xl shadow-md h-fit">
             <div className="flex items-center space-x-4 mb-6">
               <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center text-white text-2xl font-bold">
                 JD
               </div>
               <div>
                 <h3 className="font-bold text-lg">John Doe</h3>
                 <p className="text-sm text-gray-500">Gold Member</p>
               </div>
             </div>
             <nav className="space-y-2">
               <button className="w-full text-left px-4 py-2 bg-soft-brown/30 text-gold font-bold rounded-lg">Dashboard</button>
               <button className="w-full text-left px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg">Upcoming Reservations</button>
               <button className="w-full text-left px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg">Order History</button>
               <button className="w-full text-left px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg">Settings</button>
             </nav>
          </div>

          {/* Main Content */}
          <div className="md:col-span-2 space-y-8">
             <div className="bg-white p-8 rounded-xl shadow-md">
               <h3 className="text-xl font-serif font-bold mb-4">Upcoming Reservations</h3>
               <div className="bg-cream p-4 rounded-lg border border-gold/30 flex justify-between items-center">
                 <div>
                   <p className="font-bold">Dinner for 2</p>
                   <p className="text-sm text-gray-500">Tomorrow, 8:00 PM</p>
                 </div>
                 <span className="text-gold font-bold text-sm bg-white px-3 py-1 rounded-full shadow-sm">Confirmed</span>
               </div>
               <div className="text-center mt-6">
                 <p className="text-gray-400 text-sm">No other upcoming bookings.</p>
               </div>
             </div>

             <div className="bg-white p-8 rounded-xl shadow-md">
               <h3 className="text-xl font-serif font-bold mb-4">Recent Favorites</h3>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <div className="p-4 border border-gray-100 rounded-lg">
                   <p className="font-bold">Signature Gold Latte</p>
                   <p className="text-xs text-gray-400">Ordered 3 times</p>
                 </div>
                 <div className="p-4 border border-gray-100 rounded-lg">
                   <p className="font-bold">Truffle Risotto</p>
                   <p className="text-xs text-gray-400">Ordered 1 time</p>
                 </div>
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;