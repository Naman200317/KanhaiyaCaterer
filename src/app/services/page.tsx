"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Cake, PartyPopper, Utensils, Grape, Tent } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    title: "Wedding Catering",
    description: "Grand feasts for your special day with multi-cuisine options, live counters, and VIP service.",
    icon: <Utensils className="text-primary" size={32} />,
    image: "/wedding_setup.jpg.jpeg",
  },
  {
    title: "Corporate Events",
    description: "Professional catering for seminars, product launches, and annual corporate gatherings.",
    icon: <PartyPopper className="text-primary" size={32} />,
    image: "/Wedding_setup2.jpg.jpeg",
  },
  {
    title: "Birthday Parties",
    description: "Fun, exciting menus perfect for kids and adults alike, including specialized dessert bars.",
    icon: <Cake className="text-primary" size={32} />,
    image: "/buffet_counter3.jpg.jpeg",
  },
  {
    title: "Ring Ceremony",
    description: "Elegant setups for your engagement with exotic mocktails and premium starters.",
    icon: <Grape className="text-primary" size={32} />,
    image: "/Wedding_setup3.jpg.jpeg",
  },
  {
    title: "Desi Delights Counter",
    description: "Live Indian street food counters bringing the authentic taste of desi street food to your event.",
    icon: <Tent className="text-primary" size={32} />,
    image: "/chaupati.jpg.jpeg",
  },
];

export default function ServicesPage() {
  return (
    <div className="py-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h4 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-primary font-bold uppercase tracking-widest mb-4"
          >
            What We Do
          </motion.h4>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6"
          >
            Our Premium Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            From intimate gatherings to royal weddings, we offer comprehensive catering solutions tailored to your unique requirements.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-lg transition-all group flex flex-col md:flex-row"
            >
              <div className="md:w-2/5 relative h-64 md:h-auto overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-8 md:w-3/5 flex flex-col justify-center">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-heading font-bold text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-6">{service.description}</p>
                <Link href={`/contact?package=${service.title.replace(" ", "+")}`} className="mt-auto inline-flex items-center text-primary font-semibold hover:text-primary/80 transition-colors">
                  Book This Service <ArrowRight size={18} className="ml-2" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-20 bg-muted rounded-3xl p-10 text-center">
          <h3 className="text-3xl font-heading font-bold mb-4">Looking for something else?</h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">We also provide customized services like special dietary menus, live fruit counters, mocktail setups, and more.</p>
          <Link href="/contact">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-8 text-lg">
              Contact Us For Custom Menu
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
