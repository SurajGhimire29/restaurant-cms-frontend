import React, { useState } from 'react';
import { Utensils, User, LogIn, ShoppingBag } from 'lucide-react';

const Nav = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  return (
    <nav className="flex justify-between items-center px-8 py-5 border-b sticky top-0 bg-white z-[100] shadow-sm">
      {/* LOGO */}
      <h1 className="text-xl font-bold flex items-center gap-2 uppercase tracking-tighter cursor-pointer">
        <Utensils className="text-orange-500" size={20} /> Gourmet Kitchen
      </h1>

      {/* LINKS & ACTIONS */}
      <div className="flex items-center gap-8">
        <div className="hidden md:flex gap-8 text-xs font-bold uppercase tracking-widest text-gray-500">
          <a href="/" className="hover:text-orange-500 transition">Home</a>
          <a href="/menu" className="text-orange-500 font-black transition border-b-2 border-orange-500 pb-1">Menu</a>
        </div>

        <div className="flex items-center gap-4">
          {/* Shopping Bag - Added for Menu context */}
          <button className="p-2 text-gray-600 hover:text-orange-500 transition relative">
            <ShoppingBag size={22} />
            <span className="absolute top-0 right-0 bg-orange-500 text-white text-[8px] w-4 h-4 rounded-full flex items-center justify-center font-bold">0</span>
          </button>

          {/* Profile Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="p-2 rounded-full bg-gray-100 hover:bg-orange-100 transition-colors text-gray-600"
            >
              <User size={22} />
            </button>
            
            {showProfileMenu && (
              <div className="absolute right-0 mt-3 w-64 bg-white border border-gray-100 shadow-2xl rounded-2xl p-4 z-[110]">
                {!isLoggedIn ? (
                  <div className="text-center py-4">
                    <LogIn className="text-orange-500 mx-auto mb-2" size={20} />
                    <h3 className="font-bold text-gray-800">Welcome</h3>
                    <button onClick={() => setIsLoggedIn(true)} className="w-full bg-orange-500 text-white py-2 rounded-xl text-sm font-bold mt-4 hover:bg-black transition-colors">
                      Sign In
                    </button>
                  </div>
                ) : (
                  <div>
                    <p className="text-sm font-bold mb-2">Hello, Foodie!</p>
                    <div className="space-y-2 py-2 border-t">
                        <button className="text-xs text-gray-500 hover:text-orange-500 block">My Orders</button>
                        <button className="text-xs text-gray-500 hover:text-orange-500 block text-red-500" onClick={() => setIsLoggedIn(false)}>Logout</button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Nav;