import { BlogPost, EventItem, MenuItem, Testimonial } from './types';


// Mock Menu Data
export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Aurum Signature Gold Latte',
    category: 'Coffee & Beverages',
    price: '₹350',
    description: 'Our signature blend infused with edible 24k gold flakes, saffron from Kashmir, and creamy almond milk. The best handcrafted cappuccino experience in Pune.',
    image: 'https://picsum.photos/800/600?random=1',
    flavorProfile: 'Rich, aromatic, slightly sweet with saffron notes.',
    ingredients: ['Espresso', 'Almond Milk', 'Saffron', '24k Gold Flakes'],
    allergens: ['Nuts'],
    origin: 'House Blend (Coorg & Ethiopia)',
    isBestseller: true,
  },
  {
    id: '2',
    name: 'Koregaon Park Avocado Toast',
    category: 'Breakfast Bowls',
    price: '₹450',
    description: 'Sourdough bread topped with smashed avocado, poached eggs, chili flakes, and microgreens sourced locally from Viman Nagar farms.',
    image: 'https://picsum.photos/800/600?random=2',
    flavorProfile: 'Fresh, creamy, savory.',
    ingredients: ['Sourdough', 'Avocado', 'Eggs', 'Chili Flakes'],
    allergens: ['Gluten', 'Eggs'],
    isChefSpecial: true,
  },
  {
    id: '3',
    name: 'Truffle Mushroom Risotto',
    category: 'Italian Pastas',
    price: '₹650',
    description: 'Creamy Arborio rice cooked with wild mushrooms and finished with truffle oil. A favorite for Italian food lovers in Pune.',
    image: 'https://picsum.photos/800/600?random=3',
    flavorProfile: 'Earthy, rich, umami.',
    ingredients: ['Arborio Rice', 'Wild Mushrooms', 'Truffle Oil', 'Parmesan'],
    allergens: ['Dairy'],
    isBestseller: true,
  },
  {
    id: '4',
    name: 'Belgian Dark Chocolate Ganache',
    category: 'Pastries & Desserts',
    price: '₹320',
    description: 'Decadent 70% dark chocolate tart served with raspberry coulis.',
    image: 'https://picsum.photos/800/600?random=4',
    ingredients: ['Dark Chocolate', 'Cream', 'Raspberry'],
    allergens: ['Dairy', 'Gluten'],
  },
  {
    id: '5',
    name: 'Spicy Chipotle Chicken Wrap',
    category: 'Sandwiches & Wraps',
    price: '₹380',
    description: 'Grilled chicken tossed in chipotle sauce, wrapped with crunchy veggies.',
    image: 'https://picsum.photos/800/600?random=5',
    ingredients: ['Chicken', 'Tortilla', 'Chipotle', 'Lettuce'],
    allergens: ['Gluten'],
  },

  // ----- Added Menu Items -----
  {
    id: '6',
    name: 'Baner Cold Brew Tonic',
    category: 'Coffee & Beverages',
    price: '₹280',
    description: 'Slow-steeped cold brew served over ice with sparkling tonic and an orange twist, inspired by Baner’s vibrant café culture.',
    image: 'https://picsum.photos/800/600?random=6',
    flavorProfile: 'Citrusy, refreshing, lightly bitter.',
    ingredients: ['Cold Brew', 'Tonic Water', 'Orange Peel'],
    allergens: [],
    origin: 'Single-origin Coorg',
    isBestseller: false,
  },
  {
    id: '7',
    name: 'Viman Nagar Power Smoothie Bowl',
    category: 'Breakfast Bowls',
    price: '₹420',
    description: 'Acai and mixed berry smoothie bowl topped with granola, chia seeds, and seasonal fruits for a wholesome breakfast.',
    image: 'https://picsum.photos/800/600?random=7',
    flavorProfile: 'Fruity, tangy, refreshing.',
    ingredients: ['Acai', 'Mixed Berries', 'Granola', 'Chia Seeds', 'Banana'],
    allergens: ['Nuts', 'Gluten'],
    isChefSpecial: false,
  },
  {
    id: '8',
    name: 'House-made Burrata Bruschetta',
    category: 'Italian Pastas',
    price: '₹590',
    description: 'Toasted sourdough topped with creamy burrata, cherry tomatoes, basil, and aged balsamic reduction.',
    image: 'https://picsum.photos/800/600?random=8',
    flavorProfile: 'Creamy, tangy, herby.',
    ingredients: ['Burrata', 'Sourdough', 'Cherry Tomatoes', 'Basil', 'Balsamic'],
    allergens: ['Dairy', 'Gluten'],
    isBestseller: true,
  },
  {
    id: '9',
    name: 'FC Road Classic Veg Club Sandwich',
    category: 'Sandwiches & Wraps',
    price: '₹340',
    description: 'Triple-layer toasted sandwich loaded with crisp veggies, cheese, and house special herb mayo.',
    image: 'https://picsum.photos/800/600?random=9',
    flavorProfile: 'Savory, crunchy, comforting.',
    ingredients: ['Bread', 'Lettuce', 'Tomato', 'Cucumber', 'Cheese', 'Herb Mayo'],
    allergens: ['Gluten', 'Dairy', 'Eggs'],
  },
  {
    id: '10',
    name: 'Kalyani Nagar Biscoff Cheesecake Jar',
    category: 'Pastries & Desserts',
    price: '₹310',
    description: 'No-bake cheesecake layered with Lotus Biscoff crumble served in a convenient dessert jar.',
    image: 'https://picsum.photos/800/600?random=12',
    flavorProfile: 'Sweet, spiced, creamy.',
    ingredients: ['Cream Cheese', 'Biscoff', 'Whipping Cream', 'Butter'],
    allergens: ['Dairy', 'Gluten'],
    isBestseller: true,
  }
];


