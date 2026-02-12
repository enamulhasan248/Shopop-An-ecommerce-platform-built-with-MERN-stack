import React, { useEffect, useState } from 'react';
import HeroCarousel from '../components/HeroCarousel';
import ProductCard from '../components/ProductCard';
import api from '../services/api';

const Home = () => {
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFeatured = async () => {
            try {
                // Fetch products with featured=true
                // Note: Our backend supports filtering by query params
                const response = await api.get('/products?featured=true');
                setFeaturedProducts(response.data);
            } catch (error) {
                console.error('Failed to fetch featured products', error);
            } finally {
                setLoading(false);
            }
        };

        fetchFeatured();
    }, []);

    return (
        <div>
            <HeroCarousel />

            <section className="mb-12">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold text-gray-800 relative pl-4 after:content-[''] after:absolute after:left-0 after:top-1/2 after:-translate-y-1/2 after:w-1 after:h-6 after:bg-sorbet-500 after:rounded-full">
                        Featured Products
                    </h2>
                    <a href="/products" className="text-sorbet-500 hover:text-sorbet-600 font-medium text-sm">View All &rarr;</a>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[...Array(4)].map((_, i) => (
                            <div key={i} className="h-80 bg-gray-100 rounded-xl animate-pulse" />
                        ))}
                    </div>
                ) : featuredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {featuredProducts.map((product) => (
                            <ProductCard key={product._id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12 text-gray-500">
                        No featured products found. Check back soon!
                    </div>
                )}
            </section>

            {/* Categories / Promo Section */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                <div className="relative rounded-2xl overflow-hidden h-64 group cursor-pointer">
                    <img
                        src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
                        alt="Electronics"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <h3 className="text-3xl font-bold text-white">Electronics</h3>
                    </div>
                </div>
                <div className="relative rounded-2xl overflow-hidden h-64 group cursor-pointer">
                    <img
                        src="https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
                        alt="Clothing"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <h3 className="text-3xl font-bold text-white">Clothing</h3>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
