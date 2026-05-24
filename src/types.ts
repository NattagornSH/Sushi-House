export interface MenuItem {
  id: string;
  name: string;
  category: 'rolls' | 'nigiri' | 'hot' | 'desserts';
  price: number;
  description: string;
  image: string;
  badge?: string;
  isHot?: boolean;
  isChefChoice?: boolean;
  isPremium?: boolean;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

export interface Location {
  id: string;
  name: string;
  type: string;
  address: string;
  city: string;
  hours: string[];
  phone: string;
  image: string;
  alt: string;
}

export interface Reservation {
  branch: string;
  partySize: number;
  date: string;
  time: string;
  fullName: string;
  email: string;
  phone: string;
  requests?: string;
}

export type ActiveTab = 'home' | 'menu' | 'locations' | 'book' | 'payment';
