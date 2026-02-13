import React, { useState, useEffect } from 'react';
import { ViewState, CartItem, Product } from './types';
import { PRODUCTS, NAV_LINKS } from './constants';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { CartDrawer } from './components/CartDrawer';
import { AiAssistant } from './components/AiAssistant';
import { Logo } from './components/Logo';
import { ShoppingBag, Menu, X, Heart, Sparkles, Users, Send, MapPin, Phone, Mail } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.HOME);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    const saved = localStorage.getItem('breath_cart');
    if (saved) {
      try { setCartItems(JSON.parse(saved)); } catch {}
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('breath_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view]);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) return { ...item, quantity: Math.max(1, item.quantity + delta) };
      return item;
    }));
  };

  const renderContent = () => {
    switch (view) {
      case ViewState.HOME:
        return (
          <>
            <Hero onNavigate={setView} />

            <section className="py-20 bg-white">
              <div className="container mx-auto px-4">
                <div className="text-center mb-14">
                  <h2 className="text-3xl font-serif font-bold text-slate-900 mb-3">Почему медитация?</h2>
                  <p className="text-slate-500 max-w-xl mx-auto">Медитация возвращает вас себе — это путь к гармонии, осознанности и внутренней свободе</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="flex flex-col items-center text-center p-8 bg-violet-50/50 rounded-2xl border border-violet-100/50 transition-all hover:shadow-md hover:-translate-y-0.5">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-violet-100 mb-5">
                      <Heart className="w-7 h-7 text-violet-600" />
                    </div>
                    <h3 className="text-xl font-serif font-bold mb-2 text-slate-800">Связь с Душой</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">Медитация погружает вас в состояние отождествления со своей Душой и помогает стать ближе к себе истинному</p>
                  </div>
                  <div className="flex flex-col items-center text-center p-8 bg-violet-50/50 rounded-2xl border border-violet-100/50 transition-all hover:shadow-md hover:-translate-y-0.5">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-violet-100 mb-5">
                      <Sparkles className="w-7 h-7 text-violet-600" />
                    </div>
                    <h3 className="text-xl font-serif font-bold mb-2 text-slate-800">Трансформация</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">Самый быстрый и лёгкий путь самотрансформации — через осознанное дыхание и тишину внутри</p>
                  </div>
                  <div className="flex flex-col items-center text-center p-8 bg-violet-50/50 rounded-2xl border border-violet-100/50 transition-all hover:shadow-md hover:-translate-y-0.5">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-violet-100 mb-5">
                      <Users className="w-7 h-7 text-violet-600" />
                    </div>
                    <h3 className="text-xl font-serif font-bold mb-2 text-slate-800">Сообщество</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">Присоединяйтесь к клубу единомышленников, которые идут по пути осознанности вместе</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="py-16 bg-slate-50">
              <div className="container mx-auto px-4">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 gap-4">
                  <div>
                    <h2 className="text-3xl font-serif font-bold text-slate-900 mb-2">Популярные программы</h2>
                    <p className="text-slate-500">Начните свой путь трансформации</p>
                  </div>
                  <button onClick={() => setView(ViewState.CATALOG)} className="text-violet-600 font-medium hover:underline whitespace-nowrap">Смотреть все →</button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {PRODUCTS.slice(0, 3).map(p => (
                    <ProductCard key={p.id} product={p} onAdd={addToCart} />
                  ))}
                </div>
              </div>
            </section>

            <section className="py-20 bg-gradient-to-br from-violet-700 to-indigo-800 text-white">
              <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl font-serif font-bold mb-4">Присоединяйтесь к нашему каналу</h2>
                <p className="text-violet-200 max-w-xl mx-auto mb-8 leading-relaxed">
                  Следите за расписанием медитаций, получайте полезные практики и будьте частью клуба «Дыхание Жизни»
                </p>
                <a
                  href="https://t.me/+LbzpK7Ei6n4wMDgy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-violet-700 transition-all hover:bg-violet-50 hover:shadow-lg"
                >
                  <Send size={18} />
                  Telegram канал
                </a>
              </div>
            </section>
          </>
        );

      case ViewState.CATALOG:
        const filteredProducts = selectedCategory === 'all'
          ? PRODUCTS
          : PRODUCTS.filter(p => p.category === selectedCategory);

        return (
          <div className="min-h-screen bg-slate-50 pt-24 pb-20">
            <div className="container mx-auto px-4">
              <div className="text-center mb-10">
                <h1 className="text-4xl font-serif font-bold text-slate-900 mb-3">Наши программы</h1>
                <p className="text-slate-500">Выберите практику, которая откликается именно вам</p>
              </div>

              <div className="flex justify-center gap-3 mb-12 overflow-x-auto pb-4">
                {[
                  { id: 'all', label: 'Все' },
                  { id: 'course', label: 'Курсы' },
                  { id: 'session', label: 'Сессии' },
                  { id: 'retreat', label: 'Ретриты' },
                  { id: 'accessory', label: 'Материалы' },
                ].map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-6 py-2.5 rounded-full whitespace-nowrap text-sm font-medium transition-all ${
                      selectedCategory === cat.id
                        ? 'bg-violet-600 text-white shadow-md shadow-violet-200'
                        : 'bg-white text-slate-600 hover:bg-violet-50 hover:text-violet-700'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map(p => (
                  <ProductCard key={p.id} product={p} onAdd={addToCart} />
                ))}
              </div>
            </div>
          </div>
        );

      case ViewState.ABOUT:
        return (
          <div className="min-h-screen bg-white pt-24 pb-20">
            <div className="container mx-auto px-4 max-w-4xl">
              <h1 className="text-4xl font-serif font-bold text-slate-900 mb-4 text-center">О клубе «Дыхание Жизни»</h1>
              <p className="text-center text-slate-500 mb-10 max-w-2xl mx-auto">Пространство для тех, кто ищет глубокой связи с собой</p>

              <div className="space-y-8">
                <div className="bg-gradient-to-br from-violet-50 to-indigo-50 rounded-2xl p-8 md:p-10 border border-violet-100/50">
                  <p className="text-xl text-slate-700 leading-relaxed font-light text-center italic font-serif">
                    «МЕДИТАЦИЯ — самый быстрый и лёгкий путь самотрансформации.
                    Медитация погружает вас в состояние отождествления со своей Душой
                    и помогает стать на шаг ближе к себе истинному.
                    Медитация возвращает вас себе.»
                  </p>
                </div>

                <img
                  src="/images/session-group.png"
                  alt="Групповая медитация"
                  className="w-full h-80 object-cover rounded-2xl"
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-2xl font-serif font-bold mb-4 text-slate-800">Наша философия</h3>
                    <p className="text-slate-600 leading-relaxed mb-4">
                      Клуб «Дыхание Жизни» — это пространство для тех, кто ищет глубокой связи с собой.
                      Мы верим, что каждый человек несёт в себе безграничный потенциал, и медитация —
                      это ключ к его раскрытию.
                    </p>
                    <p className="text-slate-600 leading-relaxed">
                      Через практику осознанного дыхания и тишины мы помогаем
                      вернуть целостность и найти внутреннюю гармонию.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-2xl font-serif font-bold mb-4 text-slate-800">Что мы предлагаем</h3>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-3 text-slate-600">
                        <span className="mt-1.5 h-2 w-2 rounded-full bg-violet-500 flex-shrink-0"></span>
                        Индивидуальные и групповые сессии медитации
                      </li>
                      <li className="flex items-start gap-3 text-slate-600">
                        <span className="mt-1.5 h-2 w-2 rounded-full bg-violet-500 flex-shrink-0"></span>
                        Авторские курсы для начинающих и продвинутых
                      </li>
                      <li className="flex items-start gap-3 text-slate-600">
                        <span className="mt-1.5 h-2 w-2 rounded-full bg-violet-500 flex-shrink-0"></span>
                        Ретриты и погружения на природе
                      </li>
                      <li className="flex items-start gap-3 text-slate-600">
                        <span className="mt-1.5 h-2 w-2 rounded-full bg-violet-500 flex-shrink-0"></span>
                        Аудио-медитации для ежедневной практики
                      </li>
                      <li className="flex items-start gap-3 text-slate-600">
                        <span className="mt-1.5 h-2 w-2 rounded-full bg-violet-500 flex-shrink-0"></span>
                        Поддержка и сообщество единомышленников
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="p-8 bg-violet-50 rounded-2xl border border-violet-100 text-center">
                  <h3 className="text-xl font-serif font-bold mb-3 text-violet-800">Присоединяйтесь к нам</h3>
                  <p className="text-slate-600 mb-6 max-w-lg mx-auto">
                    Следите за расписанием медитаций и новостями клуба в нашем Telegram-канале
                  </p>
                  <a
                    href="https://t.me/+LbzpK7Ei6n4wMDgy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-violet-600 px-6 py-2.5 text-sm font-medium text-white transition-all hover:bg-violet-500 hover:shadow-lg"
                  >
                    <Send size={16} />
                    Открыть Telegram
                  </a>
                </div>
              </div>
            </div>
          </div>
        );

      case ViewState.CONTACT:
        return (
          <div className="min-h-screen bg-slate-50 pt-24 pb-20">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                <h1 className="text-4xl font-serif font-bold text-slate-900 mb-3">Контакты</h1>
                <p className="text-slate-500">Свяжитесь с нами любым удобным способом</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto bg-white p-8 md:p-10 rounded-2xl shadow-sm">
                <div className="space-y-8">
                  <div>
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-slate-800">
                      <Send className="text-violet-600" size={20} /> Telegram
                    </h3>
                    <a
                      href="https://t.me/+LbzpK7Ei6n4wMDgy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-violet-600 hover:underline font-medium"
                    >
                      Клуб медитаций «Дыхание Жизни»
                    </a>
                    <p className="text-slate-500 text-sm mt-1">Основной канал связи и расписание</p>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-slate-800">
                      <Phone className="text-violet-600" size={20} /> Телефон
                    </h3>
                    <p className="text-slate-600">+7 (978) 123-45-67</p>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-slate-800">
                      <Mail className="text-violet-600" size={20} /> Email
                    </h3>
                    <p className="text-slate-600">hello@breathoflife.ru</p>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-slate-800">
                      <MapPin className="text-violet-600" size={20} /> Формат
                    </h3>
                    <p className="text-slate-600">Онлайн и оффлайн занятия</p>
                    <p className="text-slate-500 text-sm mt-1">Расписание и локации в Telegram-канале</p>
                  </div>
                </div>

                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <h3 className="text-xl font-bold mb-4 text-slate-800">Напишите нам</h3>
                  <input type="text" placeholder="Ваше имя" className="w-full p-3.5 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 transition-all" />
                  <input type="email" placeholder="Email" className="w-full p-3.5 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 transition-all" />
                  <textarea placeholder="Сообщение" rows={4} className="w-full p-3.5 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 transition-all resize-none"></textarea>
                  <button className="w-full bg-violet-600 text-white py-3.5 rounded-xl font-medium hover:bg-violet-500 transition-colors">Отправить</button>
                </form>
              </div>
            </div>
          </div>
        );

      default: return null;
    }
  };

  return (
    <div className="flex min-h-screen flex-col font-sans text-slate-800">
      <nav className="fixed top-0 left-0 right-0 z-30 border-b border-slate-100 bg-white/80 backdrop-blur-md">
        <div className="container mx-auto flex h-20 items-center justify-between px-4">
          <button type="button" className="flex items-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 rounded-lg" onClick={() => setView(ViewState.HOME)} aria-label="На главную">
            <Logo />
          </button>

          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(link => (
              <button
                key={link.value}
                onClick={() => setView(link.value as ViewState)}
                className={`text-sm font-medium transition-colors hover:text-violet-600 ${view === link.value ? 'text-violet-600' : 'text-slate-600'}`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button
              className="relative p-2 text-slate-600 hover:text-violet-600 transition-colors"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingBag size={24} />
              {cartItems.length > 0 && (
                <span className="absolute top-0 right-0 flex h-5 w-5 items-center justify-center rounded-full bg-violet-600 text-[10px] font-bold text-white">
                  {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                </span>
              )}
            </button>
            <button className="md:hidden p-2 text-slate-600" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-slate-100 bg-white p-4">
            <div className="flex flex-col gap-4">
              {NAV_LINKS.map(link => (
                <button
                  key={link.value}
                  onClick={() => {
                    setView(link.value as ViewState);
                    setIsMobileMenuOpen(false);
                  }}
                  className="text-left text-lg font-medium text-slate-600 hover:text-violet-600 transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      <main className="flex-1 pt-20">
        {renderContent()}
      </main>

      <footer className="bg-slate-900 py-12 text-slate-400">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h4 className="mb-4 font-serif text-lg font-bold text-white">Дыхание Жизни</h4>
              <p className="text-sm leading-relaxed">Клуб медитаций. Медитация — самый быстрый и лёгкий путь самотрансформации.</p>
            </div>
            <div>
              <h4 className="mb-4 text-sm font-bold uppercase text-white">Программы</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => { setView(ViewState.CATALOG); setSelectedCategory('course'); }} className="hover:text-white transition-colors">Курсы</button></li>
                <li><button onClick={() => { setView(ViewState.CATALOG); setSelectedCategory('session'); }} className="hover:text-white transition-colors">Сессии</button></li>
                <li><button onClick={() => { setView(ViewState.CATALOG); setSelectedCategory('retreat'); }} className="hover:text-white transition-colors">Ретриты</button></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 text-sm font-bold uppercase text-white">Информация</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => setView(ViewState.ABOUT)} className="hover:text-white transition-colors">О клубе</button></li>
                <li><button onClick={() => setView(ViewState.CONTACT)} className="hover:text-white transition-colors">Контакты</button></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 text-sm font-bold uppercase text-white">Мы в соцсетях</h4>
              <div className="flex gap-4">
                <a href="https://t.me/+LbzpK7Ei6n4wMDgy" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  <Send size={20} />
                </a>
                <a href="mailto:hello@breathoflife.ru" className="hover:text-white transition-colors">
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </div>
          <div className="mt-12 border-t border-slate-800 pt-8 text-center text-xs">
            © {new Date().getFullYear()} Клуб медитаций «Дыхание Жизни». Все права защищены.
          </div>
        </div>
      </footer>

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onRemove={removeFromCart}
        onUpdateQty={updateQuantity}
      />

      <AiAssistant />
    </div>
  );
};

export default App;
