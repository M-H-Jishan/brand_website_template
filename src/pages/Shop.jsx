import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineAdjustments, HiOutlineX, HiChevronDown } from 'react-icons/hi';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';

const sortOptions = [
  { label: 'Featured', value: 'featured' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Newest', value: 'newest' },
  { label: 'Top Rated', value: 'rating' },
];

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sortBy, setSortBy] = useState('featured');
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 100]);

  const activeCategory = searchParams.get('category') || 'all';

  const setCategory = (cat) => {
    if (cat === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams);
  };

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (activeCategory !== 'all') {
      result = result.filter((p) => p.category === activeCategory);
    }

    result = result.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        result.sort((a, b) => (b.new ? 1 : 0) - (a.new ? 1 : 0));
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return result;
  }, [activeCategory, sortBy, priceRange]);

  return (
    <div className="pt-20 lg:pt-24">
      <div className="bg-stone-50 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900">Shop All Products</h1>
            <p className="mt-3 text-stone-500 max-w-xl">Explore our complete range of premium products designed for every need and preference.</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="flex items-center justify-between mb-8 gap-4 flex-wrap">
          <div className="flex items-center gap-3 flex-wrap">
            <button onClick={() => setShowFilters(!showFilters)} className="inline-flex items-center gap-2 px-4 py-2.5 border border-stone-200 rounded-xl text-sm font-medium hover:bg-stone-50 transition-colors">
              <HiOutlineAdjustments size={18} /> Filters
            </button>
            <div className="flex items-center gap-2 flex-wrap">
              <button onClick={() => setCategory('all')} className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeCategory === 'all' ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'}`}>All</button>
              {categories.map((cat) => (
                <button key={cat.id} onClick={() => setCategory(cat.id)} className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeCategory === cat.id ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'}`}>{cat.name}</button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-stone-400">{filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}</span>
            <div className="relative">
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="appearance-none px-4 py-2.5 pr-10 border border-stone-200 rounded-xl text-sm font-medium bg-white hover:bg-stone-50 focus:outline-none focus:ring-2 focus:ring-pink-300 cursor-pointer">
                {sortOptions.map((opt) => (<option key={opt.value} value={opt.value}>{opt.label}</option>))}
              </select>
              <HiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none" size={16} />
            </div>
          </div>
        </div>

        <AnimatePresence>
          {showFilters && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden mb-8">
              <div className="p-6 bg-stone-50 rounded-2xl">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-stone-900">Filters</h3>
                  <button onClick={() => setShowFilters(false)} className="p-1 hover:bg-stone-200 rounded-lg transition-colors"><HiOutlineX size={16} /></button>
                </div>
                <div>
                  <label className="text-sm font-medium text-stone-700 mb-2 block">Price Range: ${priceRange[0]} - ${priceRange[1]}</label>
                  <input type="range" min="0" max="100" value={priceRange[1]} onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])} className="w-full accent-pink-500" />
                  <div className="flex justify-between text-xs text-stone-400 mt-1"><span>$0</span><span>$100</span></div>
                </div>
                <button onClick={() => { setCategory('all'); setSortBy('featured'); setPriceRange([0, 100]); }} className="mt-4 text-sm text-pink-600 font-medium hover:text-pink-700 transition-colors">Clear All Filters</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {filteredProducts.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
            <p className="text-stone-500 text-lg mb-2">No products found</p>
            <p className="text-stone-400 text-sm">Try adjusting your filters</p>
            <button onClick={() => { setCategory('all'); setPriceRange([0, 100]); }} className="mt-4 text-sm text-pink-600 font-semibold hover:text-pink-700">Clear Filters</button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {filteredProducts.map((product, i) => (<ProductCard key={product.id} product={product} index={i} />))}
          </div>
        )}
      </div>
    </div>
  );
}
