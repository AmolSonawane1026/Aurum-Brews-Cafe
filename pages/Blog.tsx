import React from 'react';
import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../constants';
import { ArrowRight } from 'lucide-react';

const Blog: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-cream min-h-screen">
      <div className="container mx-auto px-4">
        <header className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-matte-black mb-4">The Brew Log</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Stories about coffee, culture, and the culinary secrets of Pune. Read why we are the <strong>best café in Pune</strong>.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {BLOG_POSTS.map(post => (
            <article key={post.id} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all flex flex-col">
              <div className="h-64 overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform hover:scale-105 duration-500" />
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex justify-between items-center text-xs text-gray-400 uppercase tracking-widest font-bold mb-4">
                  <span>{post.category}</span>
                  <span>{post.date}</span>
                </div>
                <h2 className="text-2xl font-serif font-bold text-matte-black mb-4 hover:text-gold transition-colors">
                  <Link to={`/blog/${post.id}`}>{post.title}</Link>
                </h2>
                <p className="text-gray-600 mb-6 flex-1">{post.excerpt}</p>
                <Link to={`/blog/${post.id}`} className="text-gold font-bold uppercase text-xs tracking-widest flex items-center hover:underline">
                  Read Article <ArrowRight size={14} className="ml-2" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;