import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker, HiOutlineClock } from 'react-icons/hi';
import toast from 'react-hot-toast';
import { BRAND_NAME } from '../data/products';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: 'easeOut' },
  }),
};

const contactInfo = [
  {
    icon: HiOutlineMail,
    title: 'Email Us',
    detail: 'hello@glowbrand.com',
    sub: 'We reply within 24 hours',
  },
  {
    icon: HiOutlinePhone,
    title: 'Call Us',
    detail: '+1 (555) 123-4567',
    sub: 'Mon-Fri, 9am-6pm EST',
  },
  {
    icon: HiOutlineLocationMarker,
    title: 'Visit Us',
    detail: '123 Beauty Lane',
    sub: 'New York, NY 10001',
  },
  {
    icon: HiOutlineClock,
    title: 'Business Hours',
    detail: 'Mon - Fri: 9am - 6pm',
    sub: 'Sat: 10am - 4pm',
  },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Message sent! We\'ll get back to you soon.', {
      style: { borderRadius: '12px', background: '#1c1917', color: '#fff', fontSize: '14px' },
      iconTheme: { primary: '#22c55e', secondary: '#fff' },
      duration: 4000,
    });
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="pt-20 lg:pt-24">
      {/* Hero */}
      <section className="bg-stone-50 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate="visible"
            className="text-center max-w-2xl mx-auto"
          >
            <motion.span
              variants={fadeUp}
              custom={0}
              className="text-sm font-medium text-pink-500 uppercase tracking-wider"
            >
              Get in Touch
            </motion.span>
            <motion.h1
              variants={fadeUp}
              custom={1}
              className="mt-3 text-4xl sm:text-5xl font-serif font-bold text-stone-900"
            >
              We'd Love to Hear
              <br />From You
            </motion.h1>
            <motion.p
              variants={fadeUp}
              custom={2}
              className="mt-4 text-stone-500"
            >
              Have a question about our products, need advice, or just want to say hello?
              We're here to help.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Contact info cards */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {contactInfo.map((info, i) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-6 bg-stone-50 rounded-2xl text-center"
              >
                <div className="w-12 h-12 bg-pink-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <info.icon className="text-pink-500" size={24} />
                </div>
                <h3 className="text-sm font-semibold text-stone-900 mb-1">{info.title}</h3>
                <p className="text-sm text-stone-700 font-medium">{info.detail}</p>
                <p className="text-xs text-stone-400 mt-1">{info.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact form */}
      <section className="py-16 lg:py-20 bg-stone-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">
              Send Us a Message
            </h2>
            <p className="mt-3 text-stone-500 text-sm">
              Fill out the form below and we'll get back to you within 24 hours.
            </p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            onSubmit={handleSubmit}
            className="bg-white p-8 sm:p-10 rounded-2xl shadow-sm space-y-6"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  className="w-full px-4 py-3 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1.5">
                Subject
              </label>
              <input
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                required
                placeholder="How can we help?"
                className="w-full px-4 py-3 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1.5">
                Message
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Tell us what's on your mind..."
                className="w-full px-4 py-3 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3.5 bg-stone-900 text-white rounded-xl text-sm font-semibold hover:bg-stone-800 transition-colors"
            >
              Send Message
            </button>
          </motion.form>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 lg:py-28">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="space-y-4">
            {[
              {
                q: 'What is your return policy?',
                a: 'We offer a 30-day money-back guarantee on all products. If you\'re not satisfied, simply return the product for a full refund.',
              },
              {
                q: 'How long does shipping take?',
                a: 'Standard shipping takes 3-5 business days within the US. International shipping typically takes 7-14 business days.',
              },
              {
                q: 'Are your products suitable for sensitive skin?',
                a: 'Yes! All our products are dermatologist-tested and formulated to be gentle on sensitive skin. We recommend doing a patch test first.',
              },
              {
                q: 'Do you offer free shipping?',
                a: 'Yes, we offer free standard shipping on all orders over $50 within the United States.',
              },
            ].map((faq, i) => (
              <motion.details
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group bg-stone-50 rounded-2xl overflow-hidden"
              >
                <summary className="flex items-center justify-between cursor-pointer px-6 py-4 text-sm font-medium text-stone-900 hover:bg-stone-100 transition-colors list-none">
                  {faq.q}
                  <span className="ml-4 text-stone-400 group-open:rotate-180 transition-transform">
                    ▾
                  </span>
                </summary>
                <p className="px-6 pb-4 text-sm text-stone-500 leading-relaxed">
                  {faq.a}
                </p>
              </motion.details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
