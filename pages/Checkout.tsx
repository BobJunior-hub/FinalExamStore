import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { formatCurrency } from '../lib/utils';
import Button from '../components/ui/Button';
import { useLanguage } from '../context/LanguageContext';

const Checkout: React.FC = () => {
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const { t } = useLanguage();
  
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discount = subtotal * 0.20;
  const deliveryFee = 15;
  const total = subtotal - discount + deliveryFee;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="font-display text-3xl md:text-4xl text-center mb-10 uppercase">{t.checkout.title}</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
         <div className="border border-gray-200 rounded-[20px] p-6 md:p-8">
             <h3 className="font-bold text-xl mb-6">{t.checkout.contactInfo}</h3>
             
             <div className="grid grid-cols-2 gap-4 mb-4">
                 <div className="flex flex-col gap-1">
                     <label className="text-xs font-bold text-gray-500 uppercase">{t.checkout.firstName}</label>
                     <input type="text" placeholder={t.checkout.firstName} className="border border-gray-200 rounded-lg p-3 text-sm focus:border-black outline-none transition" />
                 </div>
                 <div className="flex flex-col gap-1">
                     <label className="text-xs font-bold text-gray-500 uppercase">{t.checkout.lastName}</label>
                     <input type="text" placeholder={t.checkout.lastName} className="border border-gray-200 rounded-lg p-3 text-sm focus:border-black outline-none transition" />
                 </div>
             </div>
             
             <div className="flex flex-col gap-1 mb-4">
                 <label className="text-xs font-bold text-gray-500 uppercase">{t.checkout.phone}</label>
                 <input type="tel" placeholder={t.checkout.phone} className="border border-gray-200 rounded-lg p-3 text-sm focus:border-black outline-none transition" />
             </div>

             <div className="flex flex-col gap-1 mb-8">
                 <label className="text-xs font-bold text-gray-500 uppercase">{t.checkout.email}</label>
                 <input type="email" placeholder={t.checkout.email} className="border border-gray-200 rounded-lg p-3 text-sm focus:border-black outline-none transition" />
             </div>
             
             <Button fullWidth className="py-4">{t.checkout.placeOrder}</Button>
         </div>

         <div className="border border-gray-200 rounded-[20px] p-6 md:p-8 h-fit">
             <h3 className="font-bold text-xl mb-6">{t.cart.summary}</h3>
             
             <div className="space-y-4">
                 {cartItems.map(item => (
                     <div key={item.id} className="flex items-center justify-between text-sm">
                         <div className="flex items-center gap-2">
                            <span className="font-medium text-gray-400">{item.quantity}x</span>
                            <span className="font-medium">{item.name}</span>
                         </div>
                         <span className="font-bold">{formatCurrency(item.price * item.quantity)}</span>
                     </div>
                 ))}
                 
                 <div className="h-[1px] bg-gray-200 w-full my-4" />
                 
                 <div className="flex justify-between">
                     <span className="text-gray-500">{t.cart.subtotal}</span>
                     <span className="font-bold">{formatCurrency(subtotal)}</span>
                 </div>
                 <div className="flex justify-between">
                     <span className="text-gray-500">{t.checkout.shipping}</span>
                     <span className="font-bold">{t.checkout.free}</span>
                 </div>
                 <div className="flex justify-between text-green-600">
                     <span className="">{t.cart.discount}</span>
                     <span className="font-bold">-{formatCurrency(discount)}</span>
                 </div>
                 
                 <div className="h-[1px] bg-gray-200 w-full my-4" />
                 
                 <div className="flex justify-between text-xl font-bold">
                     <span>{t.cart.total}</span>
                     <span>{formatCurrency(total)}</span>
                 </div>
             </div>
         </div>
      </div>
    </div>
  );
};

export default Checkout;