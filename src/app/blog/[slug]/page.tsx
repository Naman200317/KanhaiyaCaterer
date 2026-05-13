import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, User, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const posts: Record<string, any> = {
  "top-wedding-food-ideas": {
    title: "Top 10 Wedding Food Ideas for a Royal Indian Wedding",
    content: `
      <p>A royal Indian wedding is incomplete without a grand feast that delights the senses. In 2024, wedding food trends are leaning towards a mix of traditional royal cuisines and modern interactive live counters.</p>
      
      <h2>1. The Royal Buffet Setup</h2>
      <p>Luxury catering starts with presentation. Use gold-themed buffet stands and floral arrangements to create a visual spectacle.</p>
      
      <h2>2. Live Tandoor Station</h2>
      <p>Freshly baked naans and sizzling kebabs served straight from the clay oven are always a guest favorite.</p>
      
      <h2>3. Exotic Desserts</h2>
      <p>Moving beyond just Gulab Jamun, consider serving Kesari Rasmalai with edible gold leaf and Shahi Tukda with Rabri mousse.</p>
    `,
    image: "/wedding_setup.jpg.jpeg",
    date: "May 10, 2024",
    author: "Kanhaiya Caterers"
  },
  "how-to-choose-caterer": {
    title: "How to Choose the Best Caterer in Katni",
    content: `
      <p>Choosing the right caterer can make or break your event. Here are the key factors to consider when hiring a catering service in Katni or Kymore.</p>
      
      <h2>Experience and Reputation</h2>
      <p>Look for a caterer with at least 10-20 years of experience. Reputation in the local market is crucial for wedding services.</p>
      
      <h2>Menu Customization</h2>
      <p>A good caterer should be flexible enough to customize the menu according to your preferences and guest count.</p>
      
      <h2>Hygiene and Quality</h2>
      <p>Always visit the caterer's kitchen or check their recent event setups to ensure high hygiene standards.</p>
    `,
    image: "/staff.jpg.jpeg",
    date: "May 5, 2024",
    author: "Kanhaiya Caterers"
  },
  "art-of-live-chaupati": {
    title: "The Art of Live Chaupati Counters",
    content: `
      <p>Street food or 'Chaupati' counters are the heart of Indian wedding starters. Here is why you should include them in your menu.</p>
      
      <h2>Variety and Customization</h2>
      <p>From Pani Puri to Aloo Tikki, chaupati counters offer a variety of flavors that cater to everyone's taste buds.</p>
      
      <h2>Live Interaction</h2>
      <p>Guests love watching their food being prepared fresh. It adds an element of entertainment to the dining experience.</p>
    `,
    image: "/chaupati.jpg.jpeg",
    date: "April 28, 2024",
    author: "Kanhaiya Caterers"
  }
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = posts[slug];
  if (!post) return { title: "Post Not Found" };
  return {
    title: `${post.title} | Kanhaiya Caterers Blog`,
    description: post.content.substring(0, 160).replace(/<[^>]*>/g, ''),
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts[slug];

  if (!post) notFound();

  return (
    <div className="bg-black text-white py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Link href="/blog">
          <Button variant="link" className="text-primary p-0 mb-8 hover:text-white flex items-center gap-2">
            <ChevronLeft size={20} />
            Back to All Posts
          </Button>
        </Link>

        <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6 leading-tight">
          {post.title}
        </h1>

        <div className="flex items-center gap-6 text-gray-500 mb-12 border-b border-white/10 pb-6">
          <div className="flex items-center gap-2">
            <Calendar size={18} />
            {post.date}
          </div>
          <div className="flex items-center gap-2">
            <User size={18} />
            {post.author}
          </div>
        </div>

        <div className="relative h-[400px] md:h-[500px] rounded-[2.5rem] overflow-hidden mb-12 border border-white/10 shadow-2xl">
          <Image 
            src={post.image} 
            alt={post.title}
            fill
            className="object-cover"
          />
        </div>

        <div 
          className="prose prose-invert prose-gold max-w-none 
          prose-h2:text-primary prose-h2:font-heading prose-h2:mt-12
          prose-p:text-gray-400 prose-p:leading-loose prose-p:text-lg
          prose-li:text-gray-400 prose-li:text-lg"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        <div className="mt-20 pt-12 border-t border-white/10 text-center">
          <h3 className="text-2xl font-bold mb-6 text-gold">Want a similar menu for your wedding?</h3>
          <Link href="/contact">
            <Button size="lg" className="bg-primary hover:bg-primary/90 px-12 h-14 text-xl">
              Talk to Our Master Chef
            </Button>
          </Link>
        </div>

      </div>
    </div>
  );
}
