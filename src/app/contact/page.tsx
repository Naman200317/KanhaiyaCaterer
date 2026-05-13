"use client";

import { useState, useEffect, Suspense } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, CheckCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { useSearchParams } from "next/navigation";

function ContactForm() {
  const searchParams = useSearchParams();
  const packageParam = searchParams.get("package");
  const menuParam = searchParams.get("menu");
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    eventType: "",
    guestCount: "",
    eventDate: "",
    eventLocation: "",
    message: packageParam 
      ? `I am interested in the ${packageParam}.` 
      : menuParam 
        ? `I would like a custom quote for the following menu items:\n\n${menuParam}` 
        : "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          guestCount: Number(formData.guestCount),
        }),
      });

      if (res.ok) {
        setSuccess(true);
        toast.success("Inquiry sent successfully! We will contact you soon.");
        setFormData({
          name: "", phone: "", email: "", eventType: "", guestCount: "", eventDate: "", eventLocation: "", message: "",
        });
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    } catch (error) {
      toast.error("An error occurred. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-2xl p-8 text-center"
      >
        <CheckCircle className="mx-auto text-green-500 mb-4" size={64} />
        <h3 className="text-2xl font-heading font-bold text-green-800 dark:text-green-400 mb-2">Request Received!</h3>
        <p className="text-green-700 dark:text-green-500 mb-6">
          Thank you for choosing Kanhaiya Caterers. Our team will review your requirements and get back to you with a royal quote shortly.
        </p>
        <Button onClick={() => setSuccess(false)} variant="outline" className="border-green-500 text-green-700 hover:bg-green-50 dark:text-green-400 dark:hover:bg-green-900/40">
          Send Another Inquiry
        </Button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-card p-8 rounded-2xl shadow-lg border border-border">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="name">Full Name *</Label>
          <Input id="name" name="name" required value={formData.name} onChange={handleChange} placeholder="Enter your full name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number *</Label>
          <Input id="phone" name="phone" required value={formData.phone} onChange={handleChange} placeholder="e.g. +91 00000 00000" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="email">Email Address *</Label>
          <Input id="email" name="email" type="email" required value={formData.email} onChange={handleChange} placeholder="yourname@email.com" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="eventType">Event Type *</Label>
          <select 
            id="eventType" 
            name="eventType" 
            required 
            value={formData.eventType} 
            onChange={handleChange}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <option value="" disabled>Select Event Type</option>
            <option value="Wedding">Wedding</option>
            <option value="Reception">Reception</option>
            <option value="Ring Ceremony">Ring Ceremony</option>
            <option value="Birthday Party">Birthday Party</option>
            <option value="Corporate Event">Corporate Event</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="guestCount">Expected Guest Count *</Label>
          <Input id="guestCount" name="guestCount" type="number" required min="50" value={formData.guestCount} onChange={handleChange} placeholder="e.g. 500" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="eventDate">Event Date *</Label>
          <Input 
            id="eventDate" 
            name="eventDate" 
            type="date" 
            required 
            min={new Date().toISOString().split('T')[0]} 
            value={formData.eventDate} 
            onChange={handleChange} 
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="eventLocation">Event Location / Venue *</Label>
        <Input id="eventLocation" name="eventLocation" required value={formData.eventLocation} onChange={handleChange} placeholder="Venue Name, City" />
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Additional Requirements / Message</Label>
        <Textarea 
          id="message" 
          name="message" 
          rows={4} 
          value={formData.message} 
          onChange={handleChange} 
          placeholder="Tell us more about your royal event, theme preferences, or specific menu requirements..." 
        />
      </div>

      <Button type="submit" className="w-full h-12 text-lg bg-primary text-primary-foreground hover:bg-primary/90" disabled={loading}>
        {loading ? "Submitting..." : "Request A Quote"}
      </Button>
    </form>
  );
}

export default function ContactPage() {
  return (
    <div className="py-20 bg-muted/20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h4 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-primary font-bold uppercase tracking-widest mb-4"
          >
            Get In Touch
          </motion.h4>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6"
          >
            Book Your Royal Feast
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            Fill out the form below with your event details, and our catering experts will get back to you with a customized proposal.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1 space-y-8"
          >
            <div className="bg-card p-6 rounded-2xl border border-border shadow-sm flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-full shrink-0">
                <MapPin className="text-primary" size={24} />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg mb-1">Our Location</h3>
                <a href="https://www.google.com/maps/search/?api=1&query=ACC+Murlidhar+Mandir,+Kymore,+Katni,+MP" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors hover:underline block mt-1">
                  Near ACC Murlidhar Mandir,<br/>
                  Kymore, District Katni, Madhya Pradesh – 483880, India
                </a>
              </div>
            </div>

            <div className="bg-card p-6 rounded-2xl border border-border shadow-sm flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-full shrink-0">
                <Phone className="text-primary" size={24} />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-heading font-bold text-lg mb-1">Phone Number</h3>
                <a href="tel:+919981636161" className="text-muted-foreground hover:text-primary transition-colors hover:underline block">+91 99816 36161</a>
                <a href="tel:+919993888315" className="text-muted-foreground hover:text-primary transition-colors hover:underline block">+91 99938 88315</a>
                <a href="tel:+919179898819" className="text-muted-foreground hover:text-primary transition-colors hover:underline block">+91 91798 98819</a>
              </div>
            </div>

            <div className="bg-card p-6 rounded-2xl border border-border shadow-sm flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-full shrink-0">
                <Mail className="text-primary" size={24} />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg mb-1">Email Address</h3>
                <p className="text-muted-foreground">wedding.caterer16@gmail.com</p>
              </div>
            </div>

            <div className="bg-card p-6 rounded-2xl border border-border shadow-sm flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-full shrink-0">
                <Clock className="text-primary" size={24} />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg mb-1">Business Hours</h3>
                <p className="text-sm text-muted-foreground whitespace-nowrap">Monday - Sunday: 9:00 AM - 9:00 PM</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <Suspense fallback={<div className="h-96 flex items-center justify-center bg-card rounded-2xl"><div className="animate-pulse">Loading form...</div></div>}>
              <ContactForm />
            </Suspense>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
