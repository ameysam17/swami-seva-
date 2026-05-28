import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CartItem, ProductItem } from "../types";
import { Plus, Minus, ShoppingBag, Heart, Coffee, ShieldCheck, Sparkles } from "lucide-react";

interface DonationStoreProps {
  cart: CartItem[];
  onAddToCart: (item: ProductItem) => void;
  onRemoveFromCart: (item: ProductItem) => void;
  onUpdateQuantity: (item: ProductItem, qty: number) => void;
  onClearCart: () => void;
  onOpenConsultBot: () => void;
}

export default function DonationStore({
  cart,
  onAddToCart,
  onRemoveFromCart,
  onUpdateQuantity,
  onClearCart,
  onOpenConsultBot
}: DonationStoreProps) {
  const [activeTab, setActiveTab] = useState<"cow" | "meal" | "product">("cow");

  // Comprehensive Catalog based on the spec
  const catalog: ProductItem[] = [
    {
      id: "cow-fodder",
      name: "Sponsor Cow Organic Green Fodder",
      category: "cow",
      price: 1200,
      unit: "Month per Cow",
      description: "Provides fresh, nutritious organic green grass, dry straw, and healthy grain supplements for 1 rescued cow.",
      image: "https://images.unsplash.com/photo-1546272989-40c929af9c5a?auto=format&fit=crop&q=80&w=400",
      icon: "🐮",
    },
    {
      id: "cow-holistic",
      name: "Holistic Cow Care & Medicals",
      category: "cow",
      price: 5000,
      unit: "Month per Cow",
      description: "Supports comprehensive diagnostic scans, specialized veterinary doctors, organic medicines, and dedicated shelter maintenance.",
      image: "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&q=80&w=400",
      icon: "🩺",
    },
    {
      id: "meal-50",
      name: "Sponsor 50 Free Satvik Meals",
      category: "meal",
      price: 2500,
      unit: "50 Patients Servings",
      description: "Feeds 50 critical ward patients and their waiting families with warm, nutritious, low-oil, organic ayurvedic satvik meals.",
      image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&q=80&w=400",
      icon: "🍲",
    },
    {
      id: "meal-100",
      name: "Sponsor 100 Free Satvik Meals",
      category: "meal",
      price: 5000,
      unit: "100 Patients Servings",
      description: "Provides absolute food security inside hospital recovery lines, delivering 100 nutrient-rich fresh hot cooked meal packs.",
      image: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&q=80&w=400",
      icon: "🍱",
    },
    {
      id: "ghee-a2",
      name: "Pure Vedic A2 Cow Ghee (Bilona)",
      category: "product",
      price: 1100,
      unit: "500ml Glass Jar",
      description: "Traditionally hand-churned (Bilona) using whole milk curds from organic grass-fed native cows. Nutritious, pure, with sublime golden texture.",
      image: "https://images.unsplash.com/photo-1589135013063-4414f6b6eb6f?auto=format&fit=crop&q=80&w=400",
      icon: "🏺",
    },
    {
      id: "incense-dhoop",
      name: "Cow-Dung Organic Incense Sticks",
      category: "product",
      price: 150,
      unit: "Box of 40 Sticks",
      description: "Charcoal-free sacred dhoop sticks made from dried whole-cow dung, dynamic organic herbs, and natural lavender/sandalwood oils.",
      image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&q=80&w=400",
      icon: "🕯️",
    },
    {
      id: "bio-compost",
      name: "Premium Bio-Organic Cow Compost",
      category: "product",
      price: 350,
      unit: "5kg Sack",
      description: "Perfect natural nutrition for domestic kitchen gardeners. Micro-nutrient rich, matured natural compost made from dry shelter leaves & manure.",
      image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=400",
      icon: "🌿",
    },
  ];

  const filteredCatalog = catalog.filter((item) => item.category === activeTab);

  const cartTotalVal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const cartTotalQty = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Compute social impact values based on quantities
  const cowsSupported = cart
    .filter((c) => c.product.category === "cow")
    .reduce((sum, item) => sum + item.quantity * (item.product.id === "cow-holistic" ? 1.5 : 1), 0);

  const mealsFunded = cart
    .filter((c) => c.product.category === "meal")
    .reduce((sum, item) => sum + item.quantity * (item.product.id === "meal-100" ? 100 : 50), 0);

  const ecoSupportValue = cart
    .filter((c) => c.product.category === "product")
    .reduce((sum, item) => sum + item.quantity * 5, 0); // 5kg bio compost equivalent or general eco-index

  // Perfect prefilled WhatsApp message generator
  const handleWhatsAppRedirect = () => {
    if (cart.length === 0) return;
    
    let message = `*✨ Namaste Swami Seva Support,*\n\nI would love to contribute to the noble mission! Below is my calculated selection / order:\n\n`;
    
    cart.forEach((item, index) => {
      const lineCost = item.product.price * item.quantity;
      message += `*${index + 1}. ${item.product.name}*\n`;
      message += `   Qty: ${item.quantity} ${item.product.unit}\n`;
      message += `   Contribution: ₹${lineCost.toLocaleString()}\n\n`;
    });

    message += `--------------------------------\n`;
    message += `*💰 TOTAL CONTRIBUTION VALUE:* ₹${cartTotalVal.toLocaleString()}\n\n`;
    message += `*🌸 Social Impact Estimated:*\n`;
    if (cowsSupported > 0) message += `🐮 Rescued Cows Supported: ${cowsSupported.toFixed(1)} cows\n`;
    if (mealsFunded > 0) message += `🍲 Satvik Hospital Meals: ${mealsFunded} servings\n`;
    if (ecoSupportValue > 0) message += `🌿 Sustainable Circular Supports funded\n`;
    
    message += `\nPlease guide me on completing this seva donation and shipping details if applicable. Deepest gratitude! 🙏`;

    const encodedText = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/919884512000?text=${encodedText}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section id="contribute-store" className="py-16 px-4 md:px-8 max-w-6xl mx-auto relative">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-serif text-brand-brown font-bold tracking-tight">
          Compassionate Giving & Eco Store
        </h2>
        <p className="text-brand-slate-dark/70 text-sm md:text-base max-w-xl mx-auto mt-3">
          Support sacred tasks directly. Securely customize donation levels or purchase pure native cow-derived therapeutic ecosystem products.
        </p>
      </div>

      {/* Segmented Slidding Tab Control */}
      <div className="flex justify-center mb-12">
        <div className="relative flex p-1.5 bg-brand-brown/5 rounded-xl max-w-md w-full border border-brand-brown/10">
          <button
            onClick={() => setActiveTab("cow")}
            className={`flex-1 py-2.5 text-xs md:text-sm font-semibold rounded-lg relative z-10 transition-colors uppercase duration-300 ${
              activeTab === "cow" ? "text-white" : "text-brand-brown/70 hover:text-brand-brown"
            }`}
          >
            {activeTab === "cow" && (
              <motion.div
                layoutId="activeTabIndicator"
                className="absolute inset-0 bg-brand-orange-burnt rounded-lg -z-10"
                transition={{ type: "spring", stiffness: 350, damping: 28 }}
              />
            )}
            🐮 Gau Seva
          </button>
          
          <button
            onClick={() => setActiveTab("meal")}
            className={`flex-1 py-2.5 text-xs md:text-sm font-semibold rounded-lg relative z-10 transition-colors uppercase duration-300 ${
              activeTab === "meal" ? "text-white" : "text-brand-brown/70 hover:text-brand-brown"
            }`}
          >
            {activeTab === "meal" && (
              <motion.div
                layoutId="activeTabIndicator"
                className="absolute inset-0 bg-brand-orange-burnt rounded-lg -z-10"
                transition={{ type: "spring", stiffness: 350, damping: 28 }}
              />
            )}
            🍲 Satvik Meals
          </button>

          <button
            onClick={() => setActiveTab("product")}
            className={`flex-1 py-2.5 text-xs md:text-sm font-semibold rounded-lg relative z-10 transition-colors uppercase duration-300 ${
              activeTab === "product" ? "text-white" : "text-brand-brown/70 hover:text-brand-brown"
            }`}
          >
            {activeTab === "product" && (
              <motion.div
                layoutId="activeTabIndicator"
                className="absolute inset-0 bg-brand-orange-burnt rounded-lg -z-10"
                transition={{ type: "spring", stiffness: 350, damping: 28 }}
              />
            )}
            🌿 Eco Store
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Core Products Grid (Left & Center) */}
        <div className="lg:col-span-2">
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredCatalog.map((product) => {
                const cartQty = cart.find((i) => i.product.id === product.id)?.quantity || 0;

                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.25 }}
                    key={product.id}
                    className="glass-panel hover:shadow-md border border-brand-brown/10 rounded-2xl overflow-hidden flex flex-col h-full group"
                  >
                    {/* Lazy-loaded Visual Banner */}
                    <div className="h-48 overflow-hidden relative">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-lg shadow-sm border border-brand-brown/10">
                        {product.icon}
                      </div>
                      <div className="absolute bottom-3 right-3 bg-brand-brown/85 text-xs font-semibold px-2.5 py-1 text-white rounded-md font-mono backdrop-blur-sm">
                        {product.unit}
                      </div>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="text-lg font-bold text-brand-brown mb-2 leading-snug">
                          {product.name}
                        </h4>
                        <p className="text-xs text-brand-slate-dark/70 line-clamp-3 leading-relaxed mb-4">
                          {product.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-brand-brown/5">
                        <span className="font-mono text-lg font-bold text-brand-orange-burnt">
                          ₹{product.price.toLocaleString()}
                        </span>

                        {cartQty > 0 ? (
                          <div className="flex items-center bg-brand-orange-burnt text-white rounded-md overflow-hidden">
                            <button
                              onClick={() => {
                                onUpdateQuantity(product, cartQty - 1);
                              }}
                              className="p-2 hover:bg-brand-orange-burnt/85 leading-none cursor-pointer text-xs font-semibold active:scale-90 transition-transform"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-3 font-mono text-sm font-semibold select-none">
                              {cartQty}
                            </span>
                            <button
                              onClick={() => {
                                onUpdateQuantity(product, cartQty + 1);
                              }}
                              className="p-2 hover:bg-brand-orange-burnt/85 leading-none cursor-pointer text-xs font-semibold active:scale-90 transition-transform"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => onAddToCart(product)}
                            className="text-xs font-bold leading-none py-2 px-4 rounded-md border-2 border-brand-orange-burnt text-brand-orange-burnt hover:bg-brand-orange-burnt hover:text-white transition-all duration-200 cursor-pointer flex items-center gap-1 hover:shadow-xs active:scale-95"
                          >
                            <ShoppingBag className="w-3.5 h-3.5" />
                            Select contribution
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Real-time Impact Planner (Right column) */}
        <div id="planner-card" className="w-full">
          <div className="glass-panel border-2 border-brand-orange-burnt/20 p-6 rounded-2xl lg:sticky lg:top-24 shadow-sm">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-brand-brown/10">
              <span className="font-serif font-bold text-xl text-brand-brown flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-brand-orange-burnt" />
                Seva Cart
              </span>
              <span className="px-2.5 py-1 bg-brand-orange-burnt/10 text-brand-orange-burnt rounded-md text-xs font-bold font-mono">
                {cartTotalQty} items
              </span>
            </div>

            {cart.length === 0 ? (
              <div className="py-12 text-center">
                <div className="text-4xl mb-3">🌸</div>
                <p className="text-sm text-brand-slate-dark/50">
                  Select item packages to generate real-time social impact estimates and configure direct checkout.
                </p>
                <button
                  onClick={onOpenConsultBot}
                  className="mt-6 text-xs text-brand-orange-burnt underline font-semibold flex items-center gap-1.5 mx-auto hover:text-brand-orange-bright"
                >
                  <Sparkles className="w-3 h-3" />
                  Ask AI WhatsApp Bot what is needed
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {/* List dynamic contributions */}
                <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
                  {cart.map((item) => (
                    <div key={item.product.id} className="flex items-center justify-between bg-white/50 p-2.5 rounded-lg border border-brand-brown/5 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{item.product.icon}</span>
                        <div>
                          <span className="font-bold block text-brand-brown leading-tight">
                            {item.product.name}
                          </span>
                          <span className="text-[10px] text-brand-slate-dark/50">
                            ₹{item.product.price} × {item.quantity}
                          </span>
                        </div>
                      </div>
                      <span className="font-mono font-bold text-brand-orange-burnt">
                        ₹{(item.product.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Progress bar social impacts */}
                <div className="space-y-4 pt-4 border-t border-brand-brown/5">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-brown/70 block">
                    Your Direct Seva Impact Report:
                  </span>

                  {/* Impact progress bar: Fresh meals funded */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold text-brand-brown/85">
                      <span className="flex items-center gap-1">🍲 Meals Served</span>
                      <span className="font-mono text-brand-orange-burnt">{mealsFunded} Servings</span>
                    </div>
                    {/* Impact Progress Bar: A dual-tone track using a light orange background and a solid Deep Orange fill to show meal distribution progress */}
                    <div className="w-full h-2.5 rounded-full bg-brand-orange-burnt/15 overflow-hidden">
                      <div 
                        className="h-full bg-brand-orange-burnt animate-pulse" 
                        style={{ width: `${Math.min((mealsFunded / 200) * 100, 100)}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-brand-slate-dark/50 block">
                      Target hospital threshold achieved: {Math.round(Math.min((mealsFunded / 200) * 100, 100))}% of active clinic block
                    </span>
                  </div>

                  {/* Cows sustained progress */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold text-brand-brown/85">
                      <span className="flex items-center gap-1">🌿 Rescued Cows Sustained</span>
                      <span className="font-mono text-brand-orange-burnt">{cowsSupported.toFixed(1)} Cows</span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-brand-emerald/15 overflow-hidden">
                      <div 
                        className="h-full bg-brand-emerald" 
                        style={{ width: `${Math.min((cowsSupported / 5) * 100, 100)}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-brand-slate-dark/50 block">
                      Monthly fodder coverage: {Math.round(Math.min((cowsSupported / 5) * 100, 100))}% of daily herd target
                    </span>
                  </div>
                </div>

                {/* Order Summary Checkout Bar */}
                <div className="pt-4 border-t border-brand-brown/10 flex flex-col gap-3">
                  <div className="flex items-center justify-between text-brand-brown">
                    <span className="text-xs font-bold">Estimated Contribution:</span>
                    <span className="font-mono text-xl font-bold text-brand-orange-burnt">
                      ₹{cartTotalVal.toLocaleString()}
                    </span>
                  </div>

                  <button
                    onClick={handleWhatsAppRedirect}
                    className="w-full py-3 bg-[var(--color-brand-emerald-dark)] hover:bg-emerald-800 text-white font-bold rounded-lg text-sm transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 hover:shadow-md active:scale-95 shadow-sm"
                  >
                    💬 Fulfill via WhatsApp Bot
                  </button>

                  <div className="flex items-center justify-center gap-1.5 text-[10px] text-brand-slate-dark/50">
                    <ShieldCheck className="w-3.5 h-3.5 text-brand-emerald-dark" />
                    Secure processing. Message prefilled automatically.
                  </div>

                  <button
                    onClick={onClearCart}
                    className="text-[10px] font-semibold text-rose-600/70 hover:text-rose-600 uppercase underline text-center"
                  >
                    Reset Contribution Planner
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
