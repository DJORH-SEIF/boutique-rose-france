
import React, { useState } from 'react';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import CheckoutModal from './components/CheckoutModal';
import { PRODUCTS } from './constants';
import { Product } from './types';

const App: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('Tout');

  const filteredProducts = activeCategory === 'Tout' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  const categories = ['Tout', 'Smartphones', 'Vêtements', 'Bagues', 'Or', 'Boucles', 'Bracelets', 'Stitch', 'Montres'];

  return (
    <div className="min-h-screen flex flex-col bg-[#fffafb]">
      <Header />
      
      {/* Dynamic Hero Section */}
      <section className="relative h-[550px] flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-200 via-rose-100 to-pink-50 -z-10"></div>
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] select-none">
          <i className="fa-solid fa-gem text-[500px] text-pink-900 rotate-12"></i>
        </div>
        
        <div className="max-w-5xl px-6 relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-md text-pink-600 px-5 py-2 rounded-full font-black text-xs mb-8 shadow-sm border border-white/40 tracking-widest uppercase">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-500"></span>
            </span>
            Nouveautés : iPhone 17 & Mode 2024
          </div>
          
          <h2 className="text-6xl md:text-8xl font-serif font-bold text-gray-900 mb-8 leading-tight tracking-tight">
            Éclat <span className="text-pink-600 italic">Royal</span> &<br/>
            Prix <span className="underline decoration-pink-300 underline-offset-8">Exclusifs</span>
          </h2>
          
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto font-medium leading-relaxed">
            iPhone 17 Pro à moitié prix, robes de créateurs à moins de 15€ et bijoux en or pur simili. 
            Découvrez plus de 200 articles d'exception pour sublimer votre style.
          </p>
          
          <div className="flex flex-wrap gap-5 justify-center">
            <a href="#shop" className="bg-pink-600 text-white px-12 py-5 rounded-full font-bold shadow-2xl shadow-pink-200 hover:bg-pink-700 transition-all hover:scale-105 flex items-center gap-3">
              Voir la Collection
              <i className="fa-solid fa-sparkles"></i>
            </a>
            <div className="flex items-center gap-3 text-pink-700 font-bold bg-white/40 px-8 py-5 rounded-full backdrop-blur-md border border-white/50">
              <i className="fa-solid fa-clock-rotate-left"></i>
              Livraison 24H Garantie
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges section remains but styled better */}
      <section className="bg-white py-12 border-y border-pink-50/50 shadow-sm relative z-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12">
          {[
            { icon: 'fa-shield-halved', title: 'Sécurité Bancaire', sub: 'Paiement SSL 256 bits' },
            { icon: 'fa-truck-bolt', title: 'Expédition 24H', sub: 'Rapide & Suivi' },
            { icon: 'fa-crown', title: 'Qualité Luxe', sub: 'Matériaux Certifiés' },
            { icon: 'fa-headset', title: 'Support VIP', sub: 'Disponible 24/7' }
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center text-center gap-3 group">
              <div className="w-16 h-16 bg-pink-50 rounded-[1.5rem] flex items-center justify-center text-pink-500 group-hover:bg-pink-600 group-hover:text-white transition-all duration-500 transform group-hover:-translate-y-1 shadow-sm">
                <i className={`fa-solid ${item.icon} text-2xl`}></i>
              </div>
              <div>
                <h4 className="font-bold text-gray-800 text-sm tracking-tight">{item.title}</h4>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Main Shop Area */}
      <main id="shop" className="max-w-7xl mx-auto px-6 py-24 flex-grow">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 gap-8">
          <div className="text-center md:text-left">
            <span className="text-pink-500 font-black uppercase tracking-[0.3em] text-[10px] mb-2 block">Ventes Privées Premium</span>
            <h2 className="text-5xl font-serif font-bold text-gray-900 leading-tight">Nos Univers Exclusifs</h2>
          </div>
          
          {/* Category Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2 p-1.5 bg-pink-50/50 rounded-3xl border border-pink-100 backdrop-blur-sm">
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-3 rounded-[1.2rem] transition-all duration-300 text-xs font-bold tracking-wider uppercase ${
                  activeCategory === cat 
                  ? 'bg-white text-pink-600 shadow-md scale-105' 
                  : 'text-gray-400 hover:text-pink-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Improved Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 md:gap-10">
          {filteredProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onClick={setSelectedProduct} 
            />
          ))}
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="py-32 text-center">
            <div className="w-24 h-24 bg-pink-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <i className="fa-solid fa-magnifying-glass text-3xl text-pink-200"></i>
            </div>
            <p className="text-gray-400 text-xl font-medium">Aucun trésor trouvé dans cette catégorie.</p>
            <button onClick={() => setActiveCategory('Tout')} className="mt-4 text-pink-500 font-bold hover:underline">Voir tout le catalogue</button>
          </div>
        )}
      </main>

      {/* Footer remains consistent with the brand */}
      <footer className="bg-white border-t border-pink-100 pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-16 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-pink-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-pink-200">
                <i className="fa-solid fa-gem text-xl"></i>
              </div>
              <h1 className="text-4xl font-serif font-bold text-gray-900 tracking-tight">Rose & Or</h1>
            </div>
            <p className="text-gray-500 max-w-md leading-relaxed text-lg italic">
              "L'élégance n'est pas une question de prix, c'est une question de style."
              <br/>
              La plus grande boutique en ligne française pour les amoureuses du luxe accessible.
            </p>
          </div>
          <div>
            <h4 className="font-black text-gray-900 mb-8 uppercase tracking-widest text-xs">Navigation</h4>
            <ul className="space-y-5 text-gray-500 font-medium">
              <li><a href="#" className="hover:text-pink-500 transition-all flex items-center gap-2 group"><span className="w-1.5 h-1.5 bg-pink-200 rounded-full group-hover:bg-pink-500"></span> iPhone 17 Destockage</a></li>
              <li><a href="#" className="hover:text-pink-500 transition-all flex items-center gap-2 group"><span className="w-1.5 h-1.5 bg-pink-200 rounded-full group-hover:bg-pink-500"></span> Robes & Top Mode</a></li>
              <li><a href="#" className="hover:text-pink-500 transition-all flex items-center gap-2 group"><span className="w-1.5 h-1.5 bg-pink-200 rounded-full group-hover:bg-pink-500"></span> Joaillerie Dorée</a></li>
              <li><a href="#" className="hover:text-pink-500 transition-all flex items-center gap-2 group"><span className="w-1.5 h-1.5 bg-pink-200 rounded-full group-hover:bg-pink-500"></span> Collection Stitch</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-black text-gray-900 mb-8 uppercase tracking-widest text-xs">Assistance</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-sm font-bold text-gray-800 bg-pink-50/50 p-3 rounded-xl border border-pink-100">
                <i className="fa-solid fa-shield-check text-green-500 text-lg"></i>
                Transactions 100% Sécurisées
              </li>
              <li className="flex items-center gap-3 text-sm font-bold text-gray-800 bg-pink-50/50 p-3 rounded-xl border border-pink-100">
                <i className="fa-solid fa-truck-fast text-blue-500 text-lg"></i>
                Livraison en 24H Top Chrono
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-pink-50 pt-10 text-center text-xs font-bold text-gray-300 uppercase tracking-[0.4em]">
          <p>© 2024 Rose & Or Boutique de Luxe • Paris • London • Dubai</p>
        </div>
      </footer>

      {selectedProduct && (
        <CheckoutModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      )}
    </div>
  );
};

export default App;
