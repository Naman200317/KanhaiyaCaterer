"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Info, CheckSquare, Square, Coffee, UtensilsCrossed, ChefHat, Leaf, IceCream, Flame, Waves, Zap, Sparkles, Utensils } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";

const menuCategories = [
  {
    title: "Welcome Drinks & Mocktails",
    icon: <Coffee className="text-primary" size={24} />,
    items: ["Fresh Fruit Juices", "Virgin Mojito", "Blue Lagoon", "Aam Panna", "Jaljeera", "Cold Coffee", "Fruit Punch", "Litchi Delight"]
  },
  {
    title: "Starters (Vegetarian)",
    icon: <UtensilsCrossed className="text-primary" size={24} />,
    items: ["Paneer Tikka", "Malai Paneer Tikka", "Hara Bhara Kebab", "Chilly Paneer", "Veg Manchurian", "Crispy Corn", "Spring Rolls", "Mushroom Tikka", "Dahi Ke Kebab"]
  },
  {
    title: "Main Course",
    icon: <ChefHat className="text-primary" size={24} />,
    items: ["Dal Makhani", "Yellow Dal Tadka", "Shahi Paneer", "Kadai Paneer", "Paneer Butter Masala", "Malai Kofta", "Mix Veg", "Dum Aloo", "Govind Gatta Curry", "Bhindi Masala"]
  },
  {
    title: "Breads (Roti/Naan)",
    icon: <Zap className="text-primary" size={24} />,
    items: ["Tandoori Roti", "Butter Naan", "Garlic Naan", "Missi Roti", "Lachha Paratha", "Stuffed Kulcha", "Puri"]
  },
  {
    title: "Rice & Biryani",
    icon: <Waves className="text-primary" size={24} />,
    items: ["Jeera Rice", "Steamed Rice", "Veg Pulao", "Peas Pulao", "Hyderabadi Veg Biryani", "Kashmiri Pulao"]
  },
  {
    title: "Salads & Raita",
    icon: <Leaf className="text-primary" size={24} />,
    items: ["Green Salad", "Russian Salad", "Macaroni Salad", "Boondi Raita", "Mix Veg Raita", "Pineapple Raita", "Dahi Vada"]
  },
  {
    title: "Desserts",
    icon: <IceCream className="text-primary" size={24} />,
    items: ["Gulab Jamun", "Rasgulla", "Moong Dal Halwa", "Gajar Ka Halwa", "Ice Cream (Various Flavors)", "Jalebi with Rabri", "Fruit Custard", "Rasmalai"]
  },
  {
    title: "Live Counters & Chaat",
    icon: <Flame className="text-primary" size={24} />,
    items: ["Pani Puri", "Aloo Tikki Chaat", "Dahi Puri", "Pav Bhaji", "Chola Bhatura", "Pasta Counter", "Dosa Counter", "Live Pizza"]
  }
];

