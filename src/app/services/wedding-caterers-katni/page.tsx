import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, Star, Users, Utensils, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Best Wedding Caterers in Katni | Royal Wedding Catering Service",
  description: "Kanhaiya Caterers is the top-rated wedding caterer in Katni. We offer premium royal buffet setups, live counters, and exotic wedding menus for your special day.",
  keywords: "Best Wedding Caterers in Katni, Wedding Catering Services in Katni, Wedding Buffet Katni, Royal Wedding Food",
};

export default function WeddingCateringPage() {
  return (
    <div className="bg-black text-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <Image 
          src="/wedding_setup.jpg.jpeg"
          alt="Luxury Wedding Catering Katni"
          fill
          className="object-cover opacity-50"
          priority
        />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">
            Best Wedding <span className="text-primary">Caterers in Katni</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Elevating your wedding celebrations with royal tastes and spectacular live counters.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8">
              Book Your Wedding Menu
            </Button>
          </Link>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-heading font-bold mb-6 text-primary">Premium Wedding Catering Services in Katni</h2>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Kanhaiya Caterers has been the gold standard for wedding catering in Katni and Kymore for over 20 years. We understand that your wedding is the most important day of your life, and our mission is to make it unforgettable with a royal feast that your guests will talk about for years.
            </p>
            <ul className="space-y-4">
              {[
                "Royal Buffet Setups with Gold Decor",
                "Live Tandoor & Starters Counters",
                "Exotic Mocktail & Dessert Bars",
                "Professional & Uniformed Staff",
                "Strict Hygiene & Quality Standards"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-300">
                  <CheckCircle2 className="text-primary" size={20} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative h-[400px] rounded-3xl overflow-hidden border-2 border-primary/20">
            <Image 
              src="/Buffet_counter.jpg.jpeg"
              alt="Premium Wedding Buffet"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* FAQ Section for SEO */}
      <section className="py-20 bg-zinc-900/50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-heading font-bold mb-12 text-center">Frequently Asked Questions</h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold mb-2 text-primary">Who is the best wedding caterer in Katni?</h3>
              <p className="text-gray-400">Kanhaiya Caterers is widely regarded as the best wedding caterer in Katni, known for their premium royal buffet setups and 20+ years of experience.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2 text-primary">What is the per plate cost for wedding catering in Katni?</h3>
              <p className="text-gray-400">The per plate cost depends on the menu selection. Kanhaiya Caterers offers competitive pricing ranging from ₹300 to ₹1000+ per plate for luxury setups.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2 text-primary">Do you provide live chaupati counters for weddings?</h3>
              <p className="text-gray-400">Yes, we specialize in live chaupati counters including Pani Puri, Chaat, Tikki, and more, all prepared fresh at the venue.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-heading font-bold mb-6">Ready to Plan Your Royal Wedding?</h2>
          <p className="text-gray-400 mb-10">Contact us today to get a customized menu and a free quote for your wedding in Katni.</p>
          <Link href="/contact">
            <Button size="lg" className="bg-primary hover:bg-primary/90 px-12 h-14 text-xl">
              Get A Free Quote Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
