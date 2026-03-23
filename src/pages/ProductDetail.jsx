import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiStar, HiOutlineShoppingBag, HiOutlineHeart, HiMinus, HiPlus, HiArrowLeft, HiOutlineTruck, HiOutlineRefresh, HiOutlineShieldCheck } from 'react-icons/hi';
import toast from 'react-hot-toast';
import useCartStore from '../store/cartStore';
import ProductCard, { ProductImage } from '../components/ProductCard';
import { products } from '../data/products';

const tabs = ['Description', 'Ingredients', 'How to Use'];

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));
  const addItem = useCartStore((s) => s.addItem);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState('Description');

  if (!product) {
    return (
      <div className="pt-32 pb-20 text-center">
        <h1 className="text-2xl font-semibold text-stone-900 mb-4">Product Not Found</h1>
        <Link to="/shop" className="text-pink-600 font-medium hover:text-pink-700">Back to Shop</Link>
      </div>
    );
  }

  const relatedProducts = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    addItem(product, quantity);
    toast.success(`${product.name} added to bag!`, {
      style: { borderRadius: '12px', background: '#1c1917', color: '#fff', fontSize: '14px' },
      iconTheme: { primary: '#ec4899', secondary: '#fff' },
    });
  };

  const tabContent = { Description: product.description, Ingredients: product.ingredients, 'How to Use': product.howToUse };

  return (
    <div className="pt-20 lg:pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <Link to="/shop" className="inline-flex items-center gap-2 text-sm text-stone-500 hover:text-stone-900 transition-colors">
            <HiArrowLeft size={16} /> Back to Shop
          </Link>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <div className="relative overflow-hidden rounded-2xl bg-stone-100 aspect-square mb-4">
              <ProductImage src={product.images[selectedImage]} alt={product.name} />
              {product.tag && (
                <span className={`absolute top-4 left-4 px-4 py-1.5 rounded-full text-sm font-semibold ${
                  product.tag === 'Sale' ? 'bg-red-500 text-white' : product.tag === 'New' ? 'bg-pink-500 text-white' : product.tag === 'Best Seller' ? 'bg-amber-500 text-white' : 'bg-stone-800 text-white'
                }`}>{product.tag}</span>
              )}
            </div>
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button key={i} onClick={() => setSelectedImage(i)} className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-colors ${selectedImage === i ? 'border-pink-500' : 'border-stone-200'}`}>
                  <ProductImage src={img} alt="" />
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="flex flex-col">
            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (<HiStar key={i} size={18} className={i < Math.floor(product.rating) ? 'text-amber-400' : 'text-stone-200'} />))}
              </div>
              <span className="text-sm text-stone-500">{product.rating} ({product.reviews} reviews)</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 mb-4">{product.name}</h1>

            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl font-bold text-stone-900">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <>
                  <span className="text-lg text-stone-400 line-through">${product.originalPrice.toFixed(2)}</span>
                  <span className="px-3 py-1 bg-red-50 text-red-600 rounded-full text-sm font-semibold">Save ${(product.originalPrice - product.price).toFixed(2)}</span>
                </>
              )}
            </div>

            <div className="border-b border-stone-200 mb-4">
              <div className="flex gap-6">
                {tabs.map((tab) => (
                  <button key={tab} onClick={() => setActiveTab(tab)} className={`pb-3 text-sm font-medium transition-colors relative ${activeTab === tab ? 'text-stone-900' : 'text-stone-400 hover:text-stone-600'}`}>
                    {tab}
                    {activeTab === tab && <motion.div layoutId="product-tab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-pink-500 rounded-full" />}
                  </button>
                ))}
              </div>
            </div>
            <p className="text-sm text-stone-600 leading-relaxed mb-8">{tabContent[activeTab]}</p>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center border border-stone-200 rounded-xl overflow-hidden">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 hover:bg-stone-50 transition-colors"><HiMinus size={16} /></button>
                <span className="w-12 text-center text-sm font-medium">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="p-3 hover:bg-stone-50 transition-colors"><HiPlus size={16} /></button>
              </div>
              <button onClick={handleAddToCart} className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 bg-stone-900 text-white rounded-xl text-sm font-semibold hover:bg-stone-800 transition-colors">
                <HiOutlineShoppingBag size={18} /> Add to Bag
              </button>
              <button onClick={() => toast('Added to wishlist!', { icon: '❤️' })} className="p-3.5 border border-stone-200 rounded-xl hover:bg-stone-50 transition-colors">
                <HiOutlineHeart size={18} />
              </button>
            </div>

            <p className="text-sm mb-8">
              {product.stock > 20 ? <span className="text-emerald-600 font-medium">In Stock</span>
              : product.stock > 0 ? <span className="text-amber-600 font-medium">Only {product.stock} left</span>
              : <span className="text-red-500 font-medium">Out of Stock</span>}
            </p>

            <div className="grid grid-cols-3 gap-4 p-4 bg-stone-50 rounded-2xl">
              <div className="text-center"><HiOutlineTruck className="mx-auto text-stone-400 mb-2" size={22} /><p className="text-xs text-stone-600 font-medium">Free Shipping</p><p className="text-xs text-stone-400">Orders $50+</p></div>
              <div className="text-center"><HiOutlineRefresh className="mx-auto text-stone-400 mb-2" size={22} /><p className="text-xs text-stone-600 font-medium">Easy Returns</p><p className="text-xs text-stone-400">30 days</p></div>
              <div className="text-center"><HiOutlineShieldCheck className="mx-auto text-stone-400 mb-2" size={22} /><p className="text-xs text-stone-600 font-medium">Secure</p><p className="text-xs text-stone-400">SSL Encrypted</p></div>
            </div>
          </motion.div>
        </div>

        {relatedProducts.length > 0 && (
          <div className="mt-20 lg:mt-28">
            <h2 className="text-2xl font-serif font-bold text-stone-900 mb-8">You May Also Like</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
              {relatedProducts.map((p, i) => (<ProductCard key={p.id} product={p} index={i} />))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
