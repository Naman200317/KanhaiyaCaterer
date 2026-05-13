"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Play, Volume2, VolumeX } from "lucide-react";

export default function FloatingReel() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentReel, setCurrentReel] = useState(0);

  const reels = [
    {
      src: "/reel.mp4",
      title: "Royal Buffet Setup",
      desc: "Experience the grand culinary presentation."
    },
    {
      src: "/reel2.mp4",
      title: "Signature Dishes",
      desc: "Taste the tradition of Katni."
    },
    {
      src: "/reel3.mp4",
      title: "Royal Guest Experience",
      desc: "Exceptional service for your special day."
    }
  ];

  const nextReel = () => {
    setCurrentReel((prev) => (prev + 1) % reels.length);
  };

  return (
    <div className="fixed bottom-6 left-6 z-[60] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50, x: -50 }}
            animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50, x: -50 }}
            className="mb-4 relative w-[280px] h-[480px] md:w-[320px] md:h-[560px] bg-black rounded-3xl overflow-hidden shadow-2xl border-4 border-primary/20"
          >
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 z-20 bg-black/50 backdrop-blur-md p-2 rounded-full text-white hover:bg-black/70 transition-colors"
            >
              <X size={20} />
            </button>

            {/* Mute Button */}
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="absolute bottom-4 right-4 z-20 bg-black/50 backdrop-blur-md p-2 rounded-full text-white hover:bg-black/70 transition-colors"
            >
              {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </button>

            {/* Next Video Button (Overlay) */}
            <button
              onClick={nextReel}
              className="absolute bottom-4 left-4 z-20 bg-primary/80 backdrop-blur-md px-4 py-2 rounded-full text-primary-foreground text-xs font-bold hover:bg-primary transition-colors"
            >
              Next Reel
            </button>

            {/* Video */}
            <video
              key={reels[currentReel].src}
              src={reels[currentReel].src}
              autoPlay
              loop
              muted={isMuted}
              playsInline
              preload="auto"
              className="w-full h-full object-cover contrast-[1.05] brightness-[1.05]"
              style={{ filter: "contrast(1.05) brightness(1.05) saturate(1.1)" }}
            />

            {/* Overlay Info */}
            <div className="absolute bottom-0 left-0 w-full p-6 pb-16 bg-gradient-to-t from-black/90 to-transparent z-10">
              <h4 className="text-white font-bold text-lg mb-1">{reels[currentReel].title}</h4>
              <p className="text-gray-300 text-sm">{reels[currentReel].desc}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Trigger Bubble */}
      {!isOpen && (
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(true)}
          className="relative cursor-pointer group"
        >
          <div className="absolute -inset-2 bg-primary/20 rounded-full blur-xl group-hover:bg-primary/30 transition-all duration-500 animate-pulse" />
          <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-4 border-primary shadow-xl shadow-primary/20 bg-black">
            <video
              src={reels[0].src}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              className="w-full h-full object-cover contrast-[1.1] saturate-[1.1]"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors flex items-center justify-center">
              <Play className="text-white fill-white animate-pulse" size={28} />
            </div>
          </div>
          
          {/* Notification Badge */}
          <div className="absolute -top-1 -right-1 w-8 h-6 bg-red-500 rounded-full border-2 border-black flex items-center justify-center">
            <span className="text-[10px] font-bold text-white uppercase">NEW</span>
          </div>
        </motion.div>
      )}
    </div>
  );
}
