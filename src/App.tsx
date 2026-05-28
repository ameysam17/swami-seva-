import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Heart,
  MessageCircle,
  X,
  Send,
  Sparkles,
  ChevronDown,
  Info,
  Calendar,
  Layers,
  MapPin,
  Compass,
  ArrowRight,
  HandHeart,
  Leaf,
  Coffee,
  CheckCircle,
  HelpCircle,
  Image as ImageIcon
} from "lucide-react";
import TimelineSection from "./components/TimelineSection";
import CounterSection from "./components/CounterSection";
import DonationStore from "./components/DonationStore";
import { CartItem, ProductItem, ChatMessage } from "./types";

export default function App() {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isBotOpen, setIsBotOpen] = useState<boolean>(true); // Open by default to invite interaction
  const [chatInput, setChatInput] = useState<string>("");
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Namaste! 🙏 Welcome to Swami Seva.\n\nI am your live supportive WhatsApp Bot. Ask me anything about our cow sanctuary (Gau Seva), hospital meals program, or how to order native Vedic cow products (Ghee, Incense). I can also calculate contributions for you!",
      timestamp: new Date(),
    }
  ]);
  const [isBotTyping, setIsBotTyping] = useState<boolean>(false);
  const [hoveredGallery, setHoveredGallery] = useState<number | null>(null);
  
  // Quick prefill query buttons
  const quickQueries = [
    { text: "🐮 Sponsor 1 Cow", label: "How can I sponsor fodder for one cow?" },
    { text: "🍲 Satvik Meals Info", label: "Tell me about the Hospital Satvik Meals project." },
    { text: "🏺 Vedic A2 Ghee", label: "What is special about your hand-churned Vedic A2 Ghee?" },
    { text: "📦 Clean Incense Bundles", label: "Are your cow-dung incense sticks chemical free?" }
  ];

  // Tactical vibration helper to satisfy 'haptic responsive animation'
  const triggerHaptic = () => {
    if (typeof window !== "undefined" && window.navigator && window.navigator.vibrate) {
      try {
        window.navigator.vibrate(12); // Short responsive haptic pulse
      } catch (err) {
        // Safe failover
      }
    }
  };

  const handleAddToCart = (product: ProductItem) => {
    triggerHaptic();
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleRemoveFromCart = (product: ProductItem) => {
    triggerHaptic();
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing && existing.quantity > 1) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );
      }
      return prev.filter((item) => item.product.id !== product.id);
    });
  };

  const handleUpdateQuantity = (product: ProductItem, qty: number) => {
    triggerHaptic();
    if (qty <= 0) {
      setCart((prev) => prev.filter((item) => item.product.id !== product.id));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === product.id ? { ...item, quantity: qty } : item
      )
    );
  };

  const handleClearCart = () => {
    triggerHaptic();
    setCart([]);
  };

  // Bot communication logic
  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || chatInput;
    if (!textToSend.trim()) return;

    triggerHaptic();
    const newUserMsg: ChatMessage = {
      id: Math.random().toString(),
      role: "user",
      content: textToSend,
      timestamp: new Date(),
    };

    setChatMessages((prev) => [...prev, newUserMsg]);
    if (!customText) setChatInput("");
    setIsBotTyping(true);

    try {
      // Build proper history array
      const requestHistory = chatMessages.concat(newUserMsg).map((msg) => ({
        role: msg.role,
        content: msg.content,
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: requestHistory }),
      });

      if (!res.ok) {
        throw new Error("Temporary connection issue with server bot.");
      }

      const data = await res.json();
      setChatMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          role: "assistant",
          content: data.text || "I apologize, my celestial link timed out. Please try your message again.",
          timestamp: new Date(),
        }
      ]);
    } catch (err: any) {
      setChatMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          role: "assistant",
          content: `⚠️ Note: ${err.message || 'Connecting server issue.'} Please check process.env.GEMINI_API_KEY is configured in the secrets menu. Or connect with us directly on WhatsApp!`,
          timestamp: new Date(),
        }
      ]);
    } finally {
      setIsBotTyping(false);
    }
  };

  // Reference lists for non-interactive views
  const galleryItems = [
    {
      id: 1,
      title: "Rescued Calf Protection",
      location: "Sanctuary Block A",
      image: "https://images.unsplash.com/photo-1546272989-40c929af9c5a?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 2,
      title: "Traditional Bilona Ghee Preparation",
      location: "Sacred Kitchen",
      image: "https://images.unsplash.com/photo-1589135013063-4414f6b6eb6f?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 3,
      title: "Satvik Hospital Meal Logistics",
      location: "City Cancer Block Counter",
      image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 4,
      title: "Happy Native Breeds",
      location: "Saraswati Fodder Field",
      image: "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 5,
      title: "Organic Sacred Crop Harvesting",
      location: "Sandalwood Grove",
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 6,
      title: "Urban Devotee Pilgrimage",
      location: "Meditation Hall",
      image: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&q=80&w=800"
    }
  ];

  const volunteerPerks = [
    {
      title: "Ecosystem Stewardship",
      desc: "Work on bio-manure soil enrichment and organic lavender flower planting cycles.",
      icon: Leaf,
    },
    {
      title: "Feeding Service (Annadaan)",
      desc: "Assist in packaging and supplying hot organic Ayurvedic porridge to municipal clinics.",
      icon: HandHeart,
    },
    {
      title: "Cow Therapy (Vedic Sparsh)",
      desc: "Pamper injured or elder dairy breeds with scientific brushing therapies.",
      icon: Heart,
    }
  ];

  const handleDonateNowScroll = () => {
    triggerHaptic();
    const storeSec = document.getElementById("contribute-store");
    if (storeSec) {
      storeSec.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen ceramic-texture text-brand-slate-dark antialiased relative">
      {/* Dynamic Ethereal Orbs */}
      <div className="absolute top-10 right-10 w-96 h-96 glow-orb-orange pointer-events-none -z-10" />
      <div className="absolute top-1/2 left-10 w-96 h-96 glow-orb-green pointer-events-none -z-10" />

      {/* HEADER NAVBAR */}
      <header className="sticky top-0 z-40 bg-brand-cream/80 backdrop-blur-md border-b border-brand-brown/10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl md:text-2xl font-serif font-bold text-brand-orange-burnt tracking-tight">
              Swami Seva
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-brand-brown/80">
            <a
              href="#hero"
              onClick={() => setActiveSection("home")}
              className={`hover:text-brand-orange-burnt transition-colors ${
                activeSection === "home" ? "text-brand-orange-burnt font-bold border-b-2 border-brand-orange-burnt" : ""
              }`}
            >
              Home
            </a>
            <a
              href="#timeline"
              onClick={() => setActiveSection("ecosystem")}
              className={`hover:text-brand-orange-burnt transition-colors ${
                activeSection === "ecosystem" ? "text-brand-orange-burnt font-bold border-b-2 border-brand-orange-burnt" : ""
              }`}
            >
              Ecosystem & Timeline
            </a>
            <a
              href="#gallery"
              onClick={() => setActiveSection("gallery")}
              className={`hover:text-brand-orange-burnt transition-colors ${
                activeSection === "gallery" ? "text-brand-orange-burnt font-bold border-b-2 border-brand-orange-burnt" : ""
              }`}
            >
              Gallery
            </a>
            <a
              href="#volunteer"
              onClick={() => setActiveSection("volunteer")}
              className={`hover:text-brand-orange-burnt transition-colors ${
                activeSection === "volunteer" ? "text-brand-orange-burnt font-bold border-b-2 border-brand-orange-burnt" : ""
              }`}
            >
              Volunteer
            </a>
          </nav>

          <button
            onClick={handleDonateNowScroll}
            className="bg-brand-orange-burnt hover:bg-brand-orange-burnt/90 text-white text-xs md:text-sm font-bold py-2.5 px-6 rounded-lg transition-transform active:scale-95 shadow-sm shadow-brand-orange-burnt/10 cursor-pointer"
          >
            Donate Now
          </button>
        </div>
      </header>

      {/* HERO BANNER SECTION */}
      <section id="hero" className="py-16 md:py-24 px-4 md:px-8 max-w-6xl mx-auto text-center relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs font-semibold tracking-wider text-brand-orange-burnt uppercase bg-brand-orange-burnt/10 px-3.5 py-1.5 rounded-full inline-block mb-4">
            🕉️ Serving Mother Cow & Healing Humanity
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif text-brand-brown font-extrabold tracking-tight leading-tight max-w-4xl mx-auto mb-6">
            Purity back to earth. <br />
            <span className="text-brand-orange-burnt">Divine Compassion</span> in action.
          </h1>

          <p className="text-base md:text-xl text-brand-slate-dark/75 max-w-2xl mx-auto leading-relaxed mb-8">
            Join Swami Seva in nurturing pure Vedic breeds, sustaining local organic farm systems, and feeding hot satvik healthcare meals to millions of under-supported families daily.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={handleDonateNowScroll}
              className="w-full sm:w-auto bg-brand-orange-burnt hover:bg-brand-orange-burnt/95 text-white font-bold py-3.5 px-8 rounded-lg text-sm transition-all duration-300 transform active:scale-95 shadow-md shadow-brand-orange-burnt/25 cursor-pointer flex items-center justify-center gap-2"
            >
              <Heart className="w-4 h-4 fill-white" />
              Sponsor Gau Seva / Meals
            </button>
            <button
              onClick={() => setIsBotOpen(true)}
              className="w-full sm:w-auto bg-white hover:bg-brand-brown/5 text-brand-brown font-bold py-3.5 px-8 rounded-lg text-sm border-2 border-brand-brown/15 transition-all duration-300 transform active:scale-95 cursor-pointer flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              Engage WhatsApp Seva Bot
            </button>
          </div>
        </motion.div>

        {/* Floating Glass Quote Card */}
        <div className="mt-16 max-w-3xl mx-auto">
          <div className="glass-panel text-center px-6 py-8 rounded-2xl relative border border-white/50 shadow-sm">
            <span className="text-3xl text-brand-orange-burnt/40 block mb-2 leading-none">“</span>
            <p className="font-serif italic text-lg md:text-xl text-brand-brown tracking-normal leading-relaxed mb-3">
              &ldquo;The bovine essence is the earthly home of all spiritual energy. In feeding them, and sustaining those in distress, we honor the sovereign master of our soul.&rdquo;
            </p>
            <span className="text-xs font-bold text-brand-orange-burnt tracking-wide uppercase">
              — Divine Teachings of Swami Samarth
            </span>
          </div>
        </div>
      </section>

      {/* TIMELINE SECTION */}
      <TimelineSection />

      {/* COUNTER METRICS SECTION */}
      <CounterSection />

      {/* DONATION & CIRCULAR ECOSTORE */}
      <DonationStore
        cart={cart}
        onAddToCart={handleAddToCart}
        onRemoveFromCart={handleRemoveFromCart}
        onUpdateQuantity={handleUpdateQuantity}
        onClearCart={handleClearCart}
        onOpenConsultBot={() => setIsBotOpen(true)}
      />

      {/* GALLERY SHOWCASE */}
      <section id="gallery" className="py-16 px-4 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-brand-orange-burnt text-xs font-bold tracking-widest uppercase bg-brand-orange-burnt/5 px-3 py-1 rounded-full border border-brand-orange-burnt/10 inline-block mb-3">
            Pure Sanctuary Frames
          </span>
          <h2 className="text-3xl md:text-4xl font-serif text-brand-brown font-bold tracking-tight">
            Our Loving Living Spaces
          </h2>
          <p className="text-xs md:text-sm text-brand-slate-dark/65 max-w-xl mx-auto mt-2">
            Every day captured in simplicity. Clean natural fodder cycles, Vedic kitchens, and high-trust circular ecosystems.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((imgItem) => (
            <div
              key={imgItem.id}
              className="relative overflow-hidden rounded-xl border border-brand-brown/10 shadow-xs group cursor-pointer aspect-[4/3]"
              onMouseEnter={() => setHoveredGallery(imgItem.id)}
              onMouseLeave={() => setHoveredGallery(null)}
            >
              <img
                src={imgItem.image}
                alt={imgItem.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-brown/90 via-brand-brown/40 to-transparent p-4 flex flex-col justify-end h-1/2 transition-opacity duration-300">
                <span className="text-[10px] text-brand-orange-bright font-mono uppercase tracking-widest">
                  {imgItem.location}
                </span>
                <p className="text-sm font-bold text-white leading-snug mt-1">
                  {imgItem.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* VOLUNTEER PARTICIPANT SECTION */}
      <section id="volunteer" className="py-16 bg-brand-brown/5 border-t border-brand-brown/10 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif text-brand-brown font-bold">
              Become a Devoted Volunteer
            </h2>
            <p className="text-xs md:text-sm text-brand-slate-dark/70 mt-2 max-w-xl mx-auto">
              Devote your physical energy (Prana) and service hours back to the sanctuary or the satvik cooking hubs. Direct, selfless engagement is the core of Swami Seva.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {volunteerPerks.map((perk, i) => (
              <div key={i} className="bg-white/70 p-6 rounded-xl border border-brand-brown/10 text-center">
                <div className="w-12 h-12 rounded-full bg-brand-orange-burnt/10 text-brand-orange-burnt flex items-center justify-center mx-auto mb-4">
                  <perk.icon className="w-5 h-5" />
                </div>
                <h4 className="text-base font-bold text-brand-brown mb-2">{perk.title}</h4>
                <p className="text-xs text-brand-slate-dark/70 leading-relaxed">{perk.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 p-6 glass-panel rounded-2xl border border-white max-w-xl mx-auto text-center shadow-xs">
            <span className="text-sm font-bold text-brand-brown mb-2 block">
              Want to join our next weekend seva drive?
            </span>
            <button
              onClick={() => {
                triggerHaptic();
                setChatInput("I want to apply to volunteer for your Gau Seva or meals program!");
                setIsBotOpen(true);
              }}
              className="py-2.5 px-6 bg-brand-orange-burnt text-white text-xs font-bold rounded-lg hover:bg-brand-orange-burnt/90 active:scale-95 transition-transform"
            >
              Apply via Support Chatbot
            </button>
          </div>
        </div>
      </section>

      {/* Mobile Bottom Quick-Navigation pill Menu Bar to ensure easy navigation without blocking flow */}
      <div className="md:hidden fixed bottom-6 left-4 right-4 z-40">
        <div className="mx-auto max-w-sm bg-brand-slate-dark/95 backdrop-blur-md text-brand-cream border border-white/15 py-3 px-2 rounded-full flex justify-around items-center shadow-2xl">
          <a
            href="#hero"
            onClick={() => {
              triggerHaptic();
              setActiveSection("home");
            }}
            className={`flex flex-col items-center gap-0.5 text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-full transition-all ${
              activeSection === "home" ? "bg-brand-orange-burnt text-white" : "text-brand-cream/70"
            }`}
          >
            🏠 Home
          </a>
          <a
            href="#timeline"
            onClick={() => {
              triggerHaptic();
              setActiveSection("ecosystem");
            }}
            className={`flex flex-col items-center gap-0.5 text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-full transition-all ${
              activeSection === "ecosystem" ? "bg-brand-orange-burnt text-white" : "text-brand-cream/70"
            }`}
          >
            📅 Mission
          </a>
          <a
            href="#contribute-store"
            onClick={() => {
              triggerHaptic();
              setActiveSection("store");
            }}
            className={`flex flex-col items-center gap-0.5 text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-full transition-all ${
              activeSection === "store" ? "bg-brand-orange-burnt text-white" : "text-brand-cream/70"
            }`}
          >
            🛍️ Donate
          </a>
          <a
            href="#gallery"
            onClick={() => {
              triggerHaptic();
              setActiveSection("gallery");
            }}
            className={`flex flex-col items-center gap-0.5 text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-full transition-all ${
              activeSection === "gallery" ? "bg-brand-orange-burnt text-white" : "text-brand-cream/70"
            }`}
          >
            🖼️ Gallery
          </a>
        </div>
      </div>

      {/* FLOATING WHATSAPP AI HELP BOT (STYLIZED & SLEEK CLIENT) */}
      <div className="fixed bottom-24 md:bottom-6 right-5 z-50">
        <AnimatePresence>
          {!isBotOpen ? (
            <motion.button
              layoutId="bot-bubble"
              onClick={() => {
                triggerHaptic();
                setIsBotOpen(true);
              }}
              className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-full p-4 shadow-xl flex items-center justify-center gap-2 cursor-pointer border border-emerald-500/30 group active:scale-90 transition-transform"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
            >
              <MessageCircle className="w-6 h-6 animate-pulse" />
              <span className="text-xs font-bold max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 group-hover:pr-2">
                WhatsApp Helpdesk
              </span>
              {cart.length > 0 && (
                <div className="absolute -top-1.5 -right-1 bg-brand-orange-bright text-white text-[10px] w-5 h-5 font-bold rounded-full flex items-center justify-center border-2 border-white animate-bounce">
                  {cart.reduce((s, c) => s + c.quantity, 0)}
                </div>
              )}
            </motion.button>
          ) : (
            <motion.div
              layoutId="bot-bubble"
              className="w-80 md:w-96 rounded-2xl shadow-2xl overflow-hidden glass-panel-dark flex flex-col border border-white/20"
              initial={{ scale: 0.95, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 50 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
            >
              {/* WhatsApp Mock Bot Header */}
              <div className="bg-emerald-800 text-white p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-xl">
                      🐮
                    </div>
                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-brand-emerald border-2 border-emerald-800 rounded-full" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold block leading-tight">Swami Seva WhatsApp helper</h3>
                    <span className="text-[10px] text-white/70 block flex items-center gap-1">
                      <Sparkles className="w-2.5 h-2.5 text-brand-emerald" />
                      AI Live Support Bot
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => {
                      triggerHaptic();
                      setIsBotOpen(false);
                    }}
                    className="p-1.5 hover:bg-white/10 rounded-full text-white/85 cursor-pointer"
                    title="Minimize chat"
                  >
                    <X className="w-4.5 h-4.5" />
                  </button>
                </div>
              </div>

              {/* Chat message content box */}
              <div className="p-4 h-80 overflow-y-auto space-y-3 bg-[#efe7d9]/10 text-white flex flex-col">
                {chatMessages.map((msg, i) => {
                  const isAssistant = msg.role === "assistant";
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col max-w-[85%] ${
                        isAssistant ? "self-start align-left" : "self-end align-right"
                      }`}
                    >
                      <div
                        className={`p-3 rounded-2xl text-xs leading-relaxed whitespace-pre-wrap ${
                          isAssistant
                            ? "bg-white text-zinc-900 rounded-tl-none border border-brand-brown/10 shadow-xs"
                            : "bg-[#0b5c46]/90 text-white rounded-tr-none shadow-xs"
                        }`}
                      >
                        {msg.content}
                      </div>
                      <span className="text-[9px] text-white/50 px-1 mt-1 font-mono">
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  );
                })}

                {isBotTyping && (
                  <div className="self-start bg-white/90 text-zinc-800 p-3 rounded-2xl rounded-tl-none text-xs flex items-center gap-1.5 border border-brand-brown/5">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-orange-burnt opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-orange-burnt"></span>
                    </span>
                    Swami Seva Bot is composing response...
                  </div>
                )}
              </div>

              {/* Quick Preset Query buttons wrapper */}
              <div className="px-4 py-2 border-t border-white/10 bg-black/10 flex gap-1.5 overflow-x-auto whitespace-nowrap">
                {quickQueries.map((item, i) => (
                  <button
                    key={i}
                    onClick={() => handleSendMessage(item.label)}
                    className="text-[10px] font-semibold bg-white/10 hover:bg-white/20 text-white px-2.5 py-1.5 rounded-full inline-block cursor-pointer tracking-wide active:scale-95 transition-transform"
                  >
                    {item.text}
                  </button>
                ))}
              </div>

              {/* Input Action Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="p-3 border-t border-white/10 bg-zinc-900/40 flex items-center gap-2"
              >
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Ask any question..."
                  className="flex-1 bg-black/40 text-xs text-white border border-white/25 rounded-lg py-2 px-3 focus:outline-none focus:border-brand-orange-bright placeholder-white/35 transition-all"
                />
                <button
                  type="submit"
                  className="p-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg cursor-pointer transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>

              {/* Info line */}
              <div className="text-[9px] bg-zinc-900 text-white/50 p-2 text-center flex items-center justify-center gap-1 border-t border-white/5">
                <Info className="w-3 h-3 text-emerald-400" />
                We process direct orders on our official WhatsApp lines.
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* DETAILED FOOTER */}
      <footer className="bg-white border-t border-brand-brown/15 py-12 px-4 mt-20 relative overflow-hidden">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Col 1 Brand details */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-xl font-serif font-bold text-brand-orange-burnt">
              Swami Seva
            </h3>
            <p className="text-xs md:text-sm text-brand-slate-dark/70 leading-relaxed max-w-sm">
              We operate global Gau-shalas and organic food networks completely backed by authentic digital transparency, dedicated to Mother Cow, sustainable eco-balance, and humanity.
            </p>
            <p className="text-xs text-brand-slate-dark/50 font-mono">
              © 2026 Swami Seva (Reg. Charity Org). Built with Seva & Devotion.
            </p>
          </div>

          {/* Col 2 Quick Actions */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold text-brand-brown tracking-widest uppercase">
              Quick Navigation
            </h5>
            <ul className="space-y-2 text-xs text-brand-slate-dark/80 font-semibold">
              <li>
                <a href="#hero" className="hover:text-brand-orange-burnt">
                  Homepage Core
                </a>
              </li>
              <li>
                <a href="#timeline" className="hover:text-brand-orange-burnt">
                  Our Sacred Mission
                </a>
              </li>
              <li>
                <a href="#contribute-store" className="hover:text-brand-orange-burnt">
                  Sponsor & Donate Seva
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-brand-orange-burnt">
                  Protected Shala Gallery
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3 Legal policy links */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold text-brand-brown tracking-widest uppercase">
              Devotee Care
            </h5>
            <ul className="space-y-2 text-xs text-brand-slate-dark/80">
              <li>
                <span className="hover:text-brand-orange-burnt cursor-pointer">
                  Contact Us
                </span>
              </li>
              <li>
                <span className="hover:text-brand-orange-burnt cursor-pointer">
                  Privacy Protection
                </span>
              </li>
              <li>
                <span className="hover:text-brand-orange-burnt cursor-pointer">
                  Charity Certifications
                </span>
              </li>
              <li>
                <span className="hover:text-brand-orange-burnt cursor-pointer font-bold text-brand-emerald-dark">
                  Official India Support: +91 98845 12000
                </span>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
