"use client";

import { Plus } from "lucide-react";
import { motion } from "framer-motion";

interface FABProps {
  onClick: () => void;
}

export default function FAB({ onClick }: FABProps) {
  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.9 }}
      whileHover={{ scale: 1.05 }}
      className="fixed bottom-24 right-6 w-14 h-14 bg-primary rounded-full shadow-[0_8px_20px_rgba(46,90,124,0.4)] flex items-center justify-center text-white z-40 hover:bg-primary-dark"
    >
      <Plus className="w-8 h-8" />
    </motion.button>
  );
}
