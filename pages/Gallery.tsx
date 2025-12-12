import React from 'react';

const Gallery: React.FC = () => {
  const images = [
    "https://picsum.photos/800/600?random=50",
    "https://picsum.photos/600/800?random=51",
    "https://picsum.photos/800/800?random=52",
    "https://picsum.photos/600/400?random=53",
    "https://picsum.photos/800/1000?random=54",
    "https://picsum.photos/700/700?random=55",
  ];

  return (
    <div className="pt-24 pb-20 bg-cream min-h-screen">
      <div className="container mx-auto px-4">
        <header className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-matte-black mb-4">Our Gallery</h1>
          <p className="text-gray-600">Glimpses of life at Aurum Brews.</p>
        </header>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((src, idx) => (
            <div key={idx} className="break-inside-avoid rounded-xl overflow-hidden shadow-lg group relative">
              <img src={src} alt="Aurum Brews Pune Gallery" className="w-full h-auto transform transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white font-serif italic text-lg">@aurumbrews</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;