export default function MenuPage() {
  const router = useRouter();
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [customItemInput, setCustomItemInput] = useState("");
  const [customItems, setCustomItems] = useState<string[]>([]);

  const toggleItem = (item: string) => {
    if (selectedItems.includes(item)) {
      setSelectedItems(selectedItems.filter((i) => i !== item));
    } else {
      setSelectedItems([...selectedItems, item]);
    }
  };

  const handleAddCustomItem = () => {
    if (customItemInput.trim() && !customItems.includes(customItemInput.trim())) {
      setCustomItems([...customItems, customItemInput.trim()]);
      setCustomItemInput("");
    }
  };

  const removeCustomItem = (item: string) => {
    setCustomItems(customItems.filter((i) => i !== item));
  };

  const handleRequestQuote = () => {
    if (selectedItems.length === 0 && customItems.length === 0) {
      alert("Please select at least one item to get a quote.");
      return;
    }

    let formattedMessage = "";

    menuCategories.forEach((category) => {
      const itemsInThisCategory = category.items.filter((item) => 
        selectedItems.includes(item)
      );

      if (itemsInThisCategory.length > 0) {
        formattedMessage += `${category.title}: ${itemsInThisCategory.join(", ")}\n\n`;
      }
    });

    if (customItems.length > 0) {
      formattedMessage += `Other Custom Dishes: ${customItems.join(", ")}\n\n`;
    }

    router.push(`/contact?menu=${encodeURIComponent(formattedMessage.trim())}`);
  };

  return (
    <div className="py-20 bg-muted/20 min-h-screen relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6"
          >
            <Sparkles size={16} />
            <span className="text-xs font-bold uppercase tracking-widest">Royal Experience</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-heading font-bold text-foreground mb-6"
          >
            Craft Your <span className="text-primary">Perfect Menu</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            Choose from our exquisite collection of authentic flavors and create a customized dining experience for your royal celebration.
          </motion.p>
        </div>

        <div className="space-y-16 mb-20">
          {menuCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="relative"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="bg-primary/10 p-3 rounded-2xl border border-primary/20 shadow-sm">
                  {category.icon}
                </div>
                <div>
                  <h3 className="text-2xl md:text-3xl font-heading font-bold text-foreground">
                    {category.title}
                  </h3>
                  <div className="h-1 w-20 bg-primary mt-1 rounded-full opacity-30" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {category.items.map((item, itemIndex) => {
                  const isSelected = selectedItems.includes(item);
                  return (
                    <motion.div 
                      key={itemIndex}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => toggleItem(item)}
                      className={`flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-all border-2 ${
                        isSelected 
                          ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/20" 
                          : "bg-card border-border hover:border-primary/50 text-foreground shadow-sm"
                      }`}
                    >
                      <div className={`shrink-0 w-6 h-6 rounded-lg flex items-center justify-center border ${
                        isSelected ? "bg-white/20 border-white" : "bg-muted border-border"
                      }`}>
                        {isSelected && <CheckSquare size={14} className="text-white" />}
                      </div>
                      <span className="font-semibold text-sm md:text-base">{item}</span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Custom Item Adder */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card rounded-[2.5rem] border-2 border-primary/20 shadow-xl p-10 mb-20 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <Utensils size={120} className="text-primary" />
          </div>
          
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-heading font-bold text-primary mb-4">
              Looking for Something Specific?
            </h3>
            <p className="text-muted-foreground mb-8 max-w-xl">
              If your favorite dish isn't listed above, please add it here. We love creating custom recipes for our clients!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Input 
                placeholder="e.g. Special Regional Curry, Exotic Fruit Salad" 
                value={customItemInput}
                onChange={(e) => setCustomItemInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAddCustomItem()}
                className="flex-1 h-14 rounded-xl border-border text-lg"
              />
              <Button onClick={handleAddCustomItem} size="lg" className="h-14 px-10 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-lg">
                Add To My Menu
              </Button>
            </div>
            
            {customItems.length > 0 && (
              <div className="flex flex-wrap gap-3">
                {customItems.map((item, idx) => (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    key={idx} 
                    className="bg-primary/10 border border-primary/30 text-primary px-5 py-2.5 rounded-xl flex items-center gap-3 group"
                  >
                    <CheckSquare size={16} />
                    <span className="font-bold">{item}</span>
                    <button onClick={() => removeCustomItem(item)} className="text-primary/50 hover:text-red-500 transition-colors">
                      <Square size={14} className="fill-current" />
                    </button>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </motion.div>

        {/* Sticky Bottom Bar */}
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[95%] max-w-4xl bg-card/80 backdrop-blur-xl border border-primary/20 p-5 rounded-3xl shadow-2xl z-40 md:relative md:bottom-0 md:left-0 md:translate-x-0 md:w-full md:bg-muted/50 md:backdrop-blur-none md:border-none md:p-10 md:shadow-none md:mt-20 md:mx-auto">
          <div className="flex flex-col items-center justify-center text-center gap-6">
            <div className="space-y-1">
              <p className="text-foreground font-medium text-lg md:text-2xl flex items-center justify-center gap-3">
                Selection Summary: <span className="text-primary font-black text-3xl">{selectedItems.length + customItems.length}</span> items
              </p>
              <p className="text-muted-foreground text-sm md:text-base">
                Final price will be calculated based on your custom selection.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center">
              <Button 
                onClick={handleRequestQuote}
                size="lg"
                className="w-full sm:w-auto text-xl h-16 px-16 bg-primary text-primary-foreground hover:bg-primary/90 shadow-xl shadow-primary/20 rounded-2xl font-black tracking-tight transition-transform active:scale-95"
              >
                REQUEST CUSTOM QUOTE
              </Button>
            </div>
            
            <div className="flex items-center justify-center gap-2 text-muted-foreground text-xs md:text-sm">
              <Info size={16} className="text-primary shrink-0" />
              <span>We usually respond with a detailed quote within 2-4 business hours.</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
