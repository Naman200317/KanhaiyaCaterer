"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChefHat, Users, Star, Utensils, MapPin, Sparkles, ArrowRight } from "lucide-react";

export default function Home() {
  const stats = [
    { icon: <ChefHat className="text-primary" size={40} />, count: "20+", label: "Years Experience" },
    { icon: <Users className="text-primary" size={40} />, count: "500+", label: "Events Catered" },
    { icon: <Star className="text-primary" size={40} />, count: "10k+", label: "Happy Guests" },
    { icon: <Utensils className="text-primary" size={40} />, count: "150+", label: "Menu Items" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/wedding_setup.jpg.jpeg"
            alt="Royal Wedding Catering"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex justify-center mb-6">
              <a 
                href="https://www.google.com/maps/search/?api=1&query=ACC+Murlidhar+Mandir,+Kymore,+Katni,+MP" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-6 py-2 flex items-center gap-2 text-white/90 text-sm font-medium hover:bg-white/20 transition-all hover:scale-105 active:scale-95"
              >
                <MapPin size={16} className="text-primary" />
                <span>Kymore, Katni, Madhya Pradesh</span>
              </a>
            </div>

            <h2 className="text-primary font-heading tracking-widest uppercase text-sm md:text-base font-bold mb-4">
              Welcome to Kanhaiya Caterers
            </h2>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6 leading-tight">
              Turning Every Celebration <br/> Into A <span className="text-primary">Royal Feast</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10">
              Experience the pinnacle of culinary excellence with Kymore's most prestigious event and wedding catering service.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact">
                <Button size="lg" className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 h-14">
                  Book Catering
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" className="w-full sm:w-auto bg-white text-black hover:bg-gray-100 text-lg px-8 h-14">
                  Get Free Quote
                </Button>
              </Link>
              <Link href="/gallery">
                <Button size="lg" variant="link" className="w-full sm:w-auto text-white hover:text-primary text-lg">
                  View Gallery →
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* AI Planner Promo */}
      <section className="py-24 bg-black relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/30 rounded-[2.5rem] p-10 md:p-16 flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-2/3">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary mb-6">
                <Sparkles size={18} />
                <span className="text-xs font-bold uppercase tracking-[0.2em]">New Feature</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6">
                Plan Your Royal Menu with <br/> <span className="text-primary italic">Artificial Intelligence</span>
              </h2>
              <p className="text-gray-300 text-lg mb-8 max-w-2xl leading-relaxed">
                Confused about the menu? Let our smart AI planner suggest the most delicious combinations based on your budget, guest count, and event type.
              </p>
              <Link href="/ai-planner">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-10 text-lg font-bold group">
                  Try AI Menu Planner
                  <Sparkles className="ml-2 group-hover:rotate-12 transition-transform" />
                </Button>
              </Link>
            </div>
            <div className="lg:w-1/3 flex justify-center">
              <div className="relative">
                <div className="w-64 h-64 rounded-full border-2 border-primary/30 flex items-center justify-center animate-[spin_10s_linear_infinite]">
                   <ChefHat size={100} className="text-primary/20" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="bg-primary/10 p-8 rounded-full backdrop-blur-xl border border-primary/20">
                     <ChefHat size={80} className="text-primary" />
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center p-6 bg-white dark:bg-card rounded-2xl shadow-sm border border-border"
              >
                <div className="mb-4 p-4 bg-primary/10 rounded-full">
                  {stat.icon}
                </div>
                <h3 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-2">
                  {stat.count}
                </h3>
                <p className="text-muted-foreground font-medium">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Snippet */}
      <section className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2 relative"
            >
              <div className="relative h-[600px] w-full rounded-2xl overflow-hidden">
                <Image
                  src="/chaupati.jpg.jpeg"
                  alt="Delicious Catering Food"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-black p-8 rounded-2xl hidden md:block">
                <h3 className="text-primary text-5xl font-heading font-bold mb-2">20+</h3>
                <p className="text-white text-lg font-medium">Years of<br/>Excellence</p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              <h4 className="text-primary font-bold uppercase tracking-widest mb-4">Our Story</h4>
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
                A Legacy of Taste & <br/> Royal Hospitality
              </h2>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                At Kanhaiya Caterers, we believe that food is the soul of any celebration. With over two decades of culinary expertise, we have been crafting unforgettable dining experiences for weddings, corporate events, and grand parties across Madhya Pradesh.
              </p>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                Our dedicated team of master chefs and hospitality professionals ensure that every dish is prepared with the finest ingredients and served with elegance.
              </p>
              
              <Link href="/about">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-8">
                  Discover Our Journey
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
