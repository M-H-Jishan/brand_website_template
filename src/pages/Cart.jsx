import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineShoppingBag, HiMinus, HiPlus, HiOutlineTrash, HiArrowLeft, HiArrowRight } from 'react-icons/hi';
import useCartStore from '../store/cartStore';

export default function Cart() {
  const { items, updateQuantity, removeItem, clearCart, getTotalPrice } = useCartStore();
  const subtotal = getTotalPrice();
  const shipping = subtotal >= 50 ? 0 : 5.99;
  const total = subtotal + shipping;

  return (
    <div className="pt-20 lg:pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-serif font-bold text-stone-900 mb-2">Shopping Cart</h1>
          <p className="text-stone-500 mb-8">
            {items.length} {items.length === 1 ? 'item' : 'items'} in your bag
          </p>
        </motion.div>

        {items.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <HiOutlineShoppingBag className="mx-auto text-stone-200 mb-6" size={80} />
            <h2 className="text-xl font-semibold text-stone-900 mb-2">Your cart is empty</h2>
            <p className="text-stone-500 mb-8">Looks like you haven't added any products yet.</p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-stone-900 text-white rounded-xl text-sm font-semibold hover:bg-stone-800 transition-colors"
            >
              Continue Shopping
            </Link>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Cart items */}
            <div className="lg:col-span-2">
              <div className="space-y-4">
                <AnimatePresence>
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -100 }}
                      className="flex gap-4 sm:gap-6 p-4 sm:p-6 bg-stone-50 rounded-2xl"
                    >
                      <Link to={`/product/${item.id}`} className="shrink-0">
                        <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-xl overflow-hidden img-placeholder flex items-center justify-center">
                          {item.image ? (
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                          ) : (
                            <span className="text-stone-400 text-[10px] font-medium uppercase">Image</span>
                          )}
                        </div>
                      </Link>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <Link
                              to={`/product/${item.id}`}
                              className="text-sm sm:text-base font-medium text-stone-900 hover:text-pink-600 transition-colors line-clamp-2"
                            >
                              {item.name}
                            </Link>
                            <p className="text-sm text-stone-400 mt-1 capitalize">
                              {item.category.replace('-', ' ')}
                            </p>
                          </div>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="p-2 text-stone-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors shrink-0"
                          >
                            <HiOutlineTrash size={18} />
                          </button>
                        </div>
                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-8 h-8 flex items-center justify-center rounded-lg bg-white border border-stone-200 hover:bg-stone-100 transition-colors"
                            >
                              <HiMinus size={14} />
                            </button>
                            <span className="w-8 text-center text-sm font-medium">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-8 h-8 flex items-center justify-center rounded-lg bg-white border border-stone-200 hover:bg-stone-100 transition-colors"
                            >
                              <HiPlus size={14} />
                            </button>
                          </div>
                          <p className="text-base font-semibold text-stone-900">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              <div className="flex items-center justify-between mt-6">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors"
                >
                  <HiArrowLeft size={16} />
                  Continue Shopping
                </Link>
                <button
                  onClick={clearCart}
                  className="text-sm font-medium text-red-500 hover:text-red-600 transition-colors"
                >
                  Clear Cart
                </button>
              </div>
            </div>

            {/* Order summary */}
            <div>
              <div className="bg-stone-50 rounded-2xl p-6 lg:p-8 sticky top-28">
                <h2 className="text-lg font-semibold text-stone-900 mb-6">Order Summary</h2>
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-stone-500">Subtotal</span>
                    <span className="font-medium text-stone-900">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-stone-500">Shipping</span>
                    <span className="font-medium text-stone-900">
                      {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  {shipping > 0 && (
                    <p className="text-xs text-pink-600">
                      Add ${(50 - subtotal).toFixed(2)} more for free shipping
                    </p>
                  )}
                  <div className="border-t border-stone-200 pt-4 flex justify-between">
                    <span className="font-semibold text-stone-900">Total</span>
                    <span className="text-xl font-bold text-stone-900">${total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Promo code */}
                <div className="flex gap-2 mb-6">
                  <input
                    type="text"
                    placeholder="Promo code"
                    className="flex-1 px-4 py-2.5 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent"
                  />
                  <button className="px-4 py-2.5 bg-stone-200 text-stone-700 rounded-xl text-sm font-medium hover:bg-stone-300 transition-colors">
                    Apply
                  </button>
                </div>

                <Link
                  to="/checkout"
                  className="flex items-center justify-center gap-2 w-full py-3.5 bg-stone-900 text-white rounded-xl text-sm font-semibold hover:bg-stone-800 transition-colors"
                >
                  Proceed to Checkout <HiArrowRight size={16} />
                </Link>

                <div className="mt-6 text-center">
                  <p className="text-xs text-stone-400">Secure checkout powered by Stripe</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
