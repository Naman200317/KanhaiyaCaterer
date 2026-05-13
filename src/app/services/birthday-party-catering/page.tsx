import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Cake, Gift, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Birthday Party Catering in Katni | Delicious Food Packages",
  description: "Make your birthday special with Kanhaiya Caterers. We provide delicious birthday catering packages in Katni with kids-special menus and live snack counters.",
  keywords: "Birthday Party Catering Katni, Birthday Food Packages, Kids Party Menu, Small Party Catering Katni",
};

export default function BirthdayCateringPage() {
  return (
    <div className="bg-black text-white">
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <Image src="/buffet_counter3.jpg.jpeg" alt="Birthday Party Catering" fill className="object-cover opacity-40" />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">Birthday Party <span className="text-primary">Catering</span></h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">Delicious menus and fun live counters for all age groups.</p>
          <Link href="/contact"><Button size="lg" className="bg-primary hover:bg-primary/90">Get Birthday Menu</Button></Link>
        </div>
      </section>

      <section className="py-20 px-4 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-3xl font-heading font-bold mb-6 text-primary">Memorable Birthday Catering in Katni</h2>
          <p className="text-gray-400 mb-6">From small house parties to large birthday bashes, we provide customized catering solutions that fit your budget and taste.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {["Kids Special Menu", "Live Burger & Pasta", "Mini Starters", "Dessert Bars", "Popcorn & Candy", "Themed Decorations"].map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-gray-300">
                <CheckCircle2 className="text-primary" size={18} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="relative h-[350px] rounded-3xl overflow-hidden border-2 border-primary/20">
          <Image src="/chaupati2.jpg.jpeg" alt="Birthday Snacks" fill className="object-cover" />
        </div>
      </section>
    </div>
  );
}
