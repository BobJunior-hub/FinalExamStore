import React from 'react';
import { Mail, Twitter, Facebook, Instagram, Github } from 'lucide-react';
import Button from './ui/Button';
import { useLanguage } from '../context/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="relative mt-20 md:mt-32">
        <div className="container mx-auto px-4 relative z-10">
            <div className="bg-black rounded-[20px] px-6 py-8 md:px-16 md:py-10 flex flex-col md:flex-row items-center justify-between gap-8 transform translate-y-1/2 shadow-xl">
                <h2 className="font-display text-3xl md:text-4xl text-white max-w-lg leading-tight uppercase">
                    {t.footer.stayUpdated}
                </h2>
                <div className="flex flex-col gap-3 w-full md:w-auto md:min-w-[340px]">
                    <div className="bg-white rounded-full px-4 py-3 flex items-center gap-3">
                        <Mail size={20} className="text-gray-400" />
                        <input 
                            type="email" 
                            placeholder={t.common.emailPlaceholder} 
                            className="outline-none text-sm w-full"
                        />
                    </div>
                    <button className="bg-white text-black font-medium text-sm rounded-full px-4 py-3 w-full hover:bg-gray-100 transition">
                        {t.common.subscribe}
                    </button>
                </div>
            </div>
        </div>

        <footer className="bg-gray-100 pt-32 pb-8 md:pt-40 md:pb-12">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12 border-b border-gray-200 pb-12">
                    <div className="col-span-2 md:col-span-1.5 flex flex-col gap-4 pr-4">
                        <h3 className="font-display text-3xl font-bold uppercase">SHOP.CO</h3>
                        <p className="text-sm text-gray-500 leading-relaxed">
                            {t.footer.desc}
                        </p>
                        <div className="flex gap-4 mt-2">
                            <div className="w-8 h-8 bg-white border border-gray-200 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition cursor-pointer"><Twitter size={14} fill="currentColor" /></div>
                            <div className="w-8 h-8 bg-black text-white border border-gray-200 rounded-full flex items-center justify-center cursor-pointer"><Facebook size={14} fill="currentColor" /></div>
                            <div className="w-8 h-8 bg-white border border-gray-200 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition cursor-pointer"><Instagram size={14} /></div>
                            <div className="w-8 h-8 bg-white border border-gray-200 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition cursor-pointer"><Github size={14} fill="currentColor" /></div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-4">
                        <h4 className="font-medium tracking-widest uppercase text-sm">{t.footer.company}</h4>
                        <ul className="flex flex-col gap-3 text-sm text-gray-500">
                            <li className="hover:text-black cursor-pointer">{t.footer.links.about}</li>
                            <li className="hover:text-black cursor-pointer">{t.footer.links.features}</li>
                            <li className="hover:text-black cursor-pointer">{t.footer.links.works}</li>
                            <li className="hover:text-black cursor-pointer">{t.footer.links.career}</li>
                        </ul>
                    </div>
                    <div className="flex flex-col gap-4">
                        <h4 className="font-medium tracking-widest uppercase text-sm">{t.footer.help}</h4>
                        <ul className="flex flex-col gap-3 text-sm text-gray-500">
                            <li className="hover:text-black cursor-pointer">{t.footer.links.customerSupport}</li>
                            <li className="hover:text-black cursor-pointer">{t.footer.links.deliveryDetails}</li>
                            <li className="hover:text-black cursor-pointer">{t.footer.links.terms}</li>
                            <li className="hover:text-black cursor-pointer">{t.footer.links.privacy}</li>
                        </ul>
                    </div>
                    <div className="flex flex-col gap-4">
                        <h4 className="font-medium tracking-widest uppercase text-sm">{t.footer.faq}</h4>
                        <ul className="flex flex-col gap-3 text-sm text-gray-500">
                            <li className="hover:text-black cursor-pointer">{t.footer.links.account}</li>
                            <li className="hover:text-black cursor-pointer">{t.footer.links.manageDeliveries}</li>
                            <li className="hover:text-black cursor-pointer">{t.footer.links.orders}</li>
                            <li className="hover:text-black cursor-pointer">{t.footer.links.payments}</li>
                        </ul>
                    </div>
                    <div className="flex flex-col gap-4">
                        <h4 className="font-medium tracking-widest uppercase text-sm">{t.footer.resources}</h4>
                        <ul className="flex flex-col gap-3 text-sm text-gray-500">
                            <li className="hover:text-black cursor-pointer">{t.footer.links.ebooks}</li>
                            <li className="hover:text-black cursor-pointer">{t.footer.links.tutorial}</li>
                            <li className="hover:text-black cursor-pointer">{t.footer.links.blog}</li>
                            <li className="hover:text-black cursor-pointer">{t.footer.links.playlist}</li>
                        </ul>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-gray-500">{t.footer.rights}</p>
                    <div className="flex gap-2 opacity-80">
                         <div className="h-8 w-12 bg-white rounded border border-gray-200 flex items-center justify-center text-[10px] font-bold text-blue-800 italic">Visa</div>
                         <div className="h-8 w-12 bg-white rounded border border-gray-200 flex items-center justify-center text-[10px] font-bold text-red-500">Master</div>
                         <div className="h-8 w-12 bg-white rounded border border-gray-200 flex items-center justify-center text-[10px] font-bold text-blue-400">PayPal</div>
                         <div className="h-8 w-12 bg-white rounded border border-gray-200 flex items-center justify-center text-[10px] font-bold text-black">Pay</div>
                         <div className="h-8 w-12 bg-white rounded border border-gray-200 flex items-center justify-center text-[10px] font-bold text-gray-600">G Pay</div>
                    </div>
                </div>
            </div>
        </footer>
    </div>
  );
};

export default Footer;