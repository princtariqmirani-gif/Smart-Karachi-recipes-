
import { Restaurant, Product, Order } from '../types';

const mockRestaurants: Restaurant[] = [
    {
        id: 1,
        name: "BBQ Tonight",
        image: "https://picsum.photos/id/102/600/400",
        deliveryTime: 45,
        rating: 4.8,
        priceRange: "$$$",
        summary: "Legendary Pakistani BBQ and traditional cuisine. A must-try for authentic flavors.",
        cuisine: "Pakistani, BBQ",
        menu: [
            { id: 101, name: "Chicken Tikka", price: 550, description: "Charcoal-grilled spicy chicken piece." },
            { id: 102, name: "Mutton Ribs", price: 1200, description: "Tender, juicy, and perfectly spiced." },
            { id: 103, name: "Garlic Naan", price: 90, description: "Soft bread with garlic and butter." },
        ]
    },
    {
        id: 2,
        name: "Kolachi - Spirit of Karachi",
        image: "https://picsum.photos/id/204/600/400",
        deliveryTime: 60,
        rating: 4.9,
        priceRange: "$$$",
        summary: "Seaside dining experience with a diverse menu of Pakistani and continental dishes.",
        cuisine: "Pakistani, Seafood",
        menu: [
            { id: 201, name: "Kolachi Karahi", price: 1800, description: "Signature chicken karahi with rich spices." },
            { id: 202, name: "Grilled Prawns", price: 1500, description: "Jumbo prawns grilled to perfection." },
            { id: 203, name: "Cheese Naan", price: 250, description: "Naan stuffed with melted cheese." },
        ]
    },
     {
        id: 3,
        name: "Xander's Cafe",
        image: "https://picsum.photos/id/312/600/400",
        deliveryTime: 35,
        rating: 4.5,
        priceRange: "$$",
        summary: "A modern European-style cafe known for its fresh ingredients, pizzas, and coffee.",
        cuisine: "Continental, Cafe",
        menu: [
            { id: 301, name: "Margherita Pizza", price: 1100, description: "Classic pizza with fresh mozzarella and basil." },
            { id: 302, name: "Gourmet Beef Burger", price: 1250, description: "Juicy beef patty with premium toppings." },
        ]
    },
    {
        id: 4,
        name: "Okra - The Restaurant",
        image: "https://picsum.photos/id/431/600/400",
        deliveryTime: 50,
        rating: 4.7,
        priceRange: "$$$",
        summary: "Fine-dining with a Mediterranean-inspired menu in an intimate setting.",
        cuisine: "Mediterranean",
        menu: [
            { id: 401, name: "Pan-Seared Red Snapper", price: 2200, description: "Served with a lemon-butter sauce." },
        ]
    },
];

const mockProducts: Product[] = [
    { id: 1, title: "Organic Whole Milk", image: "https://picsum.photos/id/685/400/400" },
    { id: 2, title: "Whole Wheat Bread", image: "https://picsum.photos/id/379/400/400" },
    { id: 3, title: "Extra Virgin Olive Oil", image: "https://picsum.photos/id/495/400/400" },
    { id: 4, title: "Cage-Free Eggs", image: "https://picsum.photos/id/450/400/400" },
    { id: 5, title: "Almond Butter", image: "https://picsum.photos/id/43/400/400" },
    { id: 6, title: "Greek Yogurt", image: "https://picsum.photos/id/668/400/400" },
];

const mockOrders: Order[] = [
    { id: "SKR-1024", restaurantName: "BBQ Tonight", date: "2024-07-28", status: "Delivered", total: 1840, items: ["Chicken Tikka", "Mutton Ribs", "Garlic Naan"]},
    { id: "SKR-1023", restaurantName: "Xander's Cafe", date: "2024-07-27", status: "Delivered", total: 2350, items: ["Margherita Pizza", "Gourmet Beef Burger"]},
    { id: "SKR-1025", restaurantName: "Kolachi", date: "2024-07-29", status: "In Progress", total: 3550, items: ["Kolachi Karahi", "Cheese Naan"]},
]


const api = {
  getFeaturedRestaurants: (): Promise<Restaurant[]> => {
    return new Promise(resolve => {
        setTimeout(() => {
            const shuffled = [...mockRestaurants].sort(() => 0.5 - Math.random());
            resolve(shuffled.slice(0, 4));
        }, 300);
    });
  },
  searchRestaurants: (query: string): Promise<Restaurant[]> => {
    return new Promise(resolve => {
        setTimeout(() => {
            if (!query) {
                resolve(mockRestaurants);
                return;
            }
            const results = mockRestaurants.filter(r => r.name.toLowerCase().includes(query.toLowerCase()));
            resolve(results);
        }, 300);
    });
  },
  getRestaurantById: (id: number): Promise<Restaurant | undefined> => {
     return new Promise(resolve => {
        setTimeout(() => {
            resolve(mockRestaurants.find(r => r.id === id));
        }, 300);
    });
  },
  searchProducts: (query: string): Promise<Product[]> => {
    return new Promise(resolve => {
        setTimeout(() => {
            if (!query) {
                resolve(mockProducts);
                return;
            }
            const results = mockProducts.filter(p => p.title.toLowerCase().includes(query.toLowerCase()));
            resolve(results);
        }, 300);
    });
  },
  getOrders: (): Promise<Order[]> => {
      return new Promise(resolve => {
        setTimeout(() => {
            resolve(mockOrders);
        }, 300);
    });
  }
};

export default api;
