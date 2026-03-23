import { Link } from 'react-router-dom';
import { HiOutlineMail } from 'react-icons/hi';
import { FaInstagram, FaTwitter, FaFacebookF, FaPinterestP } from 'react-icons/fa';
import { BRAND_NAME } from '../data/products';

const footerLinks = {
  Shop: [
    { name: 'All Products', path: '/shop' },
    { name: 'Cleansers', path: '/shop?category=cleansers' },
    { name: 'Serums', path: '/shop?category=serums' },
    { name: 'Moisturizers', path: '/shop?category=moisturizers' },
    { name: 'Sun Care', path: '/shop?category=suncare' },
  ],
  Company: [
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
    { name: 'Careers', path: '#' },
    { name: 'Press', path: '#' },
  ],
  Support: [
    { name: 'FAQ', path: '#' },
    { name: 'Shipping', path: '#' },
    { name: 'Returns', path: '#' },
    { name: 'Track Order', path: '#' },
  ],
};

const socialLinks = [
  { icon: FaInstagram, href: '#', label: 'Instagram' },
  { icon: FaTwitter, href: '#', label: 'Twitter' },
  { icon: FaFacebookF, href: '#', label: 'Facebook' },
  { icon: FaPinterestP, href: '#', label: 'Pinterest' },
];

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-white">
      <div className="border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <h3 className="text-2xl font-serif font-semibold mb-2">Join our community</h3>
              <p className="text-stone-400 text-sm max-w-md">Subscribe to get special offers, product tips, and updates on new arrivals.</p>
            </div>
            <div className="w-full max-w-md">
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <HiOutlineMail className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-500" size={18} />
                  <input type="email" placeholder="Enter your email" className="w-full pl-11 pr-4 py-3 bg-stone-800 border border-stone-700 rounded-xl text-sm text-white placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent" />
                </div>
                <button className="px-6 py-3 bg-pink-500 hover:bg-pink-600 text-white rounded-xl text-sm font-semibold transition-colors whitespace-nowrap">Subscribe</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="text-2xl font-serif font-bold tracking-wider">{BRAND_NAME}</Link>
            <p className="mt-4 text-stone-400 text-sm leading-relaxed">Premium products crafted with natural ingredients for radiant, healthy results.</p>
            <div className="flex items-center gap-3 mt-6">
              {socialLinks.map((social) => (
                <a key={social.label} href={social.href} aria-label={social.label} className="w-10 h-10 flex items-center justify-center rounded-full bg-stone-800 hover:bg-pink-500 transition-colors">
                  <social.icon size={16} />
                </a>
              ))}
            </div>
          </div>
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link to={link.path} className="text-sm text-stone-400 hover:text-white transition-colors">{link.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-stone-500">&copy; {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-xs text-stone-500 hover:text-stone-300 transition-colors">Privacy Policy</a>
              <a href="#" className="text-xs text-stone-500 hover:text-stone-300 transition-colors">Terms of Service</a>
              <a href="#" className="text-xs text-stone-500 hover:text-stone-300 transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
