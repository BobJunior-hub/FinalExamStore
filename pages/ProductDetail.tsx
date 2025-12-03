import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { PRODUCTS, REVIEWS } from '../constants';
import { addToCart } from '../store/cartSlice';
import Button from '../components/ui/Button';
import Rating from '../components/ui/Rating';
import { formatCurrency, cn } from '../lib/utils';
import { Minus, Plus, Check } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { useLanguage } from '../context/LanguageContext';

const ProductDetail: React.FC = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { t } = useLanguage();
  const product = PRODUCTS.find(p => p.id === Number(id));
  
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || "");
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[2] || "Large");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('reviews');

  if (!product) return <div className="p-20 text-center">Product not found</div>;

  const handleAddToCart = () => {
    dispatch(addToCart({
      ...product,
      quantity,
      selectedColor,
      selectedSize
    }));
  };

  const recommended = PRODUCTS.filter(p => p.id !== product.id).slice(0, 4);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-sm text-gray-500 mb-6 flex items-center gap-2">
        <span>{t.product.bread.home}</span> &gt; <span>{t.product.bread.shop}</span> &gt; <span>{t.product.bread.men}</span> &gt; <span className="text-black font-medium">{t.product.bread.tshirts}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mb-16">
        <div className="flex flex-col-reverse md:flex-row gap-4">
            <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-visible">
                {[product.image, product.image, product.image].map((img, i) => (
                    <div key={i} className="min-w-[100px] w-[100px] h-[100px] md:w-[150px] md:h-[150px] bg-gray-100 rounded-[20px] overflow-hidden border border-transparent hover:border-black cursor-pointer">
                        <img src={img} className="w-full h-full object-cover" alt="Thumbnail" />
                    </div>
                ))}
            </div>
            <div className="flex-1 bg-gray-100 rounded-[20px] overflow-hidden aspect-square">
                 <img src={product.image} className="w-full h-full object-cover" alt="Main" />
            </div>
        </div>

        <div className="flex flex-col gap-6">
            <div>
                <h1 className="font-display text-3xl md:text-5xl uppercase mb-3">{product.name}</h1>
                <div className="flex items-center gap-2 mb-3">
                     <Rating rating={product.rating} showText={false} />
                     <span className="text-sm">{product.rating}/5</span>
                </div>
                <div className="flex items-center gap-3">
                    <span className="font-bold text-3xl">{formatCurrency(product.price)}</span>
                    {product.originalPrice && (
                        <>
                            <span className="font-bold text-3xl text-gray-300 line-through">{formatCurrency(product.originalPrice)}</span>
                            <span className="bg-red-100 text-red-500 px-3 py-1 rounded-full text-sm font-medium">
                                -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                            </span>
                        </>
                    )}
                </div>
            </div>

            <p className="text-gray-500 leading-relaxed text-sm md:text-base">
                {product.description}
            </p>

            <div className="h-[1px] bg-gray-200 w-full" />

            <div>
                <p className="text-gray-500 mb-3 text-sm">{t.product.selectColors}</p>
                <div className="flex gap-3">
                    {product.colors?.map(color => (
                        <button 
                            key={color} 
                            onClick={() => setSelectedColor(color)}
                            className="w-9 h-9 rounded-full flex items-center justify-center border border-gray-200 transition"
                            style={{ backgroundColor: color }}
                        >
                            {selectedColor === color && <Check size={16} color={color === '#FFFFFF' ? 'black' : 'white'} />}
                        </button>
                    ))}
                </div>
            </div>

            <div className="h-[1px] bg-gray-200 w-full" />

            <div>
                <p className="text-gray-500 mb-3 text-sm">{t.product.chooseSize}</p>
                <div className="flex flex-wrap gap-3">
                    {product.sizes?.map(size => (
                        <button
                            key={size}
                            onClick={() => setSelectedSize(size)}
                            className={cn(
                                "px-6 py-3 rounded-full text-sm font-medium transition bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-black",
                                selectedSize === size && "bg-black text-white hover:bg-black hover:text-white"
                            )}
                        >
                            {size}
                        </button>
                    ))}
                </div>
            </div>

            <div className="h-[1px] bg-gray-200 w-full" />

            <div className="flex gap-4">
                <div className="bg-gray-100 rounded-full flex items-center px-4 py-3 gap-6">
                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="hover:text-black text-gray-600"><Minus size={20} /></button>
                    <span className="font-medium w-4 text-center">{quantity}</span>
                    <button onClick={() => setQuantity(quantity + 1)} className="hover:text-black text-gray-600"><Plus size={20} /></button>
                </div>
                <Button className="flex-1" onClick={handleAddToCart}>{t.common.addToCart}</Button>
            </div>
        </div>
      </div>

      <div className="mb-20">
          <div className="flex justify-between border-b border-gray-200 mb-8">
             {[t.product.tabs.details, t.product.tabs.reviews, t.product.tabs.faq].map(tab => (
                 <button 
                    key={tab}
                    onClick={() => setActiveTab(tab.toLowerCase().includes('rating') || tab.includes('Reyting') ? 'reviews' : tab)}
                    className={cn(
                        "flex-1 pb-4 text-center font-medium text-gray-500 relative",
                        (activeTab === 'reviews' && (tab.includes('Rating') || tab.includes('Reyting'))) && "text-black font-bold after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-black"
                    )}
                 >
                    {tab}
                 </button>
             ))}
          </div>
          
          <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-xl md:text-2xl">{t.product.reviews} <span className="text-gray-400 text-base font-normal">(451)</span></h3>
              <div className="flex gap-2">
                 <Button variant="ghost" className="hidden md:flex bg-gray-100 rounded-full px-4 h-10 w-10 p-0 items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M21 21L15 15M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                 </Button>
                 <Button className="h-10 text-sm px-6">{t.product.writeReview}</Button>
              </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {REVIEWS.map(review => (
                  <div key={review.id} className="border border-gray-200 rounded-[20px] p-6 md:p-8">
                       <div className="flex justify-between items-start mb-3">
                           <Rating rating={review.rating} showText={false} />
                           <span className="text-gray-400 font-bold text-xl tracking-widest">...</span>
                       </div>
                       <h4 className="font-bold text-lg mb-2 flex items-center gap-1">
                           {review.name} <div className="bg-green-600 rounded-full p-[2px]"><Check size={8} color="white" strokeWidth={4}/></div>
                       </h4>
                       <p className="text-gray-500 text-sm leading-relaxed mb-4">"{review.text}"</p>
                       <p className="text-gray-400 text-sm font-medium">{t.product.postedOn} {review.date}</p>
                  </div>
              ))}
          </div>
          <div className="flex justify-center mt-8">
              <Button variant="outline" className="px-10">{t.product.loadMore}</Button>
          </div>
      </div>

      <section>
          <h2 className="font-display text-3xl md:text-5xl text-center mb-12 uppercase">{t.product.youMightLike}</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
                {recommended.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
          </div>
      </section>
    </div>
  );
};

export default ProductDetail;