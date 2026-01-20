
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-pink-100 py-4 px-6 shadow-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <i className="fa-solid fa-gem text-pink-500 text-2xl"></i>
          <h1 className="text-2xl font-bold text-pink-600 tracking-tight">Rose & Or</h1>
        </div>
        
        <nav className="hidden md:flex gap-8 font-medium text-gray-600">
          <a href="#" className="hover:text-pink-500 transition-colors">Accueil</a>
          <a href="#shop" className="hover:text-pink-500 transition-colors">Boutique</a>
          <a href="#promos" className="hover:text-pink-500 transition-colors">Promotions</a>
          <a href="#contact" className="hover:text-pink-500 transition-colors">Contact</a>
        </nav>

        <div className="flex items-center gap-4 text-gray-600">
          <button className="hover:text-pink-500"><i className="fa-solid fa-magnifying-glass"></i></button>
          <button className="hover:text-pink-500 relative">
            <i className="fa-solid fa-cart-shopping"></i>
            <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">0</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
