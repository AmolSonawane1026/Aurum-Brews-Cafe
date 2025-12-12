import React from 'react';

const About: React.FC = () => {
  return (
    <div className="pt-20 bg-cream min-h-screen">
      <div className="container mx-auto px-4 md:px-8 py-12">
        
        <header className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-matte-black mb-4">Our Story</h1>
          <p className="text-gold uppercase tracking-widest font-bold">Crafting The Soul of Pune Since 2018</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop" alt="Aurum Brews Interior Koregaon Park" className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700" />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-serif font-bold text-matte-black">A Café Inspired by Culture</h2>
            <p className="text-gray-600 leading-relaxed text-lg text-justify">
              Aurum Brews began with a simple mission: to create a space that reflects the intellectual and artistic spirit of Pune. Situated in the leafy lanes of <strong>Koregaon Park</strong>, we are more than just a place to grab a coffee. We are a sanctuary for thinkers, creators, and food enthusiasts.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg text-justify">
              Our founders, locals of Pune who grew up wandering the streets of <strong>FC Road</strong> and <strong>Camp</strong>, wanted to bring a global standard of specialty coffee to their hometown. They traveled from the estates of Chikmagalur to the cafes of Italy to bring back the finest brewing techniques. Today, we are proud to be recognized as a premier <strong>specialty coffee shop in Pune</strong>.
            </p>
          </div>
        </div>

        <div className="bg-white p-10 md:p-16 rounded-3xl shadow-sm border border-soft-brown mb-20">
          <h2 className="text-3xl font-serif font-bold text-center mb-10">Why We Are The Best Café in Pune</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-soft-brown rounded-full flex items-center justify-center mx-auto text-2xl">🌿</div>
              <h3 className="font-bold text-xl">Sustainably Sourced</h3>
              <p className="text-gray-500">We work directly with Indian farmers to source the finest single-origin beans and organic produce.</p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-soft-brown rounded-full flex items-center justify-center mx-auto text-2xl">👨‍🍳</div>
              <h3 className="font-bold text-xl">Artisan Culinary</h3>
              <p className="text-gray-500">From handcrafted pastas to delicate pastries, our kitchen is led by award-winning chefs.</p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-soft-brown rounded-full flex items-center justify-center mx-auto text-2xl">🎻</div>
              <h3 className="font-bold text-xl">Cultural Hub</h3>
              <p className="text-gray-500">Hosting live music, poetry nights, and workshops, making us the artistic soul of Koregaon Park.</p>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          <h2 className="text-3xl font-serif font-bold text-matte-black">Our Culinary Philosophy</h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            Food is an emotion in Pune. Whether it is the nostalgic bakeries of Camp or the modern eateries of <strong>Baner and Balewadi</strong>, the city loves to eat. At Aurum Brews, we bridge the gap between comfort food and gourmet dining.
          </p>
          <p className="text-gray-600 leading-relaxed text-lg">
            Our menu is designed to be inclusive. We offer extensive <strong>vegan and gluten-free options</strong> without compromising on taste. Our "Farm to Table" approach ensures that the salad in your bowl was harvested just hours ago from local hydroponic farms near <strong>Viman Nagar</strong>. This dedication to freshness is what makes our Italian pastas and breakfast bowls stand out.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;