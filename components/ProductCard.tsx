import React from 'react';
import { Product } from '../types';
import { Plus, Clock } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product) => void;
}

const CATEGORY_LABELS: Record<string, string> = {
  course: 'Курс',
  session: 'Сессия',
  retreat: 'Ретрит',
  accessory: 'Материалы',
};

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAdd }) => {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
        <div className="absolute top-4 left-4 rounded-full bg-violet-600/90 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm">
          {CATEGORY_LABELS[product.category]}
        </div>
        {product.duration && (
          <div className="absolute top-4 right-4 flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-slate-700 backdrop-blur-sm">
            <Clock size={12} />
            {product.duration}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="mb-1 font-serif text-lg font-bold text-slate-800 transition-colors group-hover:text-violet-700">
          {product.name}
        </h3>
        <p className="mb-4 text-sm leading-relaxed text-slate-500 line-clamp-2">
          {product.description}
        </p>

        <div className="mt-auto">
          <ul className="mb-4 flex flex-wrap gap-2">
            {product.features.slice(0, 2).map((feature, idx) => (
              <li key={idx} className="rounded-full bg-violet-50 px-3 py-1 text-xs font-medium text-violet-700">
                {feature}
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-between">
            <span className="text-xl font-bold text-slate-800">
              {product.price.toLocaleString('ru-RU')} ₽
            </span>
            <button
              onClick={() => onAdd(product)}
              className="flex items-center gap-2 rounded-full bg-violet-600 px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-violet-500 active:scale-95"
            >
              <Plus size={16} />
              В корзину
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
