import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiArrowRight, HiOutlineSparkles, HiOutlineHeart, HiOutlineGlobe, HiOutlineBeaker } from 'react-icons/hi';
import { BRAND_NAME } from '../data/products';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: 'easeOut' },
  }),
};

const values = [
  {
    icon: HiOutlineSparkles,
    title: 'Clean Beauty',
    description: 'We believe in transparency. Every ingredient is carefully selected and clearly listed. No hidden chemicals, no fillers.',
  },
  {
    icon: HiOutlineHeart,
    title: 'Cruelty Free',
    description: 'We never test on animals and never will. Our products are certified cruelty-free and many are vegan-friendly.',
  },
  {
    icon: HiOutlineGlobe,
    title: 'Sustainable',
    description: 'From recyclable packaging to ethically sourced ingredients, we are committed to reducing our environmental footprint.',
  },
  {
    icon: HiOutlineBeaker,
    title: 'Science-Backed',
    description: 'Every formula is developed with dermatologists and backed by clinical research to ensure real, visible results.',
  },
];

const team = [
  { name: 'Dr. Sarah Chen', role: 'Founder & CEO', initials: 'SC' },
  { name: 'Dr. Emily Park', role: 'Head of R&D', initials: 'EP' },
  { name: 'Maria Rodriguez', role: 'Creative Director', initials: 'MR' },
  { name: 'James Liu', role: 'Head of Operations', initials: 'JL' },
];

export default function About() {
  return (
    <div className="pt-20 lg:pt-24">
      {/* Hero */}
      <section className="relative overflow-hidden bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              animate="visible"
            >
              <motion.span
                variants={fadeUp}
                custom={0}
                className="text-sm font-medium text-pink-500 uppercase tracking-wider"
              >
                Our Story
              </motion.span>
              <motion.h1
                variants={fadeUp}
                custom={1}
                className="mt-3 text-4xl sm:text-5xl font-serif font-bold text-stone-900 leading-tight"
              >
                Beauty That's
                <br />
                <span className="text-pink-500">Good for You</span>
              </motion.h1>
              <motion.p
                variants={fadeUp}
                custom={2}
                className="mt-6 text-stone-600 leading-relaxed"
              >
                {BRAND_NAME} was born from a simple belief: everyone deserves products that's effective,
                safe, and kind to the planet. Founded in 2020, we've grown from a small studio into a
                globally loved brand — all while staying true to our core values.
              </motion.p>
              <motion.p
                variants={fadeUp}
                custom={3}
                className="mt-4 text-stone-600 leading-relaxed"
              >
                Our products are developed by board-certified dermatologists using the finest natural
                ingredients sourced from around the world. We combine ancient wisdom with modern
                science to create formulas that truly work.
              </motion.p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="relative"
            >
              <div className="w-full h-[400px] lg:h-[500px] rounded-3xl img-placeholder-hero" />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-lg">
                <p className="text-3xl font-bold text-stone-900">5+</p>
                <p className="text-sm text-stone-500">Years of Excellence</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 lg:py-20 border-b border-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { value: '50K+', label: 'Happy Customers' },
              { value: '12', label: 'Products' },
              { value: '100%', label: 'Natural Ingredients' },
              { value: '30+', label: 'Countries Shipped' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <p className="text-3xl sm:text-4xl font-bold text-stone-900">{stat.value}</p>
                <p className="mt-1 text-sm text-stone-500">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-sm font-medium text-pink-500 uppercase tracking-wider">
              What We Stand For
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-serif font-bold text-stone-900">
              Our Values
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-6 bg-stone-50 rounded-2xl text-center"
              >
                <div className="w-14 h-14 bg-pink-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <value.icon className="text-pink-500" size={28} />
                </div>
                <h3 className="text-base font-semibold text-stone-900 mb-2">{value.title}</h3>
                <p className="text-sm text-stone-500 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 lg:py-28 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-sm font-medium text-pink-500 uppercase tracking-wider">
              Meet the Team
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-serif font-bold text-stone-900">
              The People Behind {BRAND_NAME}
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="relative overflow-hidden rounded-2xl aspect-square mb-4 img-placeholder flex items-center justify-center">
                  <span className="text-3xl font-serif font-bold text-stone-400">{member.initials}</span>
                </div>
                <h3 className="text-base font-semibold text-stone-900">{member.name}</h3>
                <p className="text-sm text-stone-500">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 mb-4">
              Ready to Transform Your Skin?
            </h2>
            <p className="text-stone-500 mb-8 max-w-lg mx-auto">
              Discover our full range of premium products and start your journey to radiant, healthy results.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-8 py-4 bg-stone-900 text-white rounded-xl text-sm font-semibold hover:bg-stone-800 transition-all hover:gap-3"
            >
              Explore Products <HiArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
