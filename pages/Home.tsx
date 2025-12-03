import React from 'react';
import { PRODUCTS, TESTIMONIALS } from '../constants';
import ProductCard from '../components/ProductCard';
import Button from '../components/ui/Button';
import { Check, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Home: React.FC = () => {
  const { t } = useLanguage();
  const newArrivals = PRODUCTS.filter(p => p.category === 'new').slice(0, 4);
  const topSelling = PRODUCTS.filter(p => p.category === 'top').slice(0, 4);

  return (
    <div className="flex flex-col gap-16 md:gap-20">
      <section className="bg-gray-100 pt-10 md:pt-20">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="flex flex-col gap-6 md:gap-8 max-w-xl">
                <h1 className="font-display text-4xl md:text-6xl lg:text-[64px] leading-none uppercase">
                    {t.home.heroTitle}
                </h1>
                <p className="text-gray-500 text-sm md:text-base leading-relaxed">
                    {t.home.heroDesc}
                </p>
                <Button className="w-full md:w-fit px-12 py-4">{t.common.shopNow}</Button>
                
                <div className="grid grid-cols-3 gap-4 mt-4">
                    <div className="border-r border-gray-300 pr-4">
                        <h4 className="font-bold text-2xl md:text-3xl">200+</h4>
                        <p className="text-xs text-gray-500">{t.home.stats.brands}</p>
                    </div>
                    <div className="border-r border-gray-300 px-4">
                        <h4 className="font-bold text-2xl md:text-3xl">2,000+</h4>
                        <p className="text-xs text-gray-500">{t.home.stats.products}</p>
                    </div>
                    <div className="pl-4">
                        <h4 className="font-bold text-2xl md:text-3xl">30,000+</h4>
                        <p className="text-xs text-gray-500">{t.home.stats.customers}</p>
                    </div>
                </div>
            </div>
            <div className="relative h-[400px] md:h-[600px] w-full flex items-end justify-center overflow-hidden">
                 <img src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800&auto=format&fit=crop" className="absolute h-full w-full object-cover object-top mix-blend-multiply opacity-90" alt="Hero Models" />
                 <div className="absolute top-[10%] right-[10%] text-4xl">✨</div>
                 <div className="absolute top-[40%] left-[10%] text-4xl">✨</div>
            </div>
        </div>
        <div className="bg-black py-8">
            <div className="container mx-auto px-4 flex flex-wrap justify-center md:justify-between items-center gap-8 opacity-70">
                 <span className="text-white font-display text-2xl uppercase">Versace</span>
                 <span className="text-white font-display text-2xl uppercase">Zara</span>
                 <span className="text-white font-display text-2xl uppercase">Gucci</span>
                 <span className="text-white font-display text-2xl uppercase">Prada</span>
                 <span className="text-white font-display text-2xl uppercase">Calvin Klein</span>
            </div>
        </div>
      </section>

      <section className="container mx-auto px-4 border-b border-gray-200 pb-16">
        <h2 className="font-display text-3xl md:text-5xl text-center mb-12 uppercase">{t.home.headers.newArrivals}</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {newArrivals.map(product => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
        <div className="flex justify-center mt-10">
            <Button variant="outline" className="px-12 w-full md:w-auto">{t.common.viewAll}</Button>
        </div>
      </section>

      <section className="container mx-auto px-4">
        <h2 className="font-display text-3xl md:text-5xl text-center mb-12 uppercase">{t.home.headers.topSelling}</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {topSelling.map(product => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
        <div className="flex justify-center mt-10">
            <Button variant="outline" className="px-12 w-full md:w-auto">{t.common.viewAll}</Button>
        </div>
      </section>

      <section className="container mx-auto px-4">
          <div className="bg-gray-100 rounded-[40px] p-6 md:p-16">
            <h2 className="font-display text-3xl md:text-5xl text-center mb-12 uppercase">{t.home.headers.browseStyle}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[200px] md:auto-rows-[280px]">
                <div className="md:col-span-1 bg-white rounded-[20px] relative overflow-hidden group cursor-pointer">
                    <span className="absolute top-6 left-6 font-bold text-2xl z-10">{t.home.styles.casual}</span>
                    <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600&auto=format&fit=crop" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" alt="Casual" />
                </div>
                <div className="md:col-span-2 bg-white rounded-[20px] relative overflow-hidden group cursor-pointer">
                    <span className="absolute top-6 left-6 font-bold text-2xl z-10">{t.home.styles.formal}</span>
                    <img src="https://images.unsplash.com/photo-1594938298603-c8148c47e356?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" alt="Formal" />
                </div>
                <div className="md:col-span-2 bg-white rounded-[20px] relative overflow-hidden group cursor-pointer">
                    <span className="absolute top-6 left-6 font-bold text-2xl z-10">{t.home.styles.party}</span>
                    <img src="https://images.unsplash.com/photo-1529139574466-a302c27e81dd?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" alt="Party" />
                </div>
                <div className="md:col-span-1 bg-white rounded-[20px] relative overflow-hidden group cursor-pointer">
                    <span className="absolute top-6 left-6 font-bold text-2xl z-10">{t.home.styles.gym}</span>
                    <img src="https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=600&auto=format&fit=crop" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" alt="Gym" />
                </div>
            </div>
          </div>
      </section>

      <section className="container mx-auto px-4 mb-20">
          <h2 className="font-display text-3xl md:text-5xl uppercase leading-none mb-8 md:mb-12">{t.home.headers.happyCustomers}</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {TESTIMONIALS.map(testimonial => (
                  <div key={testimonial.id} className="border border-gray-200 rounded-[20px] p-6 md:p-8 flex flex-col justify-between h-full hover:shadow-md transition-shadow">
                      <div>
                          <div className="flex gap-1 mb-4 text-yellow-400">
                              {[...Array(5)].map((_, i) => (
                                  <Star key={i} fill="currentColor" size={20} />
                              ))}
                          </div>
                          <h4 className="font-bold text-lg md:text-xl mb-3 flex items-center gap-2">
                              {testimonial.name}
                              <div className="bg-green-600 rounded-full p-[2px]"><Check size={10} color="white" strokeWidth={4}/></div>
                          </h4>
                          <p className="text-gray-500 text-sm md:text-base leading-relaxed">"{testimonial.text}"</p>
                      </div>
                  </div>
              ))}
          </div>
      </section>
    </div>
  );
};

export default Home;