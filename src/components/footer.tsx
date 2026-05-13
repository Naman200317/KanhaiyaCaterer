import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail } from "lucide-react";
import { FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-16 pb-8 border-t-4 border-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Col */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary bg-white flex items-center justify-center shrink-0">
                <Image 
                  src="/logo.jpg" 
                  alt="Kanhaiya Caterers Logo" 
                  width={200} 
                  height={200} 
                  quality={100}
                  className="object-cover w-full h-full scale-125" 
                />
              </div>
              <div className="flex flex-col">
                <span className="font-heading text-3xl font-bold text-primary leading-none">Kanhaiya</span>
                <span className="text-xs uppercase tracking-[0.2em] text-white mt-1">Caterers</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Turning every celebration into a royal feast. With over 20 years of experience, we bring the finest culinary experiences to your special events.
            </p>
            <div className="flex space-x-4">
              <a href="https://instagram.com/wedding.caterer" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <FaInstagram size={18} />
              </a>

            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-heading font-semibold text-primary mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link href="/" className="text-gray-400 hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/about" className="text-gray-400 hover:text-white transition-colors">About</Link></li>
              <li><Link href="/services" className="text-gray-400 hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/menu" className="text-gray-400 hover:text-white transition-colors">Menu</Link></li>
              <li><Link href="/gallery" className="text-gray-400 hover:text-white transition-colors">Gallery</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-heading font-semibold text-primary mb-6">Our Services</h3>
            <ul className="space-y-3">
              <li className="text-gray-400">Wedding Catering</li>
              <li className="text-gray-400">Corporate Events</li>
              <li className="text-gray-400">Birthday Parties</li>
              <li className="text-gray-400">Ring Ceremonies</li>
              <li className="text-gray-400">Chaupati Setup</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-heading font-semibold text-primary mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-primary shrink-0 mt-1" size={20} />
                <a href="https://www.google.com/maps/search/?api=1&query=ACC+Murlidhar+Mandir,+Kymore,+Katni,+MP" target="_blank" rel="noopener noreferrer" className="text-gray-400 text-sm hover:text-white transition-colors hover:underline">
                  Near ACC Murlidhar Mandir,<br/>
                  Kymore, District Katni, Madhya Pradesh – 483880, India
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="text-primary shrink-0 mt-1" size={20} />
                <div className="flex flex-col gap-1">
                  <a href="tel:+919981636161" className="text-gray-400 text-sm hover:text-white transition-colors hover:underline">+91 99816 36161</a>
                  <a href="tel:+919993888315" className="text-gray-400 text-sm hover:text-white transition-colors hover:underline">+91 99938 88315</a>
                  <a href="tel:+919179898819" className="text-gray-400 text-sm hover:text-white transition-colors hover:underline">+91 91798 98819</a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-primary shrink-0" size={20} />
                <span className="text-gray-400 text-sm">wedding.caterer16@gmail.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Kanhaiya Caterers. All rights reserved.</p>
          <p>Designed with <span className="text-secondary">♥</span> for royal celebrations.</p>
        </div>
      </div>
    </footer>
  );
}
