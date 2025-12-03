export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  category: 'new' | 'top' | 'casual' | 'formal' | 'party' | 'gym';
  description?: string;
  colors?: string[];
  sizes?: string[];
}

export interface CartItem extends Product {
  quantity: number;
  selectedColor: string;
  selectedSize: string;
}

export interface CartState {
  items: CartItem[];
}

export interface Testimonial {
  id: number;
  name: string;
  rating: number;
  text: string;
}