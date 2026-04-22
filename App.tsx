/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { onAuthStateChanged, User } from "firebase/auth";
import { auth } from "./lib/firebase";
import { INITIAL_PRODUCTS } from "./constants";
import { Product, CartItem } from "./types";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductCard from "./components/ProductCard";
import CartDrawer from "./components/CartDrawer";
import ProductModal from "./components/ProductModal";
import CheckoutModal from "./components/CheckoutModal";
import WishlistDrawer from "./components/WishlistDrawer";
import AdminPanel from "./components/AdminPanel";
import { motion } from "motion/react";
import { db } from "./lib/firebase";
import { collection, query, onSnapshot, orderBy } from "firebase/firestore";
import { Settings } from "lucide-react";

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem("elegant_cart");
    return saved ? JSON.parse(saved) : [];
  });
  const [wishlist, setWishlist] = useState<Product[]>(() => {
    const saved = localStorage.getItem("elegant_wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    localStorage.setItem("elegant_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("elegant_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    const q = query(collection(db, "products"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedProducts = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Product[];
      
      if (fetchedProducts.length > 0) {
        setProducts(fetchedProducts);
      }
    });

    return () => unsubscribe();
  }, []);

  const addToCart = (product: Product, size: string = "M") => {
    setCart(prev => {
      const existing = prev.find(item => item.productId === product.id && item.size === size);
      if (existing) {
        return prev.map(item => 
          item.productId === product.id && item.size === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, {
        id: Math.random().toString(36).substr(2, 9),
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        size: size,
        imageUrl: product.imageUrl
      }];
    });
    setIsCartOpen(true);
  };

  const openQuickView = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const toggleWishlist = (product: Product) => {
    setWishlist(prev => {
      const exists = prev.find(p => p.id === product.id);
      if (exists) return prev.filter(p => p.id !== product.id);
      return [...prev, product];
    });
  };

  const moveToCart = (product: Product) => {
    addToCart(product);
    setWishlist(prev => prev.filter(p => p.id !== product.id));
  };

  const openCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderComplete = () => {
    setCart([]);
    setIsCheckoutOpen(false);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const cartTotalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen">
      <Navbar 
        user={user} 
        onCartClick={() => setIsCartOpen(true)} 
        cartCount={cartTotalItems} 
        onWishlistClick={() => setIsWishlistOpen(true)}
        wishlistCount={wishlist.length}
      />
      
      <main>
        <Hero />

        {/* Collection Section */}
        <section id="products" className="max-w-7xl mx-auto px-6 py-24">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
            <div className="max-w-xl">
              <span className="text-[10px] text-neutral-400 uppercase tracking-[0.4em] mb-4 block">
                مجموعتنا الجديدة
              </span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold leading-tight uppercase">
                Seens store <br className="hidden md:block" /> اختيارك للأمانة والأناقة
              </h2>
            </div>
            
            <div className="flex items-center gap-4">
              {user?.email === "georgesedkyy@gmail.com" && (
                <button 
                  onClick={() => setIsAdminPanelOpen(true)}
                  className="p-3 bg-red-50 text-red-600 rounded-full hover:bg-red-100 transition-all flex items-center gap-2 text-xs font-bold uppercase tracking-widest border border-red-100"
                >
                  <Settings size={18} />
                  لوحة التحكم
                </button>
              )}
              <div className="flex gap-4 text-xs font-bold uppercase tracking-widest">
                <button className="bg-neutral-900 text-white px-6 py-3 rounded-full">الكل</button>
                <button className="text-neutral-400 hover:text-neutral-900 transition-colors px-6 py-3">نساء</button>
                <button className="text-neutral-400 hover:text-neutral-900 transition-colors px-6 py-3">رجال</button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 sm:gap-x-8 sm:gap-y-16">
            {products.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={(p) => addToCart(p)} 
                onOpenQuickView={openQuickView}
                isInWishlist={wishlist.some(p => p.id === product.id)}
                onToggleWishlist={toggleWishlist}
              />
            ))}
          </div>
        </section>

        {/* About Branding Message */}
        <section className="bg-neutral-900 text-white py-32">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h3 className="text-3xl md:text-5xl font-serif font-italic italic">
                "الأزياء لا تتعلق بالأسماء فقط، بل بالثقة التي تمنحها لنفسك"
              </h3>
              <div className="w-24 h-[1px] bg-white/20 mx-auto"></div>
              <p className="text-lg text-neutral-400 leading-relaxed font-light">
                نحن في أناقة نؤمن بأن كل قطعة ملابس هي استثمار في هويتك. 
                تصميماتنا تجمع بين الجودة الإيطالية والروح العصرية لنقدم لك تجربة فريدة.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-white border-t border-neutral-100 py-12">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-2xl font-serif font-bold tracking-widest text-neutral-900 uppercase">
              Seens store
            </div>
            <div className="flex gap-8 text-xs font-bold text-neutral-400 uppercase tracking-widest">
              <a href="#" className="hover:text-black">الخصوصية</a>
              <a href="#" className="hover:text-black">الشروط</a>
              <a href="#" className="hover:text-black">طرق الدفع</a>
            </div>
            <div className="text-xs text-neutral-400">
              © 2026 Seens store. جميع الحقوق محفوظة.
            </div>
          </div>
        </footer>
      </main>

      <ProductModal 
        product={selectedProduct} 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onAddToCart={addToCart}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        items={wishlist}
        onRemove={(id) => setWishlist(prev => prev.filter(p => p.id !== id))}
        onMoveToCart={moveToCart}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cart}
        total={cartTotalPrice}
        onOrderComplete={handleOrderComplete}
      />

      <AdminPanel 
        isOpen={isAdminPanelOpen}
        onClose={() => setIsAdminPanelOpen(false)}
        onProductAdded={() => {}} // Snapshot will handle it
      />

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart}
        onRemove={removeFromCart}
        onUpdateQty={updateQuantity}
        onCheckout={openCheckout}
      />
    </div>
  );
}

