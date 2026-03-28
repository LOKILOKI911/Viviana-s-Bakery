/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Clock, 
  MapPin, 
  Phone, 
  Instagram, 
  Facebook, 
  ChevronRight, 
  Star, 
  Send, 
  CheckCircle2,
  X,
  Menu as MenuIcon,
  ShoppingBasket,
  Plus,
  Minus,
  Trash2,
  ShoppingBag
} from "lucide-react";

interface MenuItem {
  name: string;
  price: string;
  description: string;
}

interface CartItem extends MenuItem {
  quantity: number;
}

const MENU_DATA: Record<string, MenuItem[]> = {
  Cakes: [
    { name: "Classic Vanilla Bean", price: "$45.00", description: "Madagascar vanilla sponge with silky buttercream." },
    { name: "Chocolate Decadence", price: "$52.00", description: "Rich 70% dark chocolate ganache and moist cocoa layers." },
    { name: "Red Velvet", price: "$48.00", description: "Velvety cocoa sponge with tangy cream cheese frosting." },
    { name: "Spiced Carrot Cake", price: "$42.00", description: "Walnuts, raisins, and a hint of cinnamon." },
  ],
  Cupcakes: [
    { name: "Salted Caramel", price: "$4.50", description: "Vanilla base with a gooey caramel center." },
    { name: "Strawberry Swirl", price: "$4.50", description: "Fresh berry compote swirled into light sponge." },
    { name: "Double Choc", price: "$4.75", description: "Chocolate sponge with chocolate chunks." },
    { name: "Lemon Zest", price: "$4.25", description: "Tangy lemon curd filling and citrus frosting." },
  ],
  Pastries: [
    { name: "Butter Croissant", price: "$4.25", description: "Flaky, buttery layers perfected over 3 days." },
    { name: "Pain au Chocolat", price: "$4.75", description: "Double-filled with premium dark chocolate." },
    { name: "Almond Danish", price: "$5.50", description: "Topped with toasted almonds and sweet glaze." },
    { name: "Seasonal Fruit Tart", price: "$6.50", description: "Crème pâtissière topped with local berries." },
  ],
  Breads: [
    { name: "Signature Sourdough", price: "$8.50", description: "Wild yeast starter, 36-hour slow fermentation." },
    { name: "French Baguette", price: "$4.00", description: "Crispy crust with a light, airy interior." },
    { name: "Rosemary Focaccia", price: "$7.50", description: "Infused with fresh herbs and extra virgin olive oil." },
    { name: "Dark Rye", price: "$9.00", description: "Hearty and dense with caraway seeds." },
  ],
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<"home" | "menu">("home");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<"idle" | "success">("idle");
  const [contactStatus, setContactStatus] = useState<"idle" | "success">("idle");
  
  // Cart State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.name === item.name);
      if (existing) {
        return prev.map(i => i.name === item.name ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (name: string) => {
    setCart(prev => prev.filter(i => i.name !== name));
  };

  const updateQuantity = (name: string, delta: number) => {
    setCart(prev => prev.map(i => {
      if (i.name === name) {
        const newQty = Math.max(1, i.quantity + delta);
        return { ...i, quantity: newQty };
      }
      return i;
    }));
  };

  const cartTotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const price = parseFloat(item.price.replace("$", ""));
      return sum + (price * item.quantity);
    }, 0);
  }, [cart]);

  const cartCount = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart]);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterStatus("success");
      setTimeout(() => {
        setNewsletterStatus("idle");
        setNewsletterEmail("");
      }, 3000);
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactStatus("success");
    setTimeout(() => setContactStatus("idle"), 3000);
  };

  return (
    <div className="min-h-screen selection:bg-bakery-light-coral selection:text-white bg-bakery-cream">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-bakery-cream/80 backdrop-blur-md border-b border-bakery-apricot/30">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <button 
            onClick={() => setCurrentPage("home")}
            className="text-3xl font-serif font-bold text-bakery-red tracking-tight hover:opacity-80 transition-opacity"
          >
            Viviana's Bakery
          </button>
          <div className="hidden md:flex space-x-8 font-medium text-sm uppercase tracking-widest text-stone-600">
            <button onClick={() => { setCurrentPage("home"); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-bakery-red transition-colors">Home</button>
            <a href="#about" onClick={() => setCurrentPage("home")} className="hover:text-bakery-red transition-colors">About</a>
            <button onClick={() => setCurrentPage("menu")} className={`hover:text-bakery-red transition-colors ${currentPage === 'menu' ? 'text-bakery-red' : ''}`}>Menu</button>
            <a href="#contact" onClick={() => setCurrentPage("home")} className="hover:text-bakery-red transition-colors">Contact</a>
          </div>
          <button 
            onClick={() => setCurrentPage("menu")}
            className="bg-bakery-red text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-bakery-light-coral transition-all shadow-lg shadow-bakery-red/20"
          >
            Order Online
          </button>
        </div>
      </nav>

      <AnimatePresence mode="wait">
        {currentPage === "home" ? (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Hero Section */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
              <div className="absolute inset-0 z-0">
                <img 
                  src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=2000" 
                  alt="Freshly baked bread" 
                  className="w-full h-full object-cover opacity-40"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-bakery-cream/20 via-transparent to-bakery-cream"></div>
              </div>
              
              <div className="relative z-10 text-center px-6 max-w-4xl">
                <motion.span 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-block text-bakery-red font-serif italic text-xl mb-4"
                >
                  Est. 2012
                </motion.span>
                <motion.h1 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-7xl md:text-9xl font-serif font-bold text-stone-900 leading-tight mb-8"
                >
                  Handcrafted <br />
                  <span className="text-bakery-coral">with Love.</span>
                </motion.h1>
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-lg md:text-xl text-stone-600 max-w-2xl mx-auto mb-10 leading-relaxed"
                >
                  Artisanal breads and delicate pastries baked fresh every morning using traditional methods and the finest local ingredients.
                </motion.p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button onClick={() => setCurrentPage("menu")} className="bg-bakery-red text-white px-10 py-4 rounded-full text-lg font-serif italic hover:bg-bakery-light-coral transition-all shadow-xl shadow-bakery-red/30">
                    View Our Menu
                  </button>
                  <a href="#about" className="text-stone-800 px-10 py-4 rounded-full text-lg font-serif italic border border-bakery-apricot hover:bg-bakery-apricot/10 transition-all">
                    Our Story
                  </a>
                </div>
              </div>
            </section>

            {/* About Us Section */}
            <section id="about" className="py-24 px-6 bg-white">
              <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
                <div className="relative">
                  <div className="aspect-[3/4] rounded-[40px] overflow-hidden shadow-2xl">
                    <img 
                      src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=1000" 
                      alt="Viviana baking" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="absolute -bottom-10 -right-10 bg-bakery-peach p-8 rounded-[30px] shadow-xl max-w-xs hidden lg:block">
                    <p className="font-serif italic text-bakery-red text-lg">
                      "Baking is a conversation between the hands and the heart."
                    </p>
                    <p className="mt-4 text-sm font-bold uppercase tracking-widest text-stone-600">— Viviana Rossi</p>
                  </div>
                </div>
                <div className="space-y-8">
                  <div className="inline-block px-4 py-1 bg-bakery-apricot/20 text-bakery-red rounded-full text-xs font-bold uppercase tracking-widest">
                    Our Story
                  </div>
                  <h2 className="text-5xl md:text-6xl font-serif font-bold text-stone-900 leading-tight">
                    A Legacy of <br /> Flour & Fire
                  </h2>
                  <p className="text-lg text-stone-600 leading-relaxed">
                    Viviana's Bakery began in a sun-drenched kitchen in Tuscany, where Viviana Rossi spent her childhood watching her grandmother transform simple flour and water into golden loaves of art.
                  </p>
                  <p className="text-lg text-stone-600 leading-relaxed">
                    After honing her skills in the prestigious culinary schools of Paris and Florence, Viviana moved to Flour City with a single mission: to share the authentic, slow-fermented heritage of her home. Her passion lies in the ritual—the early mornings, the dusting of flour, and the crackle of a fresh crust.
                  </p>
                  <div className="grid grid-cols-2 gap-8 pt-4">
                    <div className="flex items-start space-x-4">
                      <div className="p-3 bg-bakery-cream rounded-2xl text-bakery-red">
                        <Star size={24} />
                      </div>
                      <div>
                        <h4 className="font-bold text-stone-900">Local Grains</h4>
                        <p className="text-sm text-stone-500">Sourced from family farms.</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <div className="p-3 bg-bakery-cream rounded-2xl text-bakery-red">
                        <Clock size={24} />
                      </div>
                      <div>
                        <h4 className="font-bold text-stone-900">Slow Rise</h4>
                        <p className="text-sm text-stone-500">Up to 72 hour fermentation.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="py-24 px-6 bg-bakery-cream">
              <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-16">
                  <div className="space-y-8">
                    <div className="inline-block px-4 py-1 bg-bakery-apricot/20 text-bakery-red rounded-full text-xs font-bold uppercase tracking-widest">
                      Get in Touch
                    </div>
                    <h2 className="text-5xl md:text-6xl font-serif font-bold text-stone-900 leading-tight">
                      We'd Love to <br /> Hear From You
                    </h2>
                    <p className="text-lg text-stone-600 leading-relaxed max-w-md">
                      Whether you have a question about our ingredients, want to discuss a custom order, or just want to say hello, our doors are always open.
                    </p>
                    <div className="space-y-6 pt-4">
                      <div className="flex items-center space-x-4 text-stone-700">
                        <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-bakery-red shadow-sm">
                          <MapPin size={20} />
                        </div>
                        <span>123 Baker Street, Flour City</span>
                      </div>
                      <div className="flex items-center space-x-4 text-stone-700">
                        <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-bakery-red shadow-sm">
                          <Phone size={20} />
                        </div>
                        <span>+91 84850 98722</span>
                      </div>
                      <div className="flex items-center space-x-4 text-stone-700">
                        <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-bakery-red shadow-sm">
                          <Clock size={20} />
                        </div>
                        <span>Tue - Sun: 7am - 4pm</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-10 rounded-[40px] shadow-xl border border-bakery-apricot/20">
                    {contactStatus === "success" ? (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12"
                      >
                        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                          <CheckCircle2 size={40} />
                        </div>
                        <h3 className="text-2xl font-serif font-bold text-stone-900">Message Sent!</h3>
                        <p className="text-stone-500">Thank you for reaching out. We'll get back to you shortly.</p>
                      </motion.div>
                    ) : (
                      <form onSubmit={handleContactSubmit} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-stone-500 ml-2">Name</label>
                            <input required type="text" placeholder="Your Name" className="w-full bg-bakery-cream/50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-bakery-coral outline-none transition-all" />
                          </div>
                          <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-stone-500 ml-2">Email</label>
                            <input required type="email" placeholder="Your Email" className="w-full bg-bakery-cream/50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-bakery-coral outline-none transition-all" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-widest text-stone-500 ml-2">Subject</label>
                          <input required type="text" placeholder="How can we help?" className="w-full bg-bakery-cream/50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-bakery-coral outline-none transition-all" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-widest text-stone-500 ml-2">Message</label>
                          <textarea required rows={4} placeholder="Your message..." className="w-full bg-bakery-cream/50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-bakery-coral outline-none transition-all resize-none"></textarea>
                        </div>
                        <button type="submit" className="w-full bg-bakery-red text-white py-4 rounded-2xl font-bold uppercase tracking-widest hover:bg-bakery-light-coral transition-all shadow-lg shadow-bakery-red/20 flex items-center justify-center space-x-2">
                          <span>Send Message</span>
                          <Send size={18} />
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              </div>
            </section>
          </motion.div>
        ) : (
          <motion.div
            key="menu"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="pt-32 pb-24 px-6"
          >
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-20 space-y-4">
                <h1 className="text-6xl md:text-8xl font-serif font-bold text-stone-900">Our Menu</h1>
                <p className="text-stone-600 max-w-xl mx-auto text-lg italic">Handcrafted delights, baked fresh daily with the finest seasonal ingredients.</p>
              </div>

              <div className="space-y-24">
                {Object.entries(MENU_DATA).map(([category, items]) => (
                  <div key={category} className="space-y-10">
                    <div className="flex items-center space-x-6">
                      <h2 className="text-4xl font-serif font-bold text-bakery-red">{category}</h2>
                      <div className="h-px bg-bakery-apricot/30 flex-grow"></div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-x-16 gap-y-10">
                      {items.map((item, idx) => (
                        <div key={idx} className="group cursor-default">
                          <div className="flex justify-between items-baseline mb-2">
                            <h3 className="text-xl font-serif font-bold text-stone-900 group-hover:text-bakery-coral transition-colors">{item.name}</h3>
                            <div className="flex-grow border-b border-dotted border-stone-300 mx-4 mb-1"></div>
                            <span className="text-bakery-red font-serif font-bold text-lg">{item.price}</span>
                          </div>
                          <div className="flex justify-between items-end">
                            <p className="text-stone-500 text-sm italic max-w-[70%]">{item.description}</p>
                            <button 
                              onClick={() => addToCart(item)}
                              className="bg-bakery-peach/30 text-bakery-red p-2 rounded-full hover:bg-bakery-red hover:text-white transition-all"
                            >
                              <Plus size={16} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-24 p-12 bg-white rounded-[40px] text-center border border-bakery-apricot/20 shadow-xl">
                <h3 className="text-3xl font-serif font-bold text-stone-900 mb-4">Custom Orders</h3>
                <p className="text-stone-600 mb-8 max-w-lg mx-auto">Planning a special event? We create bespoke cakes and pastry platters tailored to your celebration.</p>
                <button 
                  onClick={() => { setCurrentPage("home"); setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 100); }}
                  className="bg-bakery-coral text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-bakery-salmon transition-all"
                >
                  Inquire Now
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-stone-900 text-white py-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-16">
          <div className="md:col-span-2 space-y-8">
            <div className="text-4xl font-serif font-bold text-bakery-coral">Viviana's Bakery</div>
            <p className="text-stone-400 max-w-sm leading-relaxed">
              Bringing the authentic taste of artisanal baking to your table. Every loaf tells a story of tradition, quality, and passion.
            </p>
            <div className="flex space-x-6">
              <Instagram className="hover:text-bakery-coral transition-colors cursor-pointer" />
              <Facebook className="hover:text-bakery-coral transition-colors cursor-pointer" />
            </div>
          </div>
          
          <div className="space-y-6">
            <h4 className="font-serif text-xl font-bold">Visit Us</h4>
            <ul className="space-y-4 text-stone-400 text-sm">
              <li className="flex items-center"><MapPin size={16} className="mr-3 text-bakery-coral" /> 123 Baker Street, Flour City</li>
              <li className="flex items-center"><Phone size={16} className="mr-3 text-bakery-coral" /> +91 84850 98722</li>
              <li className="flex items-center"><Clock size={16} className="mr-3 text-bakery-coral" /> Tue - Sun: 7am - 4pm</li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-serif text-xl font-bold">Newsletter</h4>
            <p className="text-stone-400 text-sm">Join our list for fresh bakes and special events.</p>
            {newsletterStatus === "success" ? (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center space-x-2 text-bakery-coral font-bold"
              >
                <CheckCircle2 size={20} />
                <span>You're on the list!</span>
              </motion.div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex">
                <input 
                  required
                  type="email" 
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Email address" 
                  className="bg-stone-800 border-none rounded-l-full px-4 py-3 text-sm w-full focus:ring-1 focus:ring-bakery-coral outline-none"
                />
                <button type="submit" className="bg-bakery-red px-6 py-3 rounded-r-full hover:bg-bakery-light-coral transition-colors">
                  <ChevronRight size={20} />
                </button>
              </form>
            )}
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-stone-500 uppercase tracking-widest">
          <p>© 2026 Viviana's Bakery. All rights reserved.</p>
          <div className="flex space-x-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>

      {/* Floating Cart Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsCartOpen(true)}
        className="fixed bottom-8 right-8 z-50 bg-bakery-red text-white px-6 py-3 rounded-full font-bold uppercase tracking-widest shadow-2xl shadow-bakery-red/40 flex items-center space-x-2 group"
      >
        <ShoppingBasket size={20} className="group-hover:rotate-12 transition-transform" />
        <span>Cart</span>
        {cartCount > 0 && (
          <span className="bg-white text-bakery-red w-5 h-5 rounded-full text-[10px] flex items-center justify-center ml-1">
            {cartCount}
          </span>
        )}
      </motion.button>

      {/* Cart Sidebar */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-stone-900/40 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-bakery-cream z-[70] shadow-2xl flex flex-col"
            >
              <div className="p-8 border-b border-bakery-apricot/30 flex items-center justify-between bg-white">
                <div className="flex items-center space-x-3">
                  <ShoppingBag className="text-bakery-red" />
                  <h2 className="text-2xl font-serif font-bold text-stone-900">Your Basket</h2>
                </div>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 hover:bg-bakery-cream rounded-full transition-colors"
                >
                  <X size={24} className="text-stone-400" />
                </button>
              </div>

              <div className="flex-grow overflow-y-auto p-8 space-y-6">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-50">
                    <ShoppingBasket size={64} className="text-stone-300" />
                    <p className="font-serif italic text-xl">Your basket is empty</p>
                    <button 
                      onClick={() => { setIsCartOpen(false); setCurrentPage("menu"); }}
                      className="text-bakery-red font-bold uppercase tracking-widest text-sm border-b border-bakery-red"
                    >
                      Browse Menu
                    </button>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.name} className="flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-bakery-apricot/10">
                      <div className="space-y-1">
                        <h4 className="font-serif font-bold text-stone-900">{item.name}</h4>
                        <p className="text-bakery-red font-bold text-sm">{item.price}</p>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center bg-bakery-cream rounded-full px-2 py-1">
                          <button onClick={() => updateQuantity(item.name, -1)} className="p-1 hover:text-bakery-red"><Minus size={14} /></button>
                          <span className="w-8 text-center font-bold text-sm">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.name, 1)} className="p-1 hover:text-bakery-red"><Plus size={14} /></button>
                        </div>
                        <button onClick={() => removeFromCart(item.name)} className="text-stone-300 hover:text-red-500 transition-colors">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-8 bg-white border-t border-bakery-apricot/30 space-y-6">
                  <div className="flex justify-between items-center">
                    <span className="text-stone-500 font-medium">Subtotal</span>
                    <span className="text-2xl font-serif font-bold text-stone-900">${cartTotal.toFixed(2)}</span>
                  </div>
                  <button className="w-full bg-bakery-red text-white py-4 rounded-2xl font-bold uppercase tracking-widest hover:bg-bakery-light-coral transition-all shadow-xl shadow-bakery-red/20">
                    Checkout Now
                  </button>
                  <p className="text-center text-xs text-stone-400 italic">Taxes and shipping calculated at checkout</p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

