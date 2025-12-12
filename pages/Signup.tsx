import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Signup: React.FC = () => {
  const navigate = useNavigate();
  
  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/profile');
  };

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4 pt-20">
      <div className="bg-white p-8 md:p-12 rounded-2xl shadow-2xl w-full max-w-md">
        <h2 className="text-3xl font-serif font-bold text-center text-matte-black mb-2">Join Aurum</h2>
        <p className="text-center text-gray-500 mb-8">Get exclusive offers & priority booking</p>
        <form onSubmit={handleSignup} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
            <input type="text" className="w-full bg-cream border border-gray-200 p-4 rounded-lg focus:outline-none focus:border-gold" />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Email</label>
            <input type="email" className="w-full bg-cream border border-gray-200 p-4 rounded-lg focus:outline-none focus:border-gold" />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Password</label>
            <input type="password" className="w-full bg-cream border border-gray-200 p-4 rounded-lg focus:outline-none focus:border-gold" />
          </div>
          <button type="submit" className="w-full bg-gold text-white font-bold uppercase tracking-widest py-4 rounded-lg hover:bg-matte-black transition-colors">
            Create Account
          </button>
        </form>
        <p className="text-center mt-6 text-gray-500">
          Already a member? <Link to="/login" className="text-gold font-bold hover:underline">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;