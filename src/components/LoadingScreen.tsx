import React from "react";
import { motion } from "motion/react";
import { Pizza } from "lucide-react";

interface LoadingScreenProps {
  onComplete: () => void;
  key?: string;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  return (
    <motion.div
      id="loading-screen"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 2.0, duration: 0.6 }}
      onAnimationComplete={onComplete}
      className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center text-white"
    >
      <div className="relative flex flex-col items-center">
        {/* Animated Pizza Logo */}
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.1, 1],
          }}
          transition={{
            rotate: { repeat: Infinity, duration: 4, ease: "linear" },
            scale: { repeat: Infinity, duration: 2, ease: "easeInOut" },
          }}
          className="text-red-500 mb-6 bg-red-950/20 p-6 rounded-full border border-red-500/20 shadow-lg shadow-red-500/10"
        >
          <Pizza size={64} className="stroke-[1.5]" />
        </motion.div>

        {/* Brand Text */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-4xl md:text-5xl font-extrabold tracking-tight font-display bg-gradient-to-r from-red-500 via-orange-500 to-amber-400 bg-clip-text text-transparent"
        >
          PIZZA POINT
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="text-zinc-400 text-xs tracking-widest mt-2 uppercase font-mono"
        >
          Fresh, Hot & Delivered Fast
        </motion.p>

        {/* Progress Bar */}
        <div className="w-48 h-1.5 bg-zinc-900 rounded-full mt-8 overflow-hidden relative border border-zinc-800">
          <motion.div
            initial={{ left: "-100%" }}
            animate={{ left: "100%" }}
            transition={{
              repeat: Infinity,
              duration: 1.5,
              ease: "easeInOut",
            }}
            className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-red-600 to-orange-500 rounded-full"
          />
        </div>
      </div>
    </motion.div>
  );
}
