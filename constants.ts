import { Product, Testimonial } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "T-shirt with Tape Details",
    price: 120,
    rating: 4.5,
    reviews: 55,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop",
    category: "new",
    colors: ["#000000", "#334455", "#883322"],
    sizes: ["Small", "Medium", "Large", "X-Large"],
    description: "A comfortable, modern t-shirt featuring distinct tape details. Perfect for casual outings and street style looks."
  },
  {
    id: 2,
    name: "Skinny Fit Jeans",
    price: 240,
    originalPrice: 260,
    rating: 3.5,
    reviews: 12,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800&auto=format&fit=crop",
    category: "new",
    colors: ["#223355", "#000000"],
    sizes: ["30", "32", "34", "36"],
    description: "Classic skinny fit jeans that offer both style and comfort. Made from durable denim with a slight stretch."
  },
  {
    id: 3,
    name: "Checkered Shirt",
    price: 180,
    rating: 4.5,
    reviews: 55,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=800&auto=format&fit=crop",
    category: "new",
    colors: ["#550000", "#000055"],
    sizes: ["Medium", "Large", "X-Large"],
    description: "Timeless checkered pattern shirt. Great for layering or wearing on its own for a smart-casual appearance."
  },
  {
    id: 4,
    name: "Sleeve Striped T-shirt",
    price: 130,
    originalPrice: 160,
    rating: 4.5,
    reviews: 88,
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=800&auto=format&fit=crop",
    category: "new",
    colors: ["#DD5500", "#FFFFFF"],
    sizes: ["Small", "Medium", "Large"],
    description: "Sporty vibe with sleeve stripes. Soft cotton fabric ensures all-day comfort."
  },
  {
    id: 5,
    name: "Vertical Striped Shirt",
    price: 212,
    originalPrice: 232,
    rating: 5.0,
    reviews: 15,
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?q=80&w=800&auto=format&fit=crop",
    category: "top",
    colors: ["#336633", "#FFFFFF"],
    sizes: ["Medium", "Large", "X-Large"],
    description: "Elegant vertical stripes that elongate your profile. Suitable for office wear or dinner dates."
  },
  {
    id: 6,
    name: "Courage Graphic T-shirt",
    price: 145,
    rating: 4.0,
    reviews: 21,
    image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?q=80&w=800&auto=format&fit=crop",
    category: "top",
    colors: ["#DD7733", "#000000"],
    sizes: ["Small", "Medium", "Large"],
    description: "Bold graphic tee to express yourself. High-quality print that withstands washing."
  },
  {
    id: 7,
    name: "Loose Fit Bermuda Shorts",
    price: 80,
    rating: 3.0,
    reviews: 44,
    image: "https://images.unsplash.com/photo-1565084888279-aca607ecce0c?q=80&w=800&auto=format&fit=crop",
    category: "top",
    colors: ["#446688", "#222222"],
    sizes: ["30", "32", "34"],
    description: "Relaxed fit shorts for the summer heat. Breathable fabric and plenty of pockets."
  },
  {
    id: 8,
    name: "Faded Skinny Jeans",
    price: 210,
    rating: 4.5,
    reviews: 67,
    image: "https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?q=80&w=800&auto=format&fit=crop",
    category: "top",
    colors: ["#333333", "#111111"],
    sizes: ["30", "32", "34", "36"],
    description: "Edgy faded look for a rock-n-roll aesthetic. Stretchy and comfortable."
  },
  {
    id: 9,
    name: "One Life Graphic T-shirt",
    price: 260,
    originalPrice: 300,
    rating: 4.5,
    reviews: 104,
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=800&auto=format&fit=crop",
    category: "new",
    colors: ["#4B5320", "#1A2421", "#2C3E50"],
    sizes: ["Small", "Medium", "Large", "X-Large"],
    description: "This graphic t-shirt is perfect for any occasion. Crafted from a soft and breathable fabric, it offers superior comfort and style."
  }
];

export const REVIEWS = [
  { id: 1, name: "Samantha D.", rating: 4.5, text: "I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable. As a fellow designer, I appreciate the attention to detail. It's become my favorite go-to shirt.", date: "August 14, 2023" },
  { id: 2, name: "Alex M.", rating: 5, text: "The t-shirt exceeded my expectations! The colors are vibrant and the print quality is top-notch. Being a UI/UX designer myself, I'm quite picky about aesthetics, and this t-shirt definitely gets a thumbs up from me.", date: "August 15, 2023" },
  { id: 3, name: "Ethan R.", rating: 4, text: "This t-shirt is a must-have for anyone who appreciates good design. The minimalistic yet stylish pattern caught my eye, and the fit is perfect. I can see the designer's touch in every aspect of this shirt.", date: "August 16, 2023" },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Sarah M.",
    rating: 5,
    text: "I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations."
  },
  {
    id: 2,
    name: "Alex K.",
    rating: 5,
    text: "Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions."
  },
  {
    id: 3,
    name: "James L.",
    rating: 5,
    text: "As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends."
  },
  {
    id: 4,
    name: "Mooen",
    rating: 4.5,
    text: "I was hesitant about ordering online, but Shop.co made the process seamless. The fit guides are accurate, and the delivery was incredibly fast. I'll definitely be shopping here again!"
  },
  {
    id: 5,
    name: "Michael B.",
    rating: 5,
    text: "The quality of the fabric is outstanding. I've washed my t-shirts multiple times and they still look brand new. Highly recommended for anyone looking for durable and stylish clothing."
  }
];