import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Search, Menu, X, User, Globe } from 'lucide-react';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { useLanguage, Language } from '../context/LanguageContext';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const { t, language, setLanguage } = useLanguage();

  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const toggleLanguage = (lang: Language) => {
    setLanguage(lang);
    setIsLangMenuOpen(false);
  };

  const LangSelector = () => (
      <div className="relative">
          <button 
            className="flex items-center gap-1 uppercase font-medium hover:text-gray-600"
            onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
          >
              <Globe size={16} />
              <span className="text-xs md:text-sm">{language}</span>
          </button>
          
          {isLangMenuOpen && (
              <div className="absolute top-full right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg py-1 w-20 z-50">
                  <button onClick={() => toggleLanguage('en')} className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${language === 'en' ? 'font-bold' : ''}`}>EN</button>
                  <button onClick={() => toggleLanguage('ru')} className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${language === 'ru' ? 'font-bold' : ''}`}>RU</button>
                  <button onClick={() => toggleLanguage('uz')} className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${language === 'uz' ? 'font-bold' : ''}`}>UZ</button>
              </div>
          )}
      </div>
  );

  return (
    <>
      <div className="bg-black text-white text-xs md:text-sm py-2 text-center relative px-4">
        {t.nav.signUp} <span className="font-medium underline cursor-pointer">{t.nav.signUpLink}</span>
        <button className="hidden md:block absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white">
            <X size={14} />
        </button>
      </div>
      <nav className="sticky top-0 z-50 bg-white border-b border-black/5">
        <div className="container mx-auto px-4 py-4 md:py-5 flex items-center justify-between gap-4 md:gap-8">
          <div className="flex items-center gap-4">
            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <Menu size={24} />
            </button>
            <Link to="/" className="font-display text-2xl md:text-3xl font-bold tracking-tighter uppercase">
              SHOP.CO
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link to="/" className="flex items-center gap-1 hover:text-gray-600">{t.nav.shop}</Link>
            <Link to="/" className="hover:text-gray-600">{t.nav.onSale}</Link>
            <Link to="/" className="hover:text-gray-600">{t.nav.newArrivals}</Link>
            <Link to="/" className="hover:text-gray-600">{t.nav.brands}</Link>
          </div>

          <div className="flex-1 max-w-xl hidden md:block relative">
            <div className="bg-gray-100 rounded-full flex items-center px-4 py-3">
              <Search size={20} className="text-gray-400 mr-3" />
              <input 
                type="text" 
                placeholder={t.common.searchPlaceholder} 
                className="bg-transparent w-full outline-none text-sm placeholder:text-gray-400"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Search size={24} className="md:hidden" />
            <Link to="/cart" className="relative">
              <ShoppingCart size={24} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
            <User size={24} className="cursor-pointer" />
            <LangSelector />
          </div>
        </div>

        {isMenuOpen && (
          <div className="fixed inset-0 bg-black/50 z-50 md:hidden" onClick={() => setIsMenuOpen(false)}>
            <div className="bg-white w-3/4 h-full p-6 flex flex-col gap-6" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-4">
                    <span className="font-display text-2xl font-bold">SHOP.CO</span>
                    <button onClick={() => setIsMenuOpen(false)}><X size={24} /></button>
                </div>
                <Link to="/" className="text-lg font-medium" onClick={() => setIsMenuOpen(false)}>{t.nav.shop}</Link>
                <Link to="/" className="text-lg font-medium" onClick={() => setIsMenuOpen(false)}>{t.nav.onSale}</Link>
                <Link to="/" className="text-lg font-medium" onClick={() => setIsMenuOpen(false)}>{t.nav.newArrivals}</Link>
                <Link to="/" className="text-lg font-medium" onClick={() => setIsMenuOpen(false)}>{t.nav.brands}</Link>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;