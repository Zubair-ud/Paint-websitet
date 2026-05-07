"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Award, Clock, ThumbsUp } from "lucide-react";

const reasons = [
  {
    title: "International Standards",
    desc: "We follow global best practices and use premium imported materials for lasting results.",
    icon: Award,
  },
  {
    title: "Expert Craftsmanship",
    desc: "Our team consists of highly skilled professionals with decades of combined experience.",
    icon: ThumbsUp,
  },
  {
    title: "Timely Completion",
    desc: "We respect your time and ensure every project is completed within the agreed timeframe.",
    icon: Clock,
  },
  {
    title: "Warranty Backed",
    desc: "All our premium services come with a satisfaction guarantee and material warranty.",
    icon: CheckCircle2,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-primary text-white overflow-hidden relative">
      {/* Decorative background circle */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <motion.h2
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-6 leading-tight"
          >
            Why Homeowners Trust <br />
            <span className="text-gold text-5xl">Prime Coat Expert</span>
          </motion.h2>
          <p className="text-gray-400 mb-10 text-lg">
            We don&apos;t just paint walls; we create environments. Our commitment to
            excellence has made us the leading choice for luxury renovations in Faisalabad.
          </p>

          <div className="space-y-6">
            {reasons.map((reason, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start space-x-4"
              >
                <div className="p-3 bg-gold/10 rounded-lg shrink-0">
                  <reason.icon className="text-gold" size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">{reason.title}</h4>
                  <p className="text-gray-400 text-sm">{reason.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="aspect-square bg-gradient-to-tr from-bg-dark to-primary rounded-3xl border border-gold/20 flex items-center justify-center p-12">
             <div className="text-center">
                <div className="text-8xl font-black text-gold/10 mb-4 tracking-tighter">15+</div>
                <div className="text-2xl font-bold">Years of Delivering Perfection</div>
             </div>
          </div>
          {/* Glass Card Overlay */}
          <div className="absolute -bottom-8 -right-8 glass p-8 rounded-2xl border border-gold/30 hidden md:block">
            <div className="text-gold text-4xl font-bold mb-1">100%</div>
            <div className="text-sm font-medium">Customer Satisfaction</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
