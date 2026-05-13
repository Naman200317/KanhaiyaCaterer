"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

export default function BlogNewsletter() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter your email address.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success(data.message || "Thank you for subscribing! You'll receive our royal catering tips soon.");
        setEmail("");
      } else {
        toast.error(data.error || "Something went wrong. Please try again.");
      }
    } catch (error) {
      toast.error("Failed to connect to server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-24 p-12 bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/30 rounded-[2.5rem] text-center">
      <h2 className="text-3xl font-heading font-bold mb-4 text-white">Get Royal Catering Tips in Your Inbox</h2>
      <p className="text-gray-400 mb-8 max-w-xl mx-auto">Subscribe to our newsletter and get the latest menu ideas and event planning guides delivered to you.</p>
      <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
        <input 
          type="email" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your Email Address" 
          className="flex-grow bg-white/10 border border-white/20 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-primary"
          required
        />
        <Button 
          type="submit" 
          disabled={loading}
          className="bg-primary hover:bg-primary/90 px-8 py-4 h-auto font-bold min-w-[150px]"
        >
          {loading ? <Loader2 className="animate-spin" /> : "Subscribe Now"}
        </Button>
      </form>
    </div>
  );
}
