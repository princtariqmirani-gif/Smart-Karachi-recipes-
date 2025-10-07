
import React from 'react';
import { Restaurant, Product } from '../types';

// ==== ICONS ==== //

const MenuIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
);
const SearchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
);
const HomeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
);
const FoodIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 17h8m-8-5h8m-8-5h8M3 21h4V11H3v10zM3 7h4V3H3v4z" />
    </svg>
);
const CartIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
);
const OrdersIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
);
const GroceryIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
    </svg>
);
const HeartIcon = ({ filled }: { filled: boolean }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${filled ? 'text-red-500' : 'text-gray-400'}`} viewBox="0 0 20 20" fill={filled ? 'currentColor' : 'none'} stroke="currentColor"><path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" /></svg>
);
const StarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
);


// ==== HEADER ==== //
export const Header: React.FC = () => (
    <header className="sticky top-0 bg-white/80 backdrop-blur-md z-10 shadow-sm">
        <div className="container mx-auto px-4 py-3">
            <div className="flex justify-between items-center">
                <button className="text-brand-dark"><MenuIcon /></button>
                <h1 className="text-2xl font-bold font-serif text-brand-dark">Smart Karachi</h1>
                <div className="w-6"></div>
            </div>
            <div className="mt-3 relative">
                <input
                    type="text"
                    placeholder="Search restaurants, dishes..."
                    className="w-full bg-brand-gray border border-gray-200 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-brand-green-light"
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    <SearchIcon />
                </div>
            </div>
        </div>
    </header>
);

// ==== NAVIGATION ==== //

const navItems = [
    { href: "#/", icon: <HomeIcon />, label: "Home" },
    { href: "#/restaurants", icon: <FoodIcon />, label: "Food" },
    { href: "#/cart", icon: <CartIcon />, label: "Cart", isCentral: true },
    { href: "#/orders", icon: <OrdersIcon />, label: "Orders" },
    { href: "#/groceries", icon: <GroceryIcon />, label: "Groceries" },
];

export const BottomNav: React.FC<{ activePath: string }> = ({ activePath }) => (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.05)] flex justify-around items-center z-10">
        {navItems.map(item => {
            const isActive = activePath.startsWith(item.href) && item.href !== '#/' || activePath === item.href;
            if (item.isCentral) {
                return (
                    <a key={item.label} href={item.href} className="-mt-6">
                        <div className="bg-brand-orange text-white rounded-full p-4 shadow-lg hover:bg-brand-orange/90 transition-transform transform hover:scale-110">
                            {item.icon}
                        </div>
                    </a>
                )
            }
            return (
                <a key={item.label} href={item.href} className={`flex flex-col items-center pt-2 pb-1 w-full transition-colors duration-200 ${isActive ? 'text-brand-orange' : 'text-gray-500 hover:text-brand-orange'}`}>
                    {item.icon}
                    <span className="text-xs mt-1">{item.label}</span>
                </a>
            );
        })}
    </nav>
);

// ==== RESTAURANT/ITEM CARD ==== //
interface ItemCardProps {
  restaurant: Restaurant;
}
export const ItemCard: React.FC<ItemCardProps> = ({ restaurant }) => (
    <a href={`#/restaurants/${restaurant.id}`} className="block bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
        <div className="relative">
            <img className="w-full h-32 object-cover" src={restaurant.image} alt={restaurant.name} />
            <div className="absolute top-2 right-2 bg-white/80 rounded-full p-1 cursor-pointer">
                <HeartIcon filled={false} />
            </div>
        </div>
        <div className="p-4">
            <h3 className="font-semibold text-md text-brand-dark truncate">{restaurant.name}</h3>
            <p className="text-xs text-gray-500 truncate">{restaurant.cuisine}</p>
            <div className="mt-2 text-xs text-gray-600 flex justify-between items-center">
                <span className="flex items-center"><StarIcon /><span className="ml-1 font-bold">{restaurant.rating}</span></span>
                <span>{restaurant.deliveryTime} min</span>
                <span className="font-semibold">{restaurant.priceRange}</span>
            </div>
        </div>
    </a>
);


// ==== PRODUCT CARD ==== //
interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden text-center p-4 hover:shadow-lg transition-shadow duration-300">
        <img src={product.image} alt={product.title} className="w-24 h-24 mx-auto object-cover rounded-full" />
        <h3 className="mt-3 font-medium text-sm text-brand-dark">{product.title}</h3>
    </div>
);
