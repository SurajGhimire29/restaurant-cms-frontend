import React, { useState } from 'react';
import { 
  Utensils, MapPin, ShieldCheck, FileText, 
  Instagram, Facebook, Twitter, Star, Plus, Info,
  User, LogIn, ShoppingBag, Menu as MobileMenu, X 
} from 'lucide-react';

// --- UNIVERSAL NAV COMPONENT ---
const Nav = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
  ];

  return (
    <nav className="flex justify-between items-center px-8 py-5 border-b sticky top-0 bg-white/90 backdrop-blur-md z-[1000] shadow-sm">
      <a href="/" className="group flex items-center gap-2">
        <div className="bg-orange-500 p-1.5 rounded-lg group-hover:rotate-12 transition-transform">
          <Utensils className="text-white" size={20} />
        </div>
        <h1 className="text-xl font-black uppercase tracking-tighter italic">
          Gourmet <span className="text-orange-500 font-normal">Kitchen</span>
        </h1>
      </a>

      <div className="hidden md:flex items-center gap-10">
        <div className="flex gap-8 text-[10px] font-black uppercase tracking-[0.2em]">
          {navLinks.map((link) => (
            <a key={link.name} href={link.path} className={`transition-all ${link.name === 'Menu' ? 'text-orange-500' : 'text-gray-400 hover:text-orange-500'}`}>
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4 border-l pl-8 border-gray-100">
          <button className="p-2 text-gray-600 hover:text-orange-500 transition relative group">
            <ShoppingBag size={20} className="group-hover:scale-110 transition-transform" />
            <span className="absolute -top-1 -right-1 bg-black text-white text-[8px] w-4 h-4 rounded-full flex items-center justify-center font-bold border-2 border-white">0</span>
          </button>

          <div className="relative">
            <button 
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className={`p-2 rounded-full transition-all ${showProfileMenu ? "bg-orange-500 text-white shadow-lg" : "bg-gray-50 text-gray-600 hover:bg-gray-100"}`}
            >
              <User size={18} />
            </button>
            
            {showProfileMenu && (
              <div className="absolute right-0 mt-4 w-72 bg-white border border-gray-100 shadow-2xl rounded-[2rem] p-6 animate-in fade-in zoom-in-95 duration-200">
                {!isLoggedIn ? (
                  <div className="text-center">
                    <LogIn className="text-orange-500 mx-auto mb-4" size={24} />
                    <h3 className="font-black uppercase tracking-tighter text-xl mb-1">Join the Club</h3>
                    <p className="text-gray-400 text-xs mb-6">Sign up to get 10% off your first gourmet order.</p>
                    <button onClick={() => setIsLoggedIn(true)} className="w-full bg-orange-500 text-white py-3 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-black transition-colors">
                      Sign Up Now
                    </button>
                  </div>
                ) : (
                  <div className="space-y-1">
                    <p className="text-[10px] font-black uppercase text-orange-500 mb-2">Member Profile</p>
                    <button className="w-full text-left px-4 py-2 text-xs font-bold text-gray-600 hover:bg-gray-50 rounded-xl">My Orders</button>
                    <button onClick={() => setIsLoggedIn(false)} className="w-full text-left px-4 py-2 text-xs font-bold text-red-500 hover:bg-red-50 rounded-xl mt-2 border-t pt-4">Logout</button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <button className="md:hidden p-2 text-gray-600" onClick={() => setIsMobileOpen(!isMobileOpen)}>
        {isMobileOpen ? <X size={24} /> : <MobileMenu size={24} />}
      </button>

      {isMobileOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-b p-8 flex flex-col gap-6 md:hidden shadow-xl">
          {navLinks.map((link) => (
            <a key={link.name} href={link.path} className="text-2xl font-black uppercase italic tracking-tighter text-gray-800">{link.name}</a>
          ))}
        </div>
      )}
    </nav>
  );
};

// --- MENU PAGE ---
const Menu = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "cat-1", name: "All Dishes", slug: "all", icon: "🍽️" },
    { id: "cat-2", name: "Mains", slug: "mains", icon: "🍝" },
    { id: "cat-3", name: "Desserts", slug: "desserts", icon: "🍰" },
    { id: "cat-4", name: "Drinks", slug: "drinks", icon: "🍸" },
    { id: "cat-5", name: "Starters", slug: "starters", icon: "🥗" },
  ];

  const menuItems = [
    { id: "item-1", item: "Signature Truffle Pasta", price: 24.50, image: "https://images.unsplash.com/photo-1524750331917-8577000af9c3?w=800", slug: "mains" },
    { id: "item-2", item: "Dry-Aged Wagyu Burger", price: 19.00, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800", slug: "mains" },
    { id: "item-3", item: "Forest Berry Pavlova", price: 12.50, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800", slug: "desserts" },
    { id: "item-4", item: "Classic Iced Coffee", price: 6.50, image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=800", slug: "drinks" },
  ];

  // Logic to filter items based on the active button
  const filteredItems = activeCategory === "all" 
    ? menuItems 
    : menuItems.filter(item => item.slug === activeCategory);

  return (
    <div className="min-h-screen bg-white">
      <Nav />

      {/* CATEGORY SECTION */}
      <section className="bg-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-10">
            <span className="text-orange-500 font-bold tracking-[0.3em] uppercase text-[10px]">Filter by Taste</span>
            <h2 className="text-4xl font-black italic uppercase tracking-tighter mt-2">Explore Categories</h2>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((cat) => (
              <button 
                key={cat.id} 
                onClick={() => setActiveCategory(cat.slug)}
                className={`flex items-center gap-3 px-8 py-4 rounded-full border-2 transition-all duration-300 font-bold text-xs uppercase tracking-widest ${
                  activeCategory === cat.slug 
                  ? "bg-orange-500 border-orange-500 text-white shadow-xl shadow-orange-100 scale-105" 
                  : "bg-gray-50 border-transparent text-gray-400 hover:bg-white hover:border-gray-200"
                }`}
              >
                <span className="text-lg">{cat.icon}</span>
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* MENU GRID */}
      <main className="max-w-7xl mx-auto px-8 py-20 min-h-[600px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {filteredItems.map((menu) => (
            <div key={menu.id} className="group animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden shadow-sm group-hover:shadow-2xl transition-all duration-500">
                <img src={menu.image} alt={menu.item} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute top-6 right-6 bg-white/95 px-5 py-2 rounded-2xl font-black text-slate-900 shadow-xl border border-gray-100">
                  ${Number(menu.price).toFixed(2)}
                </div>
                
                <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center translate-y-20 group-hover:translate-y-0 transition-transform duration-500">
                  <button className="bg-orange-500 text-white p-4 rounded-full shadow-xl hover:bg-black transition-colors">
                    <Plus size={20} />
                  </button>
                  <button className="bg-white/90 backdrop-blur-md text-gray-900 p-4 rounded-full shadow-xl hover:bg-orange-500 hover:text-white transition-colors">
                    <Info size={20} />
                  </button>
                </div>
              </div>

              <div className="mt-6 px-4">
                <h3 className="text-2xl font-black uppercase italic tracking-tighter group-hover:text-orange-500 transition-colors">
                  {menu.item}
                </h3>
                <div className="flex gap-1 mt-2">
                  {[...Array(5)].map((_, i) => <Star key={i} size={10} className="fill-orange-400 text-orange-400" />)}
                </div>
              </div>
            </div>
          ))}
        </div>
        {filteredItems.length === 0 && (
            <div className="text-center py-20">
                <p className="text-gray-400 italic">No dishes found in this category yet.</p>
            </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-white pt-24 pb-12 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
          <div>
            <h4 className="flex items-center gap-2 text-3xl font-black italic tracking-tighter mb-8 text-white">
              <Utensils className="text-orange-500" size={28} /> GOURMET
            </h4>
            <p className="text-gray-400 text-sm leading-relaxed mb-8 italic">"Crafting moments of joy through the universal language of food."</p>
            <div className="flex gap-5">
              <Instagram className="hover:text-orange-500 cursor-pointer transition-colors" size={22} />
              <Facebook className="hover:text-orange-500 cursor-pointer transition-colors" size={22} />
              <Twitter className="hover:text-orange-500 cursor-pointer transition-colors" size={22} />
            </div>
          </div>
          <div>
            <h5 className="font-bold text-xs uppercase tracking-[0.2em] mb-8 text-orange-500">Explore</h5>
            <ul className="space-y-4 text-gray-400 text-sm font-semibold">
              <li className="hover:text-white cursor-pointer transition-colors">Our Story</li>
              <li className="text-white cursor-default">Menu</li>
              <li className="hover:text-white cursor-pointer transition-colors">Reservations</li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-xs uppercase tracking-[0.2em] mb-8 text-orange-500">Legal</h5>
            <ul className="space-y-4 text-gray-400 text-sm font-semibold">
              <li className="flex items-center gap-2 hover:text-white cursor-pointer transition-colors"><ShieldCheck size={16} /> Privacy Policy</li>
              <li className="flex items-center gap-2 hover:text-white cursor-pointer transition-colors"><FileText size={16} /> Terms & Service</li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-xs uppercase tracking-[0.2em] mb-8 text-orange-500">Join Us</h5>
            <div className="flex bg-gray-800 rounded-full p-1.5 border border-gray-700 focus-within:border-orange-500 transition-all">
              <input type="email" placeholder="Email" className="bg-transparent px-5 py-2 text-xs outline-none flex-grow text-white" />
              <button className="bg-orange-500 text-white px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all">Join</button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center opacity-40">
          <p className="text-[10px] font-bold uppercase tracking-[0.4em]">© 2026 Gourmet Kitchen</p>
          <div className="flex gap-2 items-center">
            <MapPin size={14} className="text-orange-500" />
            <span className="text-[10px] uppercase tracking-widest">Manhattan, NY</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Menu;  