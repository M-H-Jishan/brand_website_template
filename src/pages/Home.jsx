import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiArrowRight, HiStar, HiOutlineSparkles, HiOutlineHeart, HiOutlineShieldCheck } from 'react-icons/hi';
import ProductCard from '../components/ProductCard';
import { products, categories, testimonials, BRAND_NAME } from '../data/products';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.15, ease: 'easeOut' } }),
};
const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden img-placeholder-hero">
      <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-white/40" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40 w-full">
        <div className="flex justify-start">
          <div className="max-w-2xl">
            <motion.div initial="hidden" animate="visible" variants={stagger}>
              <motion.span variants={fadeUp} custom={0} className="inline-flex items-center gap-2 px-4 py-2 bg-pink-50 text-pink-600 rounded-full text-sm font-medium mb-6">
                <HiOutlineSparkles size={16} />
                New Collection Available
              </motion.span>
              <motion.h1 variants={fadeUp} custom={1} className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold text-stone-900 leading-tight">
                Reveal Your<br /><span className="text-pink-500">Natural Glow</span>
              </motion.h1>
              <motion.p variants={fadeUp} custom={2} className="mt-6 text-lg text-stone-600 leading-relaxed max-w-lg">
                Premium products formulated with nature's finest ingredients. Transform your routine and embrace radiant, healthy results.
              </motion.p>
              <motion.div variants={fadeUp} custom={3} className="mt-8 flex flex-wrap gap-4">
                <Link to="/shop" className="inline-flex items-center gap-2 px-8 py-4 bg-stone-900 text-white rounded-xl text-sm font-semibold hover:bg-stone-800 transition-all hover:gap-3">
                  Shop Now <HiArrowRight size={16} />
                </Link>
                <Link to="/about" className="inline-flex items-center gap-2 px-8 py-4 border-2 border-stone-300 text-stone-700 rounded-xl text-sm font-semibold hover:border-stone-900 hover:text-stone-900 transition-colors">
                  Our Story
                </Link>
              </motion.div>
              <motion.div variants={fadeUp} custom={4} className="mt-12 flex items-center gap-8">
                <div><p className="text-2xl font-bold text-stone-900">50K+</p><p className="text-sm text-stone-500">Happy Customers</p></div>
                <div className="w-px h-10 bg-stone-200" />
                <div><p className="text-2xl font-bold text-stone-900">100%</p><p className="text-sm text-stone-500">Natural Ingredients</p></div>
                <div className="w-px h-10 bg-stone-200" />
                <div><p className="text-2xl font-bold text-stone-900">4.9</p><p className="text-sm text-stone-500">Average Rating</p></div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturedProducts() {
  const featured = products.filter((p) => p.featured);
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-14">
          <motion.span variants={fadeUp} className="text-sm font-medium text-pink-500 uppercase tracking-wider">Curated for You</motion.span>
          <motion.h2 variants={fadeUp} className="mt-3 text-3xl sm:text-4xl font-serif font-bold text-stone-900">Best Sellers</motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-stone-500 max-w-2xl mx-auto">Discover our most loved products, backed by thousands of glowing reviews.</motion.p>
        </motion.div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {featured.map((product, i) => (<ProductCard key={product.id} product={product} index={i} />))}
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mt-12">
          <Link to="/shop" className="inline-flex items-center gap-2 text-sm font-semibold text-stone-900 hover:text-pink-600 transition-colors hover:gap-3">
            View All Products <HiArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function CategoriesSection() {
  const catGradients = ['img-placeholder-cat1', 'img-placeholder-cat2', 'img-placeholder-cat3', 'img-placeholder-cat4'];
  const displayCategories = categories.slice(0, 4);
  return (
    <section className="py-20 lg:py-28 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-14">
          <motion.span variants={fadeUp} className="text-sm font-medium text-pink-500 uppercase tracking-wider">Browse by Category</motion.span>
          <motion.h2 variants={fadeUp} className="mt-3 text-3xl sm:text-4xl font-serif font-bold text-stone-900">Shop by Concern</motion.h2>
        </motion.div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {displayCategories.map((category, i) => (
            <motion.div key={category.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}>
              <Link to={`/shop?category=${category.id}`} className={`group block relative overflow-hidden rounded-2xl aspect-[3/4] ${catGradients[i % catGradients.length]}`}>
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/50 to-transparent">
                  <h3 className="text-lg font-semibold text-white">{category.name}</h3>
                  <p className="text-white/70 text-sm mt-1">{category.count} {category.count === 1 ? 'product' : 'products'}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BannerSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-pink-50 via-pink-100 to-rose-50">
          <div className="flex flex-col items-center justify-center text-center px-6 py-16 lg:py-24">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
              <motion.span variants={fadeUp} className="text-sm font-medium text-pink-600 uppercase tracking-wider">Limited Time Offer</motion.span>
              <motion.h2 variants={fadeUp} className="mt-4 text-3xl sm:text-5xl font-serif font-bold text-stone-900">Get 20% Off Your First Order</motion.h2>
              <motion.p variants={fadeUp} className="mt-4 text-stone-600 max-w-lg mx-auto">
                Use code <span className="font-semibold text-pink-600">GLOW20</span> at checkout. Valid for new customers only.
              </motion.p>
              <motion.div variants={fadeUp}>
                <Link to="/shop" className="inline-flex items-center gap-2 mt-8 px-8 py-4 bg-stone-900 text-white rounded-xl text-sm font-semibold hover:bg-stone-800 transition-all hover:gap-3">
                  Shop the Sale <HiArrowRight size={16} />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const features = [
    { icon: HiOutlineSparkles, title: 'Clean Ingredients', description: 'All products are made with natural, ethically sourced ingredients. No parabens, sulfates, or harmful chemicals.' },
    { icon: HiOutlineHeart, title: 'Cruelty Free', description: 'We never test on animals. Our products are certified cruelty-free and vegan-friendly.' },
    { icon: HiOutlineShieldCheck, title: 'Dermatologist Tested', description: 'Every product is tested and approved by board-certified dermatologists for safety and efficacy.' },
  ];
  return (
    <section className="py-20 lg:py-28 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {features.map((feature, i) => (
            <motion.div key={feature.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.15 }} className="text-center p-8 bg-white rounded-2xl shadow-sm">
              <div className="w-14 h-14 bg-pink-50 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <feature.icon className="text-pink-500" size={28} />
              </div>
              <h3 className="text-lg font-semibold text-stone-900 mb-3">{feature.title}</h3>
              <p className="text-sm text-stone-500 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-14">
          <motion.span variants={fadeUp} className="text-sm font-medium text-pink-500 uppercase tracking-wider">Real Results</motion.span>
          <motion.h2 variants={fadeUp} className="mt-3 text-3xl sm:text-4xl font-serif font-bold text-stone-900">What Our Customers Say</motion.h2>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, i) => (
            <motion.div key={testimonial.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="p-6 bg-stone-50 rounded-2xl">
              <div className="flex items-center gap-0.5 mb-4">
                {[...Array(testimonial.rating)].map((_, j) => (<HiStar key={j} className="text-amber-400" size={16} />))}
              </div>
              <p className="text-sm text-stone-600 leading-relaxed mb-6">"{testimonial.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-200 to-pink-400 flex items-center justify-center text-white font-semibold text-sm">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-stone-900">{testimonial.name}</p>
                  <p className="text-xs text-stone-400">{testimonial.product}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedProducts />
      <CategoriesSection />
      <BannerSection />
      <FeaturesSection />
      <TestimonialsSection />
    </>
  );
}
