
import React, { useState, useEffect, useCallback } from 'react';
import { Restaurant, Product, Order, MenuItem } from './types';
import api from './services/mockApi';
import { Header, BottomNav, ItemCard, ProductCard } from './components/ui';

// ==== CUSTOM HOOK FOR NAVIGATION ==== //
const useHashNavigation = () => {
    const [path, setPath] = useState(window.location.hash || '#/');

    const handleHashChange = useCallback(() => {
        setPath(window.location.hash || '#/');
    }, []);

    useEffect(() => {
        window.addEventListener('hashchange', handleHashChange);
        return () => {
            window.removeEventListener('hashchange', handleHashChange);
        };
    }, [handleHashChange]);

    const route = path.split('/');
    const page = route[1] || 'home';
    const param = route[2] || null;

    return { path, page, param };
};

// ==== LAYOUT COMPONENT ==== //
interface LayoutProps {
    children: React.ReactNode;
}
const Layout: React.FC<LayoutProps> = ({ children }) => {
    const { path } = useHashNavigation();
    return (
        <div className="min-h-screen">
            <Header />
            <main className="container mx-auto px-4 py-6 pb-24 md:pb-6">
                {children}
            </main>
            <BottomNav activePath={path} />
        </div>
    );
};

// ==== PAGE COMPONENTS ==== //

const HomePage: React.FC = () => {
    const [featured, setFeatured] = useState<Restaurant[]>([]);
    const actionButtons = [
        { label: "Restaurants", href: "#/restaurants", color: "bg-brand-green-light", textColor: "text-brand-green" },
        { label: "Groceries", href: "#/groceries", color: "bg-brand-orange-light", textColor: "text-brand-orange" },
        { label: "Promotions", href: "#/promos", color: "bg-blue-100", textColor: "text-blue-600" },
        { label: "My Orders", href: "#/orders", color: "bg-purple-100", textColor: "text-purple-600" },
    ];

    useEffect(() => {
        api.getFeaturedRestaurants().then(setFeatured);
    }, []);

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {actionButtons.map(btn => (
                    <a key={btn.label} href={btn.href} className={`p-4 rounded-xl text-center font-semibold transition-transform transform hover:scale-105 ${btn.color} ${btn.textColor}`}>
                        {btn.label}
                    </a>
                ))}
            </div>

            <div>
                <h2 className="text-2xl font-serif font-bold text-brand-dark mb-4">Featured Restaurants</h2>
                {featured.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {featured.map(resto => (
                            <ItemCard key={resto.id} restaurant={resto} />
                        ))}
                    </div>
                ) : <p>Loading restaurants...</p>}
            </div>
        </div>
    );
};

const RestaurantsPage: React.FC = () => {
    const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        api.searchRestaurants(searchTerm).then(setRestaurants);
    }, [searchTerm]);

    return (
        <div className="space-y-6">
             <h2 className="text-2xl font-serif font-bold text-brand-dark">Restaurants</h2>
             <input 
                type="text"
                placeholder="Search for restaurants..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-green"
             />
             <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {restaurants.map(resto => <ItemCard key={resto.id} restaurant={resto} />)}
             </div>
        </div>
    );
};

const RestaurantDetailPage: React.FC<{ id: string }> = ({ id }) => {
    const [restaurant, setRestaurant] = useState<Restaurant | null>(null);

    useEffect(() => {
        api.getRestaurantById(parseInt(id, 10)).then(data => setRestaurant(data || null));
    }, [id]);

    if (!restaurant) return <div className="text-center py-10">Loading...</div>;

    return (
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <img src={restaurant.image} alt={restaurant.name} className="w-full h-64 object-cover" />
            <div className="p-6 space-y-4">
                <h1 className="text-3xl font-serif font-bold text-brand-dark">{restaurant.name}</h1>
                <p className="text-brand-text">{restaurant.summary}</p>
                
                <div className="flex space-x-4 text-sm text-gray-600 border-t border-b py-2">
                    <span><strong>Rating:</strong> {restaurant.rating} / 5</span>
                    <span><strong>Time:</strong> ~{restaurant.deliveryTime} min</span>
                    <span><strong>Price:</strong> {restaurant.priceRange}</span>
                </div>
                
                <div>
                    <h3 className="text-xl font-serif font-bold mb-3">Menu</h3>
                    <div className="space-y-3">
                        {restaurant.menu.map(item => (
                             <div key={item.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                                <div>
                                    <h4 className="font-semibold">{item.name}</h4>
                                    <p className="text-xs text-gray-500">{item.description}</p>
                                </div>
                                <div className="text-right">
                                     <p className="font-bold">Rs. {item.price}</p>
                                    <button className="text-xs text-brand-orange font-semibold">ADD</button>
                                </div>
                             </div>
                        ))}
                    </ul>
                </div>

                 <div className="flex flex-col md:flex-row gap-4 pt-4">
                    <button className="w-full bg-brand-orange text-white font-bold py-3 px-4 rounded-lg hover:bg-brand-orange/90 transition">View Cart & Order</button>
                </div>
            </div>
        </div>
    )
};


const GroceriesPage: React.FC = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [searchTerm, setSearchTerm] = useState('');

     useEffect(() => {
        api.searchProducts(searchTerm).then(setProducts);
    }, [searchTerm]);

    return (
        <div className="space-y-6">
             <h2 className="text-2xl font-serif font-bold text-brand-dark">Groceries</h2>
             <input 
                type="text" 
                placeholder="Search for grocery items..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-green"
            />
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {products.map(product => <ProductCard key={product.id} product={product} />)}
             </div>
        </div>
    );
};


const OrdersPage: React.FC = () => {
    const [orders, setOrders] = useState<Order[]>([]);
    
    useEffect(() => {
        api.getOrders().then(setOrders);
    }, []);

    const getStatusColor = (status: Order['status']) => {
        switch(status) {
            case 'Delivered': return 'text-green-600 bg-green-100';
            case 'In Progress': return 'text-blue-600 bg-blue-100';
            case 'Cancelled': return 'text-red-600 bg-red-100';
        }
    }

    return (
        <div className="space-y-4">
             <h2 className="text-2xl font-serif font-bold text-brand-dark mb-4">My Orders</h2>
             <div className="space-y-4">
                {orders.map(order => (
                    <div key={order.id} className="bg-white p-4 rounded-xl shadow-sm">
                        <div className="flex justify-between items-center">
                            <div>
                                <h3 className="font-bold">{order.restaurantName}</h3>
                                <p className="text-xs text-gray-500">{order.id} &bull; {order.date}</p>
                            </div>
                            <span className={`text-xs font-bold px-2 py-1 rounded-full ${getStatusColor(order.status)}`}>{order.status}</span>
                        </div>
                        <div className="border-t my-3"></div>
                        <p className="text-sm text-gray-600">{order.items.join(', ')}</p>
                        <p className="text-right font-bold mt-2">Total: Rs. {order.total}</p>
                    </div>
                ))}
             </div>
        </div>
    );
};

const NotImplementedPage: React.FC<{title: string}> = ({title}) => (
    <div className="text-center py-20">
        <h2 className="text-2xl font-serif font-bold text-brand-dark">{title}</h2>
        <p className="mt-2 text-gray-600">This feature is coming soon!</p>
    </div>
);


// ==== MAIN APP COMPONENT ==== //
const App: React.FC = () => {
    const { page, param } = useHashNavigation();
    
    const renderPage = () => {
        switch(page) {
            case 'home':
                return <HomePage />;
            case 'restaurants':
                return param ? <RestaurantDetailPage id={param} /> : <RestaurantsPage />;
            case 'groceries':
                return <GroceriesPage />;
            case 'orders':
                return <OrdersPage />;
            case 'cart':
                 return <NotImplementedPage title="Shopping Cart" />;
            case 'promos':
                 return <NotImplementedPage title="Promotions" />;
            default:
                return <HomePage />;
        }
    };

    return (
        <Layout>
            {renderPage()}
        </Layout>
    );
};

export default App;
