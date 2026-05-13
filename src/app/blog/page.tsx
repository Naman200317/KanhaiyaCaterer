import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, User, ArrowRight, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import BlogNewsletter from "@/components/blog-newsletter";

export const metadata: Metadata = {
  title: "Catering Blog | Wedding Food Ideas & Tips | Kanhaiya Caterers",
  description: "Read the latest tips on wedding catering, buffet menu ideas, and how to plan the perfect royal feast for your event in Katni.",
};

const blogPosts = [
  {
    title: "Top 10 Wedding Food Ideas for a Royal Indian Wedding",
    description: "Discover the most popular and luxurious food items that can make your wedding menu stand out in 2024.",
    image: "/wedding_setup.jpg.jpeg",
    date: "May 10, 2024",
    author: "Kanhaiya Caterers",
    slug: "top-wedding-food-ideas"
  },
  {
    title: "How to Choose the Best Caterer in Katni",
    description: "A complete guide on what to look for when hiring a catering service for your special event.",
    image: "/staff.jpg.jpeg",
    date: "May 5, 2024",
    author: "Kanhaiya Caterers",
    slug: "how-to-choose-caterer"
  },
  {
    title: "The Art of Live Chaupati Counters",
    description: "Why live street food counters are becoming a must-have for modern Indian weddings.",
    image: "/chaupati.jpg.jpeg",
    date: "April 28, 2024",
    author: "Kanhaiya Caterers",
    slug: "art-of-live-chaupati"
  }
];

export default function BlogPage() {
  return (
    <div className="bg-black text-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-6">
            <BookOpen size={18} />
            <span className="text-sm font-bold uppercase tracking-widest">Our Journal</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">
            Catering <span className="text-primary">Insights & Tips</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Stay updated with the latest trends in wedding food, event planning, and royal culinary experiences.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <div key={index} className="group bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:border-primary/50 transition-all duration-500">
              <div className="relative h-64 overflow-hidden">
                <Image 
                  src={post.image} 
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-4 py-1 rounded-full text-xs font-bold">
                  Catering
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                  <span className="flex items-center gap-1">
                    <Calendar size={14} />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <User size={14} />
                    {post.author}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors leading-tight">
                  {post.title}
                </h3>
                <p className="text-gray-400 text-sm mb-6 line-clamp-3">
                  {post.description}
                </p>
                <Link href={`/blog/${post.slug}`}>
                  <Button variant="link" className="p-0 text-primary hover:text-white group/btn">
                    Read Full Article
                    <ArrowRight size={16} className="ml-2 group-hover/btn:translate-x-2 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        <BlogNewsletter />

      </div>
    </div>
  );
}
