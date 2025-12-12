export interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: string;
  description: string;
  image: string;
  flavorProfile?: string;
  ingredients?: string[];
  allergens?: string[];
  origin?: string;
  isBestseller?: boolean;
  isChefSpecial?: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  content: string; // HTML or Markdown string
  image: string;
  category: string;
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  time: string;
  description: string;
  image: string;
  type: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  comment: string;
  rating: number;
}