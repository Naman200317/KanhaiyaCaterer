"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { toast } from "sonner";
import { 
  Sparkles, 
  Users, 
  Utensils, 
  ChefHat, 
  Coffee, 
  IceCream, 
  Flame, 
  Download, 
  CheckCircle2, 
  Loader2,
  Calendar,
  IndianRupee
} from "lucide-react";
import jsPDF from "jspdf";

export default function AiMenuPlanner() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    eventType: "Wedding",
    guestCount: "",
    foodPreference: "Veg",
    serviceStyle: "Buffet",
    specialRequirements: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.guestCount) {
      toast.error("Please fill in name, phone and guest count");
      return;
    }
    
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/ai-menu", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (data.success) {
        setResult(data.data.generatedMenu);
        toast.success("AI Menu Generated Successfully!");
      } else {
        toast.error(data.error || "Failed to generate menu");
      }
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const downloadPDF = () => {
    if (!result) return;
    const doc = new jsPDF();
    
    doc.setFontSize(22);
    doc.setTextColor(128, 0, 0); // Maroon
    doc.text("Kanhaiya Caterers - AI Recommended Menu", 20, 20);
    
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text(`Event: ${formData.eventType}`, 20, 35);
    doc.text(`Guest Count: ${formData.guestCount}`, 20, 42);

    let y = 55;
    const addSection = (title: string, items: string[]) => {
      if (y > 250) {
        doc.addPage();
        y = 20;
      }
      doc.setFontSize(16);
      doc.setTextColor(212, 175, 55); // Gold
      doc.text(title, 20, y);
      y += 10;
      doc.setFontSize(12);
      doc.setTextColor(0, 0, 0);
      items.forEach(item => {
        doc.text(`• ${item}`, 25, y);
        y += 7;
      });
      y += 5;
    };

    addSection("Starters", result.starters);
    addSection("Main Course", result.mainCourse);
    addSection("Desserts", result.desserts);
    addSection("Live Counters / Chaupati", [...result.chaupati, ...result.liveCounters]);
    addSection("Mocktails", result.mocktails);

    doc.save(`Kanhaiya_Caterers_Menu_${formData.name}.pdf`);
  };

  return (
    <section id="ai-planner" className="py-24 bg-black text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-6"
          >
            <Sparkles size={18} className="animate-pulse" />
            <span className="text-sm font-bold uppercase tracking-widest">Powered by Advanced AI</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            AI Catering <span className="text-primary text-gold">Menu Planner</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Plan your royal feast in seconds. Our AI understands your event's theme and budget to curate the perfect culinary experience.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          
          {/* Form Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Card className="bg-white/5 border-white/10 backdrop-blur-md text-white">
              <CardHeader>
                <CardTitle className="text-2xl text-primary">Event Details</CardTitle>
                <CardDescription className="text-gray-400">Fill in the details for a personalized recommendation.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input 
                        id="name" name="name" placeholder="John Doe" 
                        className="bg-white/5 border-white/10 text-white"
                        value={formData.name} onChange={handleChange}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input 
                        id="phone" name="phone" placeholder="+91 00000 00000" 
                        className="bg-white/5 border-white/10 text-white"
                        value={formData.phone} onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="eventType">Event Type</Label>
                      <select 
                        id="eventType" name="eventType"
                        className="w-full bg-white/5 border border-white/10 rounded-md p-2 text-white h-10"
                        value={formData.eventType} onChange={handleChange}
                      >
                        <option className="bg-black" value="Wedding">Wedding</option>
                        <option className="bg-black" value="Birthday Party">Birthday Party</option>
                        <option className="bg-black" value="Retirement Party">Retirement Party</option>
                        <option className="bg-black" value="Corporate Event">Corporate Event</option>
                        <option className="bg-black" value="Ring Ceremony">Ring Ceremony</option>
                        <option className="bg-black" value="Other Party">Other Party</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="guestCount">Guest Count</Label>
                      <Input 
                        id="guestCount" name="guestCount" type="number" placeholder="500" 
                        className="bg-white/5 border-white/10 text-white"
                        value={formData.guestCount} onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="foodPreference">Food Preference</Label>
                      <select 
                        id="foodPreference" name="foodPreference"
                        className="w-full bg-white/5 border border-white/10 rounded-md p-2 text-white h-10"
                        value={formData.foodPreference} onChange={handleChange}
                      >
                        <option className="bg-black" value="Veg">Veg</option>
                        <option className="bg-black" value="Non-Veg">Non-Veg</option>
                        <option className="bg-black" value="Mixed">Mixed</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="serviceStyle">Service Style</Label>
                      <select 
                        id="serviceStyle" name="serviceStyle"
                        className="w-full bg-white/5 border border-white/10 rounded-md p-2 text-white h-10"
                        value={formData.serviceStyle} onChange={handleChange}
                      >
                        <option className="bg-black" value="Buffet">Buffet</option>
                        <option className="bg-black" value="Traditional Serving">Traditional Serving</option>
                        <option className="bg-black" value="Live Counters">Live Counters</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="specialRequirements">Special Requirements</Label>
                    <Textarea 
                      id="specialRequirements" name="specialRequirements" 
                      placeholder="Any specific dishes or themes..." 
                      className="bg-white/5 border-white/10 text-white min-h-[100px]"
                      value={formData.specialRequirements} onChange={handleChange}
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-14 text-lg font-bold flex gap-2"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="animate-spin" />
                        Generating Your Royal Menu...
                      </>
                    ) : (
                      <>
                        <Sparkles size={20} />
                        Generate AI Menu
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Results Container */}
          <div className="relative min-h-[600px]">
            <AnimatePresence mode="wait">
              {!result && !loading && (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center h-full text-center p-12 border-2 border-dashed border-white/10 rounded-3xl"
                >
                  <ChefHat size={80} className="text-white/20 mb-6" />
                  <h3 className="text-2xl font-bold text-gray-500 mb-2">Ready to Plan?</h3>
                  <p className="text-gray-600">Fill the form to see your AI-generated royal menu here.</p>
                </motion.div>
              )}

              {loading && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center h-full text-center space-y-8"
                >
                  <div className="relative">
                    <div className="w-24 h-24 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                    <Sparkles className="absolute inset-0 m-auto text-primary animate-pulse" size={40} />
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-2xl font-heading font-bold text-primary animate-pulse">Our AI Chefs are Cooking...</h3>
                    <p className="text-gray-400">Curating the finest dishes for your ${formData.eventType}</p>
                  </div>
                </motion.div>
              )}

              {result && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6"
                >
                  {/* Summary Header */}
                  <div className="bg-primary/20 border border-primary/30 p-6 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full overflow-hidden border border-primary bg-white flex items-center justify-center shrink-0">
                        <Image 
                          src="/logo.jpg" 
                          alt="KC Logo" 
                          width={200} 
                          height={200} 
                          quality={100}
                          className="object-cover w-full h-full"
                        />
                      </div>
                      <div>
                        <h4 className="font-bold text-xl">AI Recommended Menu</h4>
                        <p className="text-sm text-gray-300">Curated for your {formData.guestCount} guests</p>
                      </div>
                    </div>
                  </div>

                  {/* Menu Grid */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <MenuCard icon={<ChefHat size={20} />} title="Starters" items={result.starters} />
                    <MenuCard icon={<Utensils size={20} />} title="Main Course" items={result.mainCourse} />
                    <MenuCard icon={<Coffee size={20} />} title="Live & Chaupati" items={[...result.chaupati, ...result.liveCounters]} />
                    <MenuCard icon={<IceCream size={20} />} title="Desserts & Drinks" items={[...result.desserts, ...result.mocktails]} />
                  </div>

                  {/* Tips Card */}
                  <Card className="bg-white/5 border-white/10 text-white">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg flex items-center gap-2 text-primary">
                        <Flame size={20} />
                        Catering Tips for You
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {result.tips.map((tip: string, i: number) => (
                          <li key={i} className="text-sm text-gray-400 flex items-start gap-2">
                            <CheckCircle2 size={14} className="text-primary mt-1 shrink-0" />
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>

                  {/* Actions */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button 
                      onClick={() => {
                        const rawMessage = `Hello Kanhaiya Caterers, I want to book a menu for my event.\n\n` +
                          `*Event Details:*\n` +
                          `- Name: ${formData.name}\n` +
                          `- Event: ${formData.eventType}\n` +
                          `- Guests: ${formData.guestCount}\n` +
                          `- Preference: ${formData.foodPreference}\n\n` +
                          `*FULL SUGGESTED MENU:*\n\n` +
                          `*Starters:*\n- ${result.starters.join("\n- ")}\n\n` +
                          `*Main Course:*\n- ${result.mainCourse.join("\n- ")}\n\n` +
                          `*Live & Chaupati:*\n- ${[...result.chaupati, ...result.liveCounters].join("\n- ")}\n\n` +
                          `*Desserts & Drinks:*\n- ${[...result.desserts, ...result.mocktails].join("\n- ")}\n\n` +
                          `Please provide a final quote.`;
                        
                        const encodedMessage = encodeURIComponent(rawMessage);
                        window.open(`https://wa.me/919981636161?text=${encodedMessage}`, "_blank");
                      }} 
                      className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 h-14 text-lg font-bold"
                    >
                      Book on WhatsApp
                    </Button>
                    <Button variant="outline" onClick={downloadPDF} className="flex-1 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors gap-2 h-14 text-lg font-bold">
                      <Download size={18} />
                      Download PDF
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function MenuCard({ icon, title, items }: { icon: any, title: string, items: string[] }) {
  return (
    <Card className="bg-white/5 border-white/10 text-white h-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-md flex items-center gap-2 text-primary">
          {icon}
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-1">
          {items.map((item, i) => (
            <li key={i} className="text-sm text-gray-400 flex items-center gap-2">
              <div className="w-1 h-1 rounded-full bg-primary" />
              {item}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
