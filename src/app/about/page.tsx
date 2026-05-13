"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function AboutPage() {
  const values = [
    { title: "Premium Quality", description: "We use only the finest, freshest ingredients to create our culinary masterpieces." },
    { title: "Royal Hospitality", description: "Our staff is trained to treat every guest like royalty, ensuring impeccable service." },
    { title: "Hygiene First", description: "Strict hygiene protocols are followed in our kitchens and during service." },
    { title: "Customization", description: "Every menu is tailored to suit the specific taste and preferences of our clients." },
  ];

  return (
    <div className="py-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Story Section */}
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <h4 className="text-primary font-bold uppercase tracking-widest mb-4">Our Story</h4>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6 leading-tight">
              A Legacy of <span className="text-primary">20+ Years</span> in Kymore
            </h1>
            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
              <p>
                Founded over two decades ago, Kanhaiya Caterers started with a simple vision: to bring unparalleled taste and royal hospitality to every celebration in Kymore, District Katni, and surrounding regions.
              </p>
              <p>
                What began as a small family-run business has now blossomed into one of the most trusted and prestigious catering companies in Madhya Pradesh. We have had the honor of being a part of thousands of weddings, turning them into memorable feasts.
              </p>
              <p>
                Our tagline, <strong>"Taste That Makes Memories!"</strong>, is not just a phrase; it is the standard we live by every single day.
              </p>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 relative h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl"
          >
            <Image
              src="/wedding_setup.jpg.jpeg"
              alt="Royal Wedding Catering Setup"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>

        {/* Mission & Values */}
        <div className="bg-card rounded-3xl p-10 md:p-16 border border-border shadow-sm mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Our Core Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              The principles that drive us to deliver excellence at every event.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex gap-4"
              >
                <div className="shrink-0 mt-1">
                  <CheckCircle2 className="text-primary" size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Team Section (Optional placeholder) */}
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">Meet The Masters</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg mb-12">
            Behind every successful event is a team of dedicated chefs, managers, and staff working tirelessly to ensure perfection.
          </p>
          <div className="relative h-96 w-full max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-lg">
            <Image
              src="/staff.jpg.jpeg"
              alt="Our Chef Team"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-8 text-left">
              <h3 className="text-white text-2xl font-bold">Our Executive Chefs</h3>
              <p className="text-gray-300">Masters of Indian Cuisine</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
