import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineX, HiPlus, HiMinus, HiOutlineTrash, HiOutlineShoppingBag } from 'react-icons/hi';
import useCartStore from '../store/cartStore';

export default function CartSidebar() {
  const { items, isCartOpen, closeCart, updateQuantity, removeItem, getTotalPrice } = useCartStore();

  return (
    <AnimatePresence mode="wait">
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/40 z-[60]"
            style={{ backdropFilter: 'blur(4px)', WebkitBackdropFilter: 'blur(4px)' }}
          />
          <motion.div
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ 
              type: 'tween',
              duration: 0.3,
              ease: [0.4, 0, 0.2, 1]
            }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-[70] flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-stone-200">
              <h2 className="text-lg font-semibold text-stone-900">
                Shopping Bag ({items.reduce((t, i) => t + i.quantity, 0)})
              </h2>
              <button onClick={closeCart} className="p-2 rounded-lg hover:bg-stone-100 transition-colors">
                <HiOutlineX size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <HiOutlineShoppingBag className="text-stone-300 mb-4" size={64} />
                  <p className="text-stone-500 text-lg font-medium mb-2">Your bag is empty</p>
                  <p className="text-stone-400 text-sm mb-6">Add some products to get started</p>
                  <Link to="/shop" onClick={closeCart} className="px-6 py-3 bg-stone-900 text-white rounded-xl text-sm font-medium hover:bg-stone-800 transition-colors">
                    Browse Products
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  <AnimatePresence>
                    {items.map((item) => (
                      <motion.div key={item.id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: 100 }} className="flex gap-4 p-3 bg-stone-50 rounded-xl">
                        <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 img-placeholder flex items-center justify-center">
                          {item.image ? (
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                          ) : (
                            <span className="text-stone-400 text-[10px] font-medium">Image</span>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-medium text-stone-900 truncate">{item.name}</h3>
                          <p className="text-sm text-pink-600 font-semibold mt-1">${item.price.toFixed(2)}</p>
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center gap-2">
                              <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-7 h-7 flex items-center justify-center rounded-md bg-white border border-stone-200 hover:bg-stone-100 transition-colors">
                                <HiMinus size={12} />
                              </button>
                              <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-7 h-7 flex items-center justify-center rounded-md bg-white border border-stone-200 hover:bg-stone-100 transition-colors">
                                <HiPlus size={12} />
                              </button>
                            </div>
                            <button onClick={() => removeItem(item.id)} className="p-1.5 text-stone-400 hover:text-red-500 transition-colors">
                              <HiOutlineTrash size={16} />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-stone-200 px-6 py-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-stone-600">Subtotal</span>
                  <span className="text-lg font-semibold text-stone-900">${getTotalPrice().toFixed(2)}</span>
                </div>
                <p className="text-xs text-stone-400">Shipping and taxes calculated at checkout</p>
                <Link to="/checkout" onClick={closeCart} className="block w-full py-3.5 bg-stone-900 text-white text-center rounded-xl text-sm font-semibold hover:bg-stone-800 transition-colors">
                  Proceed to Checkout
                </Link>
                <Link to="/cart" onClick={closeCart} className="block w-full py-3 border border-stone-300 text-stone-700 text-center rounded-xl text-sm font-medium hover:bg-stone-50 transition-colors">
                  View Cart
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
