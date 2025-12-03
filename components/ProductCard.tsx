import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Product } from '../types';
import { addToCart } from '../store/cartSlice';
import { RootState } from '../store/store';
import Rating from './ui/Rating';
import { formatCurrency, cn } from '../lib/utils';
import Button from './ui/Button';
import { Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const { t } = useLanguage();

  const defaultColor = product.colors?.[0] || 'Default';
  const defaultSize = product.sizes?.[0] || 'Default';
  
  const isAdded = cartItems.some(item => 
    item.id === product.id && 
    item.selectedColor === defaultColor && 
    item.selectedSize === defaultSize
  );

  const discountPercentage = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    dispatch(addToCart({
      ...product,
      quantity: 1,
      selectedColor: defaultColor,
      selectedSize: defaultSize,
    }));
  };

  return (
    <div className="flex flex-col h-full">
      <Link to={`/product/${product.id}`} className="group cursor-pointer block flex-1">
        <div className="bg-gray-100 rounded-[20px] mb-4 overflow-hidden aspect-square relative">
            <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300" 
            />
        </div>
        <h3 className="font-bold text-base md:text-lg mb-1 truncate">{product.name}</h3>
        <div className="mb-2">
            <Rating rating={product.rating} />
        </div>
        <div className="flex items-center gap-2 mb-3">
            <span className="font-bold text-xl">{formatCurrency(product.price)}</span>
            {product.originalPrice && (
            <>
                <span className="text-gray-400 line-through font-bold text-xl">{formatCurrency(product.originalPrice)}</span>
                <span className="text-red-500 bg-red-50 text-xs px-2 py-1 rounded-full font-medium">-{discountPercentage}%</span>
            </>
            )}
        </div>
      </Link>
      <Button 
        onClick={handleAddToCart}
        variant={isAdded ? "primary" : "outline"}
        fullWidth
        className={cn(
            "rounded-xl py-2 text-sm mt-auto border-black/10 transition-all duration-200", 
            !isAdded && "hover:bg-black hover:text-white")}>
        {isAdded ? (
            <span className="flex items-center gap-2">
                <Check size={16} /> {t.common.saved}
            </span>
        ) : (t.common.addToCart)}
      </Button>
    </div>
  );
};

export default ProductCard;