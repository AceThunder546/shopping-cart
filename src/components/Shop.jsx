import { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import getApiData from '../api/getApiData';
import ProductCard from './ProductCard';

export default function Shop() {
    const [products, setProducts] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [categories, setCategories] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [addToCart] = useOutletContext();

    useEffect(() => {
        const fetchProducts = async () => {
            const data = await getApiData();
            setProducts(data);
            const uniqueCategories = ['all', ...new Set(data.map(product => product.category))];
            setCategories(uniqueCategories);
        };
        
        fetchProducts();
    }, []);

    const filteredProducts = products
        .filter(product => 
            (selectedCategory === 'all' || product.category === selectedCategory) &&
            product.title.toLowerCase().includes(searchQuery.toLowerCase())
        );

    return (
        <div className="max-w-7xl mx-auto py-8 px-4">
            <div className="mb-8 flex flex-col md:flex-row gap-4">
                <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full md:w-64 p-2 rounded-md border border-gray-300 
                             focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
                <select 
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full md:w-64 p-2 rounded-md border border-gray-300 
                             focus:outline-none focus:ring-2 focus:ring-yellow-400"
                >
                    {categories.map(category => (
                        <option key={category} value={category}>
                            {category.charAt(0).toUpperCase() + category.slice(1)}
                        </option>
                    ))}
                </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                    <ProductCard 
                        key={product.id}
                        img={product.image}
                        name={product.title}
                        category={product.category}
                        price={product.price}
                        addToCart={addToCart}
                    />
                ))}
            </div>
        </div>
    );
}