"use client";

import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  return (
    <div className="fixed bottom-6 right-6 z-50 group">
      {/* Tooltip */}
      <div className="absolute bottom-full mb-3 right-0 bg-black text-white text-xs py-2 px-4 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-xl">
        Get Instant Quote on WhatsApp
        <div className="absolute top-full right-5 border-8 border-transparent border-t-black"></div>
      </div>

      <motion.a
        href={`https://wa.me/919981636161?text=${encodeURIComponent(
          "Hello Kanhaiya Caterers,\nI want catering service for my event.\n\nEvent Type:\nGuest Count:\nDate:\nLocation:"
        )}`}
        target="_blank"
        rel="noreferrer"
        className="flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-green-500/40 hover:bg-[#22c35e] transition-all duration-300 relative"
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, scale: 0.5, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ 
          type: "spring",
          stiffness: 260,
          damping: 20 
        }}
      >
        {/* Ripple Effect */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25"></span>
        <FaWhatsapp size={35} className="relative z-10" />
      </motion.a>
    </div>
  );
}
