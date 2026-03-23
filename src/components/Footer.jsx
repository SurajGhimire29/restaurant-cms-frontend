import React from 'react';
import { 
  Utensils, MapPin, ShieldCheck, FileText, 
  Instagram, Facebook, Twitter 
} from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-24 pb-12 px-8">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
        
        {/* Column 1: Brand & Socials */}
        <div className="space-y-8">
          <div className="group flex items-center gap-2">
            <div className="bg-orange-500 p-1.5 rounded-lg">
              <Utensils className="text-white" size={24} />
            </div>
            <h4 className="text-3xl font-black italic tracking-tighter uppercase">
              Gourmet <span className="text-orange-500 font-normal">Kitchen</span>
            </h4>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed italic max-w-xs">
            "Crafting moments of joy through the universal language of food. Join us for a journey of taste and tradition."
          </p>
          <div className="flex gap-5">
            <Instagram className="hover:text-orange-500 cursor-pointer transition-all hover:-translate-y-1" size={22} />
            <Facebook className="hover:text-orange-500 cursor-pointer transition-all hover:-translate-y-1" size={22} />
            <Twitter className="hover:text-orange-500 cursor-pointer transition-all hover:-translate-y-1" size={22} />
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h5 className="font-bold text-xs uppercase tracking-[0.2em] mb-8 text-orange-500">Explore</h5>
          <ul className="space-y-4 text-gray-400 text-sm font-semibold">
            <li><a href="/" className="hover:text-white transition-colors">Our Story</a></li>
            <li><a href="/menu" className="hover:text-white transition-colors">Full Menu</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Reservations</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Private Dining</a></li>
          </ul>
        </div>

        {/* Column 3: Legal & Support */}
        <div>
          <h5 className="font-bold text-xs uppercase tracking-[0.2em] mb-8 text-orange-500">Support</h5>
          <ul className="space-y-4 text-gray-400 text-sm font-semibold">
            <li className="flex items-center gap-2 hover:text-white cursor-pointer transition-colors">
              <ShieldCheck size={16} /> Privacy Policy
            </li>
            <li className="flex items-center gap-2 hover:text-white cursor-pointer transition-colors">
              <FileText size={16} /> Terms & Service
            </li>
            <li className="mt-6 text-white font-bold tracking-tighter italic">
              support@gourmet.com
            </li>
          </ul>
        </div>

        {/* Column 4: Newsletter */}
        <div>
          <h5 className="font-bold text-xs uppercase tracking-[0.2em] mb-8 text-orange-500">Newsletter</h5>
          <p className="text-xs text-gray-500 mb-6 italic font-medium">
            Join 5,000+ foodies for exclusive tasting invites.
          </p>
          <div className="flex bg-gray-800 rounded-full p-1.5 border border-gray-700 shadow-inner focus-within:border-orange-500 transition-all">
            <input 
              type="email" 
              placeholder="Your Email" 
              className="bg-transparent px-5 py-2 text-xs outline-none flex-grow text-white placeholder:text-gray-600" 
            />
            <button className="bg-orange-500 text-white px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all">
              Join
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-8 opacity-40">
        <p className="text-[10px] font-bold uppercase tracking-[0.4em]">
          © 2026 Gourmet Kitchen — Crafted with Passion
        </p>
        <div className="flex gap-8 items-center">
          <div className="flex items-center gap-2">
            <MapPin size={14} className="text-orange-500" />
            <span className="text-[10px] uppercase tracking-widest">Manhattan, NY</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;