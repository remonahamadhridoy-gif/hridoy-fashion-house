// Edit this array to add, remove, or update products.
const products = [
  { id: 1, name: 'Essential T-Shirt', category: 'T-Shirts', price: 350, badge: 'Best seller', image: 'images/product-1.svg', description: 'A soft, comfortable everyday T-shirt made for effortless styling. Its clean look works with jeans, trousers, or layered under a shirt. Available in Black and White, sizes M, L, and XL.', sizes: ['M', 'L', 'XL'], colors: ['Black', 'White'], stock: 50 },
  { id: 2, name: 'Classic Oxford Shirt', category: 'Shirts', price: 1250, badge: 'New', image: 'images/product-2.svg', description: 'A versatile button-down shirt made for easy weekday and weekend styling.' },
  { id: 3, name: 'Everyday Ribbed Top', category: 'Tops', price: 750, badge: 'Popular', image: 'images/product-3.svg', description: 'A flattering ribbed top that pairs effortlessly with denim or tailored trousers.' },
  { id: 4, name: 'Monochrome Midi Dress', category: 'Dresses', price: 1450, badge: 'New', image: 'images/product-4.svg', description: 'A simple, confident silhouette for dinners, events, and everyday occasions.' },
  { id: 5, name: 'Modern Kurti', category: 'Ethnic wear', price: 1100, badge: 'Limited', image: 'images/product-5.svg', description: 'A contemporary kurti with a clean monochrome print and comfortable cut.' },
  { id: 6, name: 'Relaxed Straight Jeans', category: 'Bottoms', price: 1500, badge: 'Best seller', image: 'images/product-6.svg', description: 'A comfortable straight-leg fit with the versatility your wardrobe needs.' },
  { id: 7, name: 'Minimal Cargo Trouser', category: 'Bottoms', price: 1350, badge: 'New', image: 'images/product-7.svg', description: 'Utility-inspired trousers with a polished, minimal profile.' },
  { id: 8, name: 'Daily Layering Shirt', category: 'Shirts', price: 950, badge: 'Popular', image: 'images/product-8.svg', description: 'A lightweight layering piece to bring texture and structure to any look.' }
];

function formatPrice(amount) { return `৳${amount.toLocaleString('en-BD')}`; }
