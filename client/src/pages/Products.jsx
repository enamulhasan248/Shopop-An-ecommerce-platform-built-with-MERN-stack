import React, { useState, useEffect } from 'react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import { Search, Filter } from 'lucide-react';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        search: '',
        category: '',
        minPrice: '',
        maxPrice: '',
        sort: 'newest'
    });
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await api.get('/products/categories');
                setCategories(response.data);
            } catch (error) {
                console.error('Error fetching categories');
            }
        };
        fetchCategories();
    }, []);

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                const queryParams = new URLSearchParams();
                if (filters.search) queryParams.append('search', filters.search);
                if (filters.category) queryParams.append('category', filters.category);
                if (filters.minPrice) queryParams.append('minPrice', filters.minPrice);
                if (filters.maxPrice) queryParams.append('maxPrice', filters.maxPrice);
                if (filters.sort) queryParams.append('sort', filters.sort);

                const response = await api.get(`/products?${queryParams.toString()}`);
                setProducts(response.data);
            } catch (error) {
                console.error('Error fetching products');
            } finally {
                setLoading(false);
            }
        };

        const debounceTimer = setTimeout(fetchProducts, 500);
        return () => clearTimeout(debounceTimer);
    }, [filters]);

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="flex flex-col md:flex-row gap-8">
            {/* Sidebar Filters */}
            <aside className="w-full md:w-64 flex-shrink-0 space-y-8">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex items-center gap-2 mb-4 text-gray-800 font-bold border-b pb-2">
                        <Filter className="w-5 h-5 text-sorbet-500" />
                        Filters
                    </div>

                    <div className="space-y-6">
                        {/* Search */}
                        <div>
                            <label className="text-sm font-medium text-gray-700 block mb-2">Search</label>
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input
                                    type="text"
                                    name="search"
                                    placeholder="Search products..."
                                    value={filters.search}
                                    onChange={handleFilterChange}
                                    className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-sorbet-300 focus:border-transparent outline-none"
                                />
                            </div>
                        </div>

                        {/* Category */}
                        <div>
                            <label className="text-sm font-medium text-gray-700 block mb-2">Category</label>
                            <select
                                name="category"
                                value={filters.category}
                                onChange={handleFilterChange}
                                className="w-full p-2 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-sorbet-300 outline-none"
                            >
                                <option value="">All Categories</option>
                                {categories.map(cat => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>

                        {/* Price Range */}
                        <div>
                            <label className="text-sm font-medium text-gray-700 block mb-2">Price Range</label>
                            <div className="flex gap-2">
                                <input
                                    type="number"
                                    name="minPrice"
                                    placeholder="Min"
                                    value={filters.minPrice}
                                    onChange={handleFilterChange}
                                    className="w-full p-2 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-sorbet-300 outline-none"
                                />
                                <input
                                    type="number"
                                    name="maxPrice"
                                    placeholder="Max"
                                    value={filters.maxPrice}
                                    onChange={handleFilterChange}
                                    className="w-full p-2 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-sorbet-300 outline-none"
                                />
                            </div>
                        </div>

                        {/* Sort */}
                        <div>
                            <label className="text-sm font-medium text-gray-700 block mb-2">Sort By</label>
                            <select
                                name="sort"
                                value={filters.sort}
                                onChange={handleFilterChange}
                                className="w-full p-2 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-sorbet-300 outline-none"
                            >
                                <option value="newest">Newest Arrivals</option>
                                <option value="price_asc">Price: Low to High</option>
                                <option value="price_desc">Price: High to Low</option>
                            </select>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Product Grid */}
            <div className="flex-1">
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-gray-800">All Products</h1>
                    <p className="text-gray-500 text-sm">Showing {products.length} results</p>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="h-80 bg-gray-100 rounded-xl animate-pulse" />
                        ))}
                    </div>
                ) : products.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {products.map(product => (
                            <ProductCard key={product._id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="bg-white p-12 rounded-xl text-center border border-gray-100">
                        <p className="text-gray-500">No products found matching your filters.</p>
                        <button
                            onClick={() => setFilters({ search: '', category: '', minPrice: '', maxPrice: '', sort: 'newest' })}
                            className="mt-4 text-sorbet-500 font-medium hover:underline"
                        >
                            Clear all filters
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Products;
