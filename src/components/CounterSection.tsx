import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "motion/react";
import { Heart, HandHeart, Users } from "lucide-react";

interface StatItem {
  id: string;
  label: string;
  target: number;
  suffix: string;
  subtext: string;
  icon: typeof Heart;
  color: string;
}

function CountingNumber({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = value;
    const duration = 2000; // 2 seconds animation
    const range = end - start;
    let current = start;
    const increment = end > 1000 ? Math.ceil(end / 100) : 1;
    const stepTime = Math.max(Math.floor(duration / (range / increment)), 15);

    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [value, isInView]);

  return (
    <span ref={ref} className="font-serif text-4xl md:text-5xl font-extrabold tracking-tight text-brand-brown">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export default function CounterSection() {
  const stats: StatItem[] = [
    {
      id: "cows",
      label: "COWS SHELTERED",
      target: 1200,
      suffix: "+",
      subtext: "Safe, chemical-free sanctuary environment",
      icon: Heart,
      color: "text-brand-orange-burnt/90 bg-brand-orange-burnt/10",
    },
    {
      id: "meals",
      label: "MEALS SERVED",
      target: 50000,
      suffix: "+",
      subtext: "Wholesome satvik hospital distributions",
      icon: HandHeart,
      color: "text-amber-700 bg-amber-100/70",
    },
    {
      id: "donors",
      label: "DEVOTED DONORS",
      target: 5000,
      suffix: "+",
      subtext: "Global devotee network of selfless givers",
      icon: Users,
      color: "text-brand-emerald-dark bg-brand-emerald/10",
    },
  ];

  return (
    <section className="py-12 bg-white/45 backdrop-blur-sm border-y border-brand-brown/10 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.id}
              className="glass-panel hover:border-brand-orange-burnt/30 p-8 rounded-2xl text-center group cursor-pointer relative overflow-hidden transition-all duration-300"
              whileHover={{ 
                scale: 1.03,
                y: -4,
              }}
              whileTap={{ scale: 0.98 }} // Satisfies 'haptic responsive animation'
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 300, damping: 20, delay: idx * 0.1 }}
            >
              <div className="absolute top-0 left-0 w-full h-[3px] bg-brand-orange-burnt/30 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              
              <div className="flex justify-center mb-4">
                <div className={`p-4 rounded-full ${stat.color} transition-transform duration-500 group-hover:rotate-[15deg]`}>
                  <stat.icon id={`${stat.id}-icon`} className="w-8 h-8" />
                </div>
              </div>

              <div className="block mb-2">
                <CountingNumber value={stat.target} suffix={stat.suffix} />
              </div>

              <span className="block text-xs md:text-sm font-semibold tracking-wider text-brand-brown/80 uppercase font-sans mb-3">
                {stat.label}
              </span>

              <p className="text-xs text-brand-slate-dark/60 max-w-[200px] mx-auto leading-relaxed">
                {stat.subtext}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
