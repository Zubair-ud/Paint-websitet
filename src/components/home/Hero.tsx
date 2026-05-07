"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-bg-dark">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/20 skew-x-12 transform translate-x-1/4 -z-10" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center space-x-2 bg-secondary/10 border border-secondary/20 px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
            <span className="text-secondary text-xs font-bold uppercase tracking-widest">Premium Renovation Experts</span>
          </div>

          <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight mb-6">
            Elevate Your Space with <span className="text-gold">Master Finish</span>
          </h1>

          <p className="text-gray-400 text-lg mb-10 max-w-lg leading-relaxed">
            From luxurious wall paints to exquisite furniture polishing, Prime Coat Expert
            delivers international quality renovation services in Faisalabad.
          </p>

          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-12">
            <Link
              href="/contact"
              className="bg-secondary hover:bg-accent text-primary px-8 py-4 rounded-xl font-bold flex items-center justify-center transition-all group"
            >
              Start Your Project
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
            <Link
              href="/projects"
              className="glass text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center hover:bg-white/10 transition-all"
            >
              View Our Work
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {[
              { label: "Satisfied Clients", value: "500+" },
              { label: "Projects Done", value: "1200+" },
              { label: "Years Experience", value: "15+" },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <div className="relative z-10 rounded-2xl overflow-hidden border-2 border-gold/30 shadow-2xl">
             <div className="aspect-[4/5] bg-gradient-to-br from-primary to-bg-dark flex items-center justify-center">
                {/* Placeholder for Hero Image */}
                <span className="text-gold/20 text-9xl font-black">PRIME</span>
             </div>
          </div>
          {/* Floating Card */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-10 -left-10 glass p-6 rounded-2xl shadow-xl z-20 max-w-[200px]"
          >
            <div className="flex items-center space-x-3 mb-2">
              <div className="p-2 bg-secondary rounded-lg">
                <CheckCircle2 size={20} className="text-primary" />
              </div>
              <span className="font-bold text-white text-sm">Certified Quality</span>
            </div>
            <p className="text-[10px] text-gray-400">We use only premium materials from international brands.</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
