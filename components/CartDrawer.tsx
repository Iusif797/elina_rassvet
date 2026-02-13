import React, { useMemo } from 'react';
import { CartItem } from '../types';
import { X, Trash2, ShoppingBag } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (id: string) => void;
  onUpdateQty: (id: string, delta: number) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, items, onRemove, onUpdateQty }) => {
  const total = useMemo(() => items.reduce((sum, item) => sum + item.price * item.quantity, 0), [items]);

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      <div
        className={`fixed top-0 right-0 z-50 h-full w-full max-w-md transform bg-white shadow-2xl transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-slate-100 p-6">
            <h2 className="font-serif text-2xl font-bold text-slate-800">Ваша корзина</h2>
            <button onClick={onClose} className="rounded-full p-2 hover:bg-slate-100 text-slate-500 transition-colors">
              <X size={24} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {items.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center text-slate-400">
                <ShoppingBag size={64} className="mb-4 opacity-20" />
                <p className="font-medium">Корзина пуста</p>
                <p className="text-sm">Добавьте программы для начала практики</p>
              </div>
            ) : (
              <ul className="space-y-6">
                {items.map((item) => (
                  <li key={item.id} className="flex gap-4">
                    <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl border border-slate-200">
                      <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                    </div>
                    <div className="flex flex-1 flex-col">
                      <div className="flex justify-between">
                        <h3 className="font-medium text-slate-800 text-sm">{item.name}</h3>
                        <p className="font-bold text-slate-900 text-sm whitespace-nowrap ml-2">{item.price.toLocaleString('ru-RU')} ₽</p>
                      </div>
                      {item.duration && <p className="text-xs text-slate-400 mt-0.5">{item.duration}</p>}
                      <div className="mt-auto flex items-center justify-between">
                        <div className="flex items-center gap-3 rounded-lg border border-slate-200 p-1">
                          <button
                            onClick={() => onUpdateQty(item.id, -1)}
                            className="flex h-6 w-6 items-center justify-center rounded-md hover:bg-slate-100 transition-colors"
                            disabled={item.quantity <= 1}
                          >
                            -
                          </button>
                          <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQty(item.id, 1)}
                            className="flex h-6 w-6 items-center justify-center rounded-md hover:bg-slate-100 transition-colors"
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={() => onRemove(item.id)}
                          className="text-slate-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="border-t border-slate-100 bg-slate-50 p-6">
            <div className="mb-4 flex items-center justify-between text-lg font-bold text-slate-900">
              <span>Итого:</span>
              <span>{total.toLocaleString('ru-RU')} ₽</span>
            </div>
            <button
              disabled={items.length === 0}
              className="w-full rounded-xl bg-violet-600 py-4 text-center font-medium text-white shadow-lg transition-all hover:bg-violet-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Оформить заказ
            </button>
            <p className="mt-2 text-center text-xs text-slate-400">
              Оплата после подтверждения менеджером
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
