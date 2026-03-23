import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineShoppingBag, HiOutlineHeart, HiStar } from 'react-icons/hi';
import toast from 'react-hot-toast';
import useCartStore from '../store/cartStore';

function ProductImage({ src, alt, className = '' }) {
  if (src) {
    return <img src={src} alt={alt} className={`w-full h-full object-cover ${className}`} />;
  }
  return (
    <div className={`w-full h-full img-placeholder flex items-center justify-center ${className}`}>
      <span className="text-stone-400 text-xs font-medium tracking-wider uppercase">Product Image</span>
    </div>
  );
}

export default function ProductCard({ product, index = 0 }) {
  const addItem = useCartStore((s) => s.addItem);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    toast.success(`${product.name} added to bag!`, {
      style: { borderRadius: '12px', background: '#1c1917', color: '#fff', fontSize: '14px' },
      iconTheme: { primary: '#ec4899', secondary: '#fff' },
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link to={`/product/${product.id}`} className="group block">
        <div className="relative overflow-hidden rounded-2xl bg-stone-100 aspect-square mb-4">
          <div className="w-full h-full transition-transform duration-700 group-hover:scale-105">
            <ProductImage src={product.image} alt={product.name} />
          </div>

          {product.tag && (
            <span className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold ${
              product.tag === 'Sale' ? 'bg-red-500 text-white'
              : product.tag === 'New' ? 'bg-pink-500 text-white'
              : product.tag === 'Best Seller' ? 'bg-amber-500 text-white'
              : 'bg-stone-800 text-white'
            }`}>
              {product.tag}
            </span>
          )}

          <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out">
            <div className="flex gap-2">
              <button
                onClick={handleAddToCart}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-stone-900/90 backdrop-blur-sm text-white rounded-xl text-sm font-medium hover:bg-stone-900 transition-colors"
              >
                <HiOutlineShoppingBag size={16} />
                Add to Bag
              </button>
              <button
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); toast('Added to wishlist!', { icon: '❤️' }); }}
                className="p-2.5 bg-white/90 backdrop-blur-sm rounded-xl hover:bg-white transition-colors"
              >
                <HiOutlineHeart size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-1.5 px-0.5">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <HiStar key={i} size={14} className={i < Math.floor(product.rating) ? 'text-amber-400' : 'text-stone-200'} />
            ))}
            <span className="text-xs text-stone-400 ml-1">({product.reviews})</span>
          </div>
          <h3 className="text-sm font-medium text-stone-800 group-hover:text-pink-600 transition-colors truncate">
            {product.name}
          </h3>
          <div className="flex items-center gap-2">
            <span className="text-base font-semibold text-stone-900">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-sm text-stone-400 line-through">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export { ProductImage };
