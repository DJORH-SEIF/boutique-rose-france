
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  return (
    <div 
      onClick={() => onClick(product)}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer border border-pink-50"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
          -{Math.round((1 - product.price / product.originalPrice) * 100)}%
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="w-full bg-white text-pink-600 py-2 rounded-lg font-semibold text-sm">
            Voir les détails
          </button>
        </div>
      </div>
      
      <div className="p-4">
        <span className="text-[10px] uppercase tracking-wider text-pink-400 font-bold">{product.category}</span>
        <h3 className="text-gray-800 font-semibold truncate mb-1">{product.name}</h3>
        <div className="flex items-center gap-2">
          <span className="text-pink-600 font-bold text-lg">{product.price.toFixed(2)}€</span>
          <span className="text-gray-400 text-sm line-through">{product.originalPrice.toFixed(2)}€</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
