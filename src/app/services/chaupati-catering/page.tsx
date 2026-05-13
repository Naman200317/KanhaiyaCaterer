import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Utensils, Flame, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Desi Delights Counter | Street Food Catering in Katni",
  description: "Experience authentic Indian street food with Kanhaiya Caterers' Desi Delights Counter in Katni. Pani Puri, Chaat, Tikki, Pav Bhaji, and more.",
  keywords: "Street Food Catering Katni, Live Chaat Counter, Pani Puri Catering, Desi Delights",
};

export default function ChaupatiCateringPage() {
  return (
    <div className="bg-black text-white">
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <Image src="/chaupati.jpg.jpeg" alt="Desi Delights Counter" fill className="object-cover opacity-40" />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6"><span className="text-primary">Desi Delights</span> Counter</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">Bringing the authentic street flavors to your royal event.</p>
          <Link href="/contact"><Button size="lg" className="bg-primary hover:bg-primary/90">Book Desi Delights Counter</Button></Link>
        </div>
      </section>

      <section className="py-20 px-4 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-3xl font-heading font-bold mb-6 text-primary">Authentic Street Food Experience</h2>
          <p className="text-gray-400 mb-6">Our <strong>Desi Delights Counter</strong> setup is the highlight of every event. We serve fresh, hygienic, and mouth-watering street food that your guests will love.</p>
          <div className="grid grid-cols-2 gap-y-4">
            {["Live Pani Puri", "Special Aloo Tikki", "Mumbai Pav Bhaji", "Delhi Papdi Chaat", "Chinese Starters", "Italian Pasta Live"].map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-gray-300">
                <Flame className="text-primary" size={18} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="relative h-[350px] rounded-3xl overflow-hidden border-2 border-primary/20">
          <Image src="/chaupati2.jpg.jpeg" alt="Street Food Live" fill className="object-cover" />
        </div>
      </section>
    </div>
  );
}
