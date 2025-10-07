
export interface Restaurant {
  id: number;
  name: string;
  image: string;
  deliveryTime: number; // in minutes
  rating: number; // out of 5
  priceRange: '$$' | '$$$' | '$';
  summary: string;
  menu: MenuItem[];
  cuisine: string;
}

export interface MenuItem {
  id: number;
  name: string;
  price: number;
  description: string;
}

export interface Product {
    id: number;
    title:string;
    image: string;
}

export interface Order {
    id: string;
    restaurantName: string;
    date: string;
    status: 'Delivered' | 'In Progress' | 'Cancelled';
    total: number;
    items: string[];
}
