import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Utensils, Star, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Premium Wedding Buffet Services in Katni | Royal Dining",
  description: "Luxury wedding buffet services in Katni by Kanhaiya Caterers. Elegant presentation, multi-cuisine menus, and impeccable service.",
  keywords: "Wedding Buffet Katni, Luxury Dining Catering, Premium Buffet Setup, Wedding Food Service",
};

export default function WeddingBuffetPage() {
  return (
    <div className="bg-black text-white">
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <Image src="/Buffet_counter2.jpg.jpeg" alt="Wedding Buffet Services" fill className="object-cover opacity-40" />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">Premium <span className="text-primary">Wedding Buffet</span></h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">A feast for the senses with elegant presentation and royal taste.</p>
          <Link href="/contact"><Button size="lg" className="bg-primary hover:bg-primary/90">View Buffet Menus</Button></Link>
        </div>
      </section>

      <section className="py-20 px-4 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-3xl font-heading font-bold mb-6 text-primary">Luxury Dining Experience</h2>
          <p className="text-gray-400 mb-6">Our wedding buffet is designed to be the centerpiece of your event. With elegant gold-themed setups and a wide variety of cuisines, we ensure every guest has a royal dining experience.</p>
          <ul className="space-y-4 text-gray-300">
            <li className="flex items-center gap-3"><CheckCircle2 className="text-primary" /> Multi-Cuisine Main Course</li>
            <li className="flex items-center gap-3"><CheckCircle2 className="text-primary" /> Designer Crockery & Cutlery</li>
            <li className="flex items-center gap-3"><CheckCircle2 className="text-primary" /> Uniformed & Disciplined Service Staff</li>
            <li className="flex items-center gap-3"><CheckCircle2 className="text-primary" /> Elegant Flower & Light Decor for Buffet</li>
          </ul>
        </div>
        <div className="relative h-[400px] rounded-3xl overflow-hidden border-2 border-primary/20">
          <Image src="/Buffet_counter.jpg.jpeg" alt="Luxury Buffet Setup" fill className="object-cover" />
        </div>
      </section>
    </div>
  );
}
