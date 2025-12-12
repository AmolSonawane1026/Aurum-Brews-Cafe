import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { BLOG_POSTS } from '../constants';
import { ArrowLeft, User, Calendar } from 'lucide-react';

const BlogDetails: React.FC = () => {
  const { id } = useParams();
  const post = BLOG_POSTS.find(p => p.id === id);

  if (!post) return <div className="pt-32 text-center">Post not found</div>;

  return (
    <div className="pt-24 pb-20 bg-cream min-h-screen">
      <div className="container mx-auto px-4 max-w-3xl">
        <Link to="/blog" className="inline-flex items-center text-gray-500 hover:text-gold mb-8">
          <ArrowLeft size={18} className="mr-2" /> Back to Blog
        </Link>
        
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-matte-black mb-6 leading-tight">{post.title}</h1>
        
        <div className="flex items-center space-x-6 text-gray-500 text-sm mb-10 border-b border-gray-200 pb-6">
          <span className="flex items-center"><User size={16} className="mr-2" /> {post.author}</span>
          <span className="flex items-center"><Calendar size={16} className="mr-2" /> {post.date}</span>
          <span className="text-gold font-bold uppercase tracking-wider">{post.category}</span>
        </div>

        <img src={post.image} alt={post.title} className="w-full h-[400px] object-cover rounded-2xl mb-12 shadow-lg" />

        <div className="prose prose-lg prose-headings:font-serif prose-a:text-gold hover:prose-a:text-matte-black text-gray-700 leading-relaxed"
             dangerouslySetInnerHTML={{ __html: post.content }} />
        
        <div className="mt-16 bg-soft-brown/20 p-8 rounded-xl">
          <h3 className="font-serif text-2xl font-bold mb-4">Share this story</h3>
          <p className="text-gray-600 mb-0">Love this article about Pune's coffee scene? Share it with your friends!</p>
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;