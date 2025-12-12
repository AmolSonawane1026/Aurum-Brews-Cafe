import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/profile');
  };

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4 pt-20">
      <div className="bg-white p-8 md:p-12 rounded-2xl shadow-2xl w-full max-w-md">
        <h2 className="text-3xl font-serif font-bold text-center text-matte-black mb-8">Welcome Back</h2>
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Email</label>
            <input type="email" className="w-full bg-cream border border-gray-200 p-4 rounded-lg focus:outline-none focus:border-gold" placeholder="you@example.com" />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Password</label>
            <input type="password" className="w-full bg-cream border border-gray-200 p-4 rounded-lg focus:outline-none focus:border-gold" placeholder="••••••••" />
          </div>
          <button type="submit" className="w-full bg-gold text-white font-bold uppercase tracking-widest py-4 rounded-lg hover:bg-matte-black transition-colors">
            Sign In
          </button>
        </form>
        <p className="text-center mt-6 text-gray-500">
          Don't have an account? <Link to="/signup" className="text-gold font-bold hover:underline">Sign Up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;