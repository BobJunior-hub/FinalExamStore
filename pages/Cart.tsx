import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store/store';
import { increaseQuantity, decreaseQuantity, removeFromCart } from '../store/cartSlice';
import Button from '../components/ui/Button';
import { formatCurrency } from '../lib/utils';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const Cart: React.FC = () => {
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const dispatch = useDispatch();
  const { t } = useLanguage();

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discount = subtotal * 0.20;
  const deliveryFee = 15;
  const total = subtotal - discount + deliveryFee;

  if (cartItems.length === 0) {
      return (
          <div className="min-h-[50vh] flex flex-col items-center justify-center gap-4">
              <h2 className="font-display text-3xl">{t.cart.empty}</h2>
              <Link to="/">
                  <Button>{t.cart.startShopping}</Button>
              </Link>
          </div>
      )
  }

  return (
    <div className="container mx-auto px-4 py-8">
       <div className="text-sm text-gray-500 mb-6 flex items-center gap-2">
            <span>{t.product.bread.home}</span> &gt; <span className="text-black font-medium">{t.cart.title}</span>
        </div>
        
        <h1 className="font-display text-3xl md:text-4xl uppercase mb-6">{t.cart.title}</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            <div className="lg:col-span-2 border border-gray-200 rounded-[20px] p-4 md:p-6 space-y-4 md:space-y-6">
                {cartItems.map((item, index) => (
                    <div key={`${item.id}-${item.selectedColor}-${item.selectedSize}`} className={`flex gap-4 ${index !== cartItems.length - 1 ? 'border-b border-gray-100 pb-4 md:pb-6' : ''}`}>
                         <div className="w-24 h-24 md:w-32 md:h-32 bg-gray-100 rounded-[10px] overflow-hidden shrink-0">
                             <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                         </div>
                         <div className="flex-1 flex flex-col justify-between">
                             <div className="flex justify-between items-start">
                                 <div>
                                     <h3 className="font-bold text-base md:text-xl mb-1">{item.name}</h3>
                                     <p className="text-xs md:text-sm text-gray-500"><span className="text-black font-medium">{t.cart.size}:</span> {item.selectedSize}</p>
                                     <p className="text-xs md:text-sm text-gray-500"><span className="text-black font-medium">{t.cart.color}:</span> <span className="inline-block w-3 h-3 rounded-full border border-gray-200 ml-1 translate-y-0.5" style={{backgroundColor: item.selectedColor}}></span></p>
                                 </div>
                                 <button 
                                    onClick={() => dispatch(removeFromCart({id: item.id, color: item.selectedColor, size: item.selectedSize}))}
                                    className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition"
                                >
                                     <Trash2 size={20} />
                                 </button>
                             </div>
                             
                             <div className="flex justify-between items-end mt-2">
                                 <span className="font-bold text-xl md:text-2xl">{formatCurrency(item.price)}</span>
                                 
                                 <div className="bg-gray-100 rounded-full flex items-center px-3 py-2 gap-4">
                                    <button 
                                        onClick={() => dispatch(decreaseQuantity({id: item.id, color: item.selectedColor, size: item.selectedSize}))}
                                        className="hover:text-black text-gray-600"
                                    >
                                        <Minus size={16} />
                                    </button>
                                    <span className="font-medium text-sm w-4 text-center">{item.quantity}</span>
                                    <button 
                                        onClick={() => dispatch(increaseQuantity({id: item.id, color: item.selectedColor, size: item.selectedSize}))}
                                        className="hover:text-black text-gray-600"
                                    >
                                        <Plus size={16} />
                                    </button>
                                </div>
                             </div>
                         </div>
                    </div>
                ))}
            </div>

            <div className="lg:col-span-1">
                <div className="border border-gray-200 rounded-[20px] p-6">
                    <h3 className="font-bold text-xl md:text-2xl mb-6">{t.cart.summary}</h3>
                    
                    <div className="space-y-4 mb-6">
                        <div className="flex justify-between items-center text-gray-500">
                            <span className="text-base md:text-lg">{t.cart.subtotal}</span>
                            <span className="font-bold text-black text-base md:text-lg">{formatCurrency(subtotal)}</span>
                        </div>
                        <div className="flex justify-between items-center text-gray-500">
                            <span className="text-base md:text-lg">{t.cart.discount} (-20%)</span>
                            <span className="font-bold text-red-500 text-base md:text-lg">-{formatCurrency(discount)}</span>
                        </div>
                        <div className="flex justify-between items-center text-gray-500">
                            <span className="text-base md:text-lg">{t.cart.delivery}</span>
                            <span className="font-bold text-black text-base md:text-lg">{formatCurrency(deliveryFee)}</span>
                        </div>
                        
                        <div className="h-[1px] bg-gray-200 w-full my-4" />
                        
                        <div className="flex justify-between items-center">
                            <span className="text-lg md:text-xl font-medium">{t.cart.total}</span>
                            <span className="font-bold text-xl md:text-2xl">{formatCurrency(total)}</span>
                        </div>
                    </div>

                    <div className="flex gap-3 mb-6">
                        <div className="flex-1 bg-gray-100 rounded-full flex items-center px-4 py-3 gap-2">
                             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>
                             <input type="text" placeholder={t.cart.promoPlaceholder} className="bg-transparent w-full outline-none text-sm" />
                        </div>
                        <Button className="px-6 rounded-full">{t.cart.apply}</Button>
                    </div>

                    <Link to="/checkout">
                        <Button fullWidth className="py-4 text-base flex items-center gap-2 group">
                            {t.cart.checkout} <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    </div>
  );
};

export default Cart;