// Mock Blog Data
export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'The Rise of Specialty Coffee Culture in Pune',
    excerpt: 'Explore how Pune is transforming into a hub for artisan coffee lovers, from Koregaon Park to Baner.',
    date: 'October 15, 2023',
    author: 'Rohan Deshmukh',
    category: 'Coffee Culture',
    image: 'https://picsum.photos/800/600?random=10',
    content: `
      <h2>The Coffee Revolution in Pune</h2>
      <p>Pune has always been a city of culture, education, and recently, a booming culinary scene. However, the last few years have seen a significant shift in how Punekars consume their caffeine. Gone are the days of instant coffee; the city is now embracing the "Third Wave" of coffee movement with open arms.</p>
      
      <p>At <strong>Aurum Brews</strong>, located in the heart of <strong>Koregaon Park</strong>, we have witnessed this transformation firsthand. Residents from nearby areas like <strong>Viman Nagar</strong> and <strong>Kalyani Nagar</strong> are increasingly seeking single-origin beans, precise brewing methods like Pour-over and Aeropress, and a deeper understanding of roast profiles.</p>


      <h3>Why Specialty Coffee?</h3>
      <p>Specialty coffee is not just a beverage; it is an experience. It connects the consumer to the farmer. In Pune, the demand for ethically sourced beans from estates in Coorg and Chikmagalur is at an all-time high. Our patrons appreciate the transparency and the story behind every cup.</p>


      <h3>The Future is Brewing</h3>
      <p>With more cafés opening in <strong>Baner</strong>, <strong>Balewadi</strong>, and <strong>FC Road</strong>, Pune is steadily competing with Bangalore to be the coffee capital of the south-west. We are proud to be leading this charge, serving what many call the <strong>best handcrafted coffee in Pune</strong>.</p>
    `
  },
  {
    id: '2',
    title: '5 Reasons Why We Are the Best Café in Koregaon Park',
    excerpt: 'From our sustainable practices to our chef-curated Italian menu, discover what makes Aurum Brews unique.',
    date: 'September 28, 2023',
    author: 'Chef Ananya',
    category: 'Pune Food Scene',
    image: 'https://picsum.photos/800/600?random=11',
    content: `
      <h2>Redefining the Café Experience</h2>
      <p>Koregaon Park is arguably the culinary heartbeat of Pune. With so many options, standing out requires excellence. Here is why Aurum Brews is consistently rated as a top <strong>restaurant in Pune</strong>.</p>
      
      <h3>1. Ambiance like no other</h3>
      <p>We blend modern minimalism with the warm, rustic charm of Pune's heritage. It's the perfect spot for digital nomads and artists.</p>
      
      <h3>2. A Menu for Everyone</h3>
      <p>Whether you are looking for a <strong>vegan café in Pune</strong> or the richest <strong>Italian pastas</strong>, our menu caters to diverse palates.</p>
    `
  },

  // ----- Added Blog Posts -----
  {
    id: '3',
    title: 'How Our Baristas Craft the Perfect Pour-over',
    excerpt: 'Go behind the counter with our baristas and learn what makes a clean, balanced, and aromatic pour-over at Aurum Brews.',
    date: 'November 5, 2023',
    author: 'Meera Kulkarni',
    category: 'Brewing Guides',
    image: 'https://picsum.photos/800/600?random=13',
    content: `
      <h2>The Art Behind Every Cup</h2>
      <p>From weighing freshly ground beans to controlling water temperature, our pour-over routine is designed to highlight each origin's unique notes.</p>
      <p>Regular guests from Koregaon Park and Kalyani Nagar often sit at the brew bar to watch the process and ask questions about grind size, bloom, and extraction time.</p>

      <h3>Why Manual Brewing Matters</h3>
      <p>Manual brewing gives us full control over every variable, allowing us to customize the cup to your preferred strength and flavor profile.</p>
      <p>It also creates a slower, more mindful coffee experience that many Punekars have come to love during their breaks from work or study.</p>
    `
  },
  {
    id: '4',
    title: 'A Day in the Life at Aurum Brews',
    excerpt: 'From the first espresso shot at 7 AM to the last dessert plated at night, experience a full day at our café.',
    date: 'November 20, 2023',
    author: 'Operations Team',
    category: 'Behind the Scenes',
    image: 'https://picsum.photos/800/600?random=14',
    content: `
      <h2>Morning Rush to Late-night Conversations</h2>
      <p>Our day begins before sunrise, with bakers proofing dough and baristas dialing in the grinders for that perfect shot of espresso.</p>
      <p>By afternoon, the café transforms into a co-working hub, with regulars from IT parks in Kharadi and Viman Nagar settling in with laptops and flat whites.</p>

      <h3>Community at the Core</h3>
      <p>Evenings are reserved for meetups, open mics, and quiet dates over tiramisu and single-origin pour-overs.</p>
      <p>Every day looks different, but the constant is our commitment to warm hospitality and consistent quality.</p>
    `
  },
  {
    id: '5',
    title: 'Why Pune Loves Our Brunch Menu',
    excerpt: 'Discover how our brunch plates bring together global flavors and local ingredients every weekend.',
    date: 'December 2, 2023',
    author: 'Chef Ananya',
    category: 'Menu Stories',
    image: 'https://picsum.photos/800/600?random=15',
    content: `
      <h2>From Avocado Toast to Shakshuka</h2>
      <p>Weekends at Aurum Brews are all about slow mornings, bottomless coffee, and plates that are as Instagrammable as they are satisfying.</p>
      <p>Our brunch menu draws inspiration from Mediterranean, Italian, and classic Bombay café culture, while still staying rooted in Pune's tastes.</p>

      <h3>Locally Sourced, Thoughtfully Plated</h3>
      <p>We work with small vendors around Baner, Pashan, and Koregaon Park to source eggs, microgreens, and seasonal produce.</p>
      <p>This lets us keep the menu fresh and dynamic while supporting local farmers and artisans.</p>
    `
  }
];


// Mock Events
export const EVENTS: EventItem[] = [
  {
    id: '1',
    title: 'Jazz & Wine Night',
    date: 'Nov 12, 2023',
    time: '8:00 PM',
    description: 'Live smooth jazz performance accompanied by a curated selection of wines. The perfect weekend vibe in Koregaon Park.',
    image: 'https://picsum.photos/800/600?random=20',
    type: 'Music'
  },
  {
    id: '2',
    title: 'Latte Art Workshop',
    date: 'Nov 18, 2023',
    time: '11:00 AM',
    description: 'Learn to pour the perfect rosetta with our head barista. Ideal for coffee enthusiasts in Pune.',
    image: 'https://picsum.photos/800/600?random=21',
    type: 'Workshop'
  },

  // ----- Added Events -----
  {
    id: '3',
    title: 'Board Games & Brews Evening',
    date: 'Dec 02, 2023',
    time: '6:30 PM',
    description: 'Unwind with classic and modern board games, community tables, and special offers on cold brew pitchers.',
    image: 'https://picsum.photos/800/600?random=22',
    type: 'Community'
  },
  {
    id: '4',
    title: 'Acoustic Indie Night',
    date: 'Dec 09, 2023',
    time: '7:30 PM',
    description: 'Local indie artists from Pune perform unplugged sets. Perfect for a cozy evening with friends.',
    image: 'https://picsum.photos/800/600?random=23',
    type: 'Music'
  },
  {
    id: '5',
    title: 'Coffee Tasting Flight Experience',
    date: 'Dec 16, 2023',
    time: '5:00 PM',
    description: 'Guided cupping session featuring three single-origin coffees from Indian estates and one seasonal international guest roast.',
    image: 'https://picsum.photos/800/600?random=24',
    type: 'Workshop'
  },
  {
    id: '6',
    title: 'Poetry & Open Mic Night',
    date: 'Dec 22, 2023',
    time: '8:00 PM',
    description: 'An intimate open mic for poetry, storytelling, and stand-up, curated for the creative community of Koregaon Park.',
    image: 'https://picsum.photos/800/600?random=25',
    type: 'Community'
  }
];


// Testimonials
export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Aditi Rao',
    role: 'Food Blogger',
    comment: 'Aurum Brews is hands down the most aesthetic café in Pune. The avocado toast is a must-try!',
    rating: 5
  },
  {
    id: '2',
    name: 'Rahul Khanna',
    role: 'Architect',
    comment: 'I love the vibe here. Perfect for meetings or just reading a book. Best coffee near Viman Nagar.',
    rating: 5
  },

  // ----- Added Testimonials -----
  {
    id: '3',
    name: 'Sneha Patil',
    role: 'Marketing Professional',
    comment: 'Their cold brew tonic is my go-to during long workdays. Reliable Wi‑Fi and plenty of plug points make it my second office.',
    rating: 5
  },
  {
    id: '4',
    name: 'Karan Shah',
    role: 'Startup Founder',
    comment: 'We have hosted multiple client meetings here and the staff has always gone the extra mile to accommodate us.',
    rating: 4
  },
  // {
  //   id: '5',
  //   name: 'Nikita Joshi',
  //   role: 'Student',
  //   comment: 'Love the brunch scene at Aurum Brews. The vibe, music, and coffee make it the perfect weekend ritual with friends.',
  //   rating: 5
  // }
];
