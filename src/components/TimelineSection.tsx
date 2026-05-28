import React, { useState } from "react";
import { motion } from "motion/react";
import { Heart, Utensils, Leaf } from "lucide-react";

interface TimelineEntry {
  year: string;
  title: string;
  description: string;
  image: string;
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
  badge: string;
}

export default function TimelineSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const entries: TimelineEntry[] = [
    {
      year: "2018",
      title: "The Seed of Gau Seva",
      description: "Started with only 5 abandoned cows, our first Gau-shala was built on the philosophy of 'Swami Seva'—serving the Divine through the Mother Cow.",
      image: "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&q=80&w=800", // Beautiful cow
      icon: Heart,
      accentColor: "border-brand-orange-burnt text-brand-orange-burnt",
      badge: "🐶 Gau Seva Base",
    },
    {
      year: "2020",
      title: "Healing Through Nutrition",
      description: "Expanded our mission to local hospitals, providing free satvik meals to patients and their families, ensuring that no one faces recovery on an empty stomach.",
      image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800", // Kitchen/steaming pots
      icon: Utensils,
      accentColor: "border-amber-700 text-amber-700",
      badge: "🍲 Satvik Bhojan",
    },
    {
      year: "2023",
      title: "The Sustainable Ecosystem",
      description: "Established a circular economy where farm products support the sanctuary, providing sustainable livelihoods to local villagers while protecting the environment.",
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800", // Lush green field
      icon: Leaf,
      accentColor: "border-brand-emerald-dark text-brand-emerald-dark",
      badge: "🌿 Regeneration",
    },
  ];

  return (
    <section id="timeline" className="relative py-16 px-4 md:px-8 max-w-6xl mx-auto overflow-hidden">
      {/* Decorative Orbs behind Timeline */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 glow-orb-orange -z-10" />
      <div className="absolute bottom-1/4 -right-48 w-96 h-96 glow-orb-green -z-10" />

      <div className="text-center mb-16">
        <span className="text-brand-orange-burnt font-semibold tracking-widest text-xs uppercase bg-white/60 backdrop-blur-md px-3 py-1 rounded-full border border-brand-orange-burnt/10 inline-block mb-3">
          Our Pure Legacy
        </span>
        <h2 className="text-4xl md:text-5xl font-serif text-brand-brown font-bold tracking-tight">
          The Timeline of Devotion
        </h2>
        <div className="w-16 h-1 bg-brand-orange-burnt mx-auto mt-4 rounded-full" />
      </div>

      <div className="relative">
        {/* Center Vertical Timeline line for Desktop */}
        <div className="absolute left-1/2 transform -translate-x-1/2 top-4 bottom-4 w-[2px] bg-brand-brown/15 hidden md:block" />

        <div className="space-y-16 md:space-y-24 relative z-10">
          {entries.map((entry, index) => {
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={entry.year}
                className={`flex flex-col md:flex-row items-center ${isEven ? "" : "md:flex-row-reverse"}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Text Content Block */}
                <div className="w-full md:w-[45%] mb-6 md:mb-0">
                  <div className="glass-panel p-6 md:p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 relative border-l-4 border-brand-orange-burnt">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-brand-orange-burnt/10 text-brand-orange-burnt font-mono mb-4">
                      {React.createElement(entry.icon, { className: "w-3 h-3" })}
                      {entry.year}
                    </span>
                    <h3 className="text-2xl font-serif font-bold text-brand-brown mb-3">
                      {entry.title}
                    </h3>
                    <p className="text-brand-slate-dark/75 leading-relaxed text-sm md:text-base font-normal">
                      {entry.description}
                    </p>
                  </div>
                </div>

                {/* Timeline Center Bullet for Desktop */}
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 items-center justify-center z-20">
                  <motion.div 
                    className={`w-6 h-6 rounded-full border-4 bg-brand-cream flex items-center justify-center transition-all duration-300 ${
                      hoveredIndex === index 
                        ? "scale-125 border-brand-orange-burnt ring-4 ring-brand-orange-burnt/15" 
                        : "border-brand-brown/40"
                    }`}
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-brown" />
                  </motion.div>
                </div>

                {/* Image Block */}
                <div className="w-full md:w-[45%]">
                  <div className="relative group overflow-hidden rounded-2xl aspect-[16/9] shadow-sm hover:shadow-lg transition-all duration-300">
                    {/* Visual overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-brown/40 to-transparent z-10 transition-opacity duration-300 opacity-60 group-hover:opacity-40" />
                    <img
                      src={entry.image}
                      alt={entry.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 right-4 z-20 bg-brand-cream/80 backdrop-blur-sm px-3 py-1 rounded-full text-[11px] font-semibold text-brand-brown border border-white/40">
                      {entry.badge}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
