"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { 
  Flame, 
  Coffee, 
  IceCream, 
  Utensils, 
  Wine, 
  ChefHat, 
  Sparkles,
  ArrowRight
} from "lucide-react";
import { Button } from "./ui/button";

const counters = [
  {
    id: 1,
    title: "Live Tandoor Counter",
    desc: "Experience the aroma of fresh naans and kebabs cooked in traditional clay ovens.",
    image: "/tandoor.png",
    icon: <Flame className="text-orange-500" />,
    effect: "fire",
    color: "from-orange-600/20 to-red-600/20"
  },
  {
    id: 2,
    title: "Chaupati Counter",
    desc: "The authentic street flavors of India served with a royal gourmet twist.",
    image: "/chaupati.jpg.jpeg",
    icon: <Sparkles className="text-yellow-500" />,
    effect: "market",
    color: "from-yellow-600/20 to-amber-600/20"
  },
  {
    id: 3,
    title: "Chinese Live Counter",
    desc: "Sizzling woks and flaming pans creating masterfully spiced Oriental delicacies.",
    image: "/chinese.png",
    icon: <Utensils className="text-red-500" />,
    effect: "steam",
    color: "from-red-600/20 to-rose-600/20"
  },
  {
    id: 4,
    title: "Mocktail Bar",
    desc: "Crystal-clear refreshments and exotic fusions served with dry ice theatrics.",
    image: "/mocktail.png",
    icon: <Wine className="text-blue-400" />,
    effect: "bubble",
    color: "from-blue-600/20 to-cyan-600/20"
  },
  {
    id: 5,
    title: "Dessert Counter",
    desc: "A paradise of traditional Indian sweets and modern confectionery art.",
    image: "/desserts.png",
    icon: <IceCream className="text-pink-400" />,
    effect: "sparkle",
    color: "from-pink-600/20 to-purple-600/20"
  },
  {
    id: 6,
    title: "Tea & Coffee Counter",
    desc: "Artisanal brews and traditional cutting chai served in an elegant setup.",
    image: "/staff.jpg.jpeg",
    icon: <Coffee className="text-brown-400" />,
    effect: "steam",
    color: "from-amber-800/20 to-orange-900/20"
  }
];

export default function LiveCounters() {
  return (
    <section className="py-24 bg-[#050505] overflow-hidden relative">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary rounded-full blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-6"
          >
            <ChefHat size={18} />
            <span className="text-sm font-bold uppercase tracking-widest">Live Culinary Theatrics</span>
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6">
            Experience Live <span className="text-gold">Royal Food Counters</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg italic">
            "Witness the art of cooking as our master chefs prepare delicacies right before your eyes with fire, steam, and royal flair."
          </p>
        </div>

        {/* Counters Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {counters.map((counter, index) => (
            <CounterCard key={counter.id} counter={counter} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-16 text-center"
        >
          <Button 
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-12 py-7 text-xl font-bold rounded-full group transition-all duration-500 shadow-xl shadow-primary/20"
            onClick={() => window.location.href = '/contact'}
          >
            Book These Counters for Your Event
            <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
          </Button>
        </motion.div>
      </div>

      <style jsx global>{`
        @keyframes steam {
          0% { transform: translateY(0) scale(1); opacity: 0; }
          20% { opacity: 0.4; }
          100% { transform: translateY(-40px) scale(1.5); opacity: 0; }
        }
        @keyframes fireGlow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.1); }
        }
        @keyframes bubble {
          0% { transform: translateY(0); opacity: 0; }
          50% { opacity: 0.5; }
          100% { transform: translateY(-30px); opacity: 0; }
        }
        .steam-particle {
          animation: steam 3s infinite linear;
        }
        .fire-glow {
          animation: fireGlow 2s infinite ease-in-out;
        }
        .bubble-particle {
          animation: bubble 4s infinite ease-in;
        }
      `}</style>
    </section>
  );
}

function CounterCard({ counter, index }: { counter: any, index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative"
    >
      <div className="relative h-[450px] rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-500 group-hover:border-primary/50 group-hover:shadow-[0_0_40px_rgba(212,175,55,0.2)]">
        
        {/* Image Container */}
        <div className="absolute inset-0 z-0">
          <Image 
            src={counter.image} 
            alt={counter.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className={`absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80`} />
          <div className={`absolute inset-0 bg-gradient-to-br ${counter.color} opacity-40`} />
        </div>

        {/* Visual Effects */}
        <div className="absolute inset-0 z-1 pointer-events-none overflow-hidden">
          {/* Steam Effect */}
          {(counter.effect === "steam" || counter.effect === "fire") && (
            <div className="absolute bottom-1/3 left-1/2 -translate-x-1/2 flex gap-4">
              {[...Array(5)].map((_, i) => (
                <div 
                  key={i}
                  className="steam-particle w-8 h-8 bg-white/20 blur-xl rounded-full"
                  style={{ animationDelay: `${i * 0.5}s`, left: `${i * 10}px` }}
                />
              ))}
            </div>
          )}

          {/* Fire Glow Effect */}
          {counter.effect === "fire" && (
            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-orange-600/30 blur-[100px] fire-glow" />
          )}

          {/* Bubble Effect for Drinks */}
          {counter.effect === "bubble" && (
            <div className="absolute inset-0">
              {[...Array(10)].map((_, i) => (
                <div 
                  key={i}
                  className="bubble-particle absolute bottom-10 w-2 h-2 bg-white/40 rounded-full"
                  style={{ 
                    left: `${Math.random() * 100}%`, 
                    animationDelay: `${Math.random() * 4}s`,
                    width: `${Math.random() * 8 + 2}px`,
                    height: `${Math.random() * 8 + 2}px`
                  }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="absolute inset-0 z-10 p-8 flex flex-col justify-end">
          <div className="mb-4 flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              {counter.icon}
            </div>
            <h3 className="text-2xl font-bold text-white group-hover:text-gold transition-colors">{counter.title}</h3>
          </div>
          <p className="text-gray-300 text-sm mb-6 line-clamp-2 transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
            {counter.desc}
          </p>
          <Button 
            variant="outline" 
            className="w-full border-primary/40 text-white hover:bg-primary hover:text-primary-foreground group/btn rounded-xl py-6"
          >
            Explore Counter Menu
            <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
          </Button>
        </div>

        {/* Sparkles on Hover */}
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <Sparkles className="text-gold animate-spin-slow" size={24} />
        </div>
      </div>
    </motion.div>
  );
}
