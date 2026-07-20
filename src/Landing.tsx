import { motion } from "motion/react";

export function LandingPage() {
  return (
    <motion.div
      className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 text-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.4 }}
    >
      <h2 className="font-amanojaku mb-50 text-3xl font-black text-white drop-shadow-lg">
        This is a pretty cool background huh?
      </h2>
      <p className="font-satoshi text-s absolute top-4 left-4 font-black text-white drop-shadow-lg md:top-6 md:left-6">
        Christopher Mong
      </p>
      <nav className="font-satoshi absolute top-4 right-4 flex gap-6 text-sm font-black text-white drop-shadow-lg md:top-6 md:right-6">
        <button className="cursor-pointer transition-opacity hover:opacity-70">
          About
        </button>
        <button className="cursor-pointer transition-opacity hover:opacity-70">
          Contact
        </button>
        <button className="cursor-pointer transition-opacity hover:opacity-70">
          FAQ
        </button>
      </nav>
      <motion.p
        className="font-amanojaku absolute right-4 bottom-4 text-sm font-black text-white drop-shadow-lg md:right-6 md:bottom-6"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      >
        Scroll ↓
      </motion.p>
    </motion.div>
  );
}
