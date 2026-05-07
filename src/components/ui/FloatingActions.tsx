"use client";

import { motion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";

export default function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col space-y-4">
      {/* WhatsApp Button */}
      <motion.a
        href="https://wa.me/923284934292"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="bg-green-500 text-white p-4 rounded-full shadow-2xl flex items-center justify-center"
      >
        <MessageCircle size={24} fill="currentColor" />
      </motion.a>

      {/* Call Button */}
      <motion.a
        href="tel:03284934292"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="bg-secondary text-primary p-4 rounded-full shadow-2xl flex items-center justify-center"
      >
        <Phone size={24} fill="currentColor" />
      </motion.a>
    </div>
  );
}
