"use client";

import { motion } from "framer-motion";
import { Paintbrush, Home, Sparkles, ShieldCheck, Palette, Droplets } from "lucide-react";

const services = [
  {
    title: "Wall Painting",
    description: "Premium interior and exterior wall painting with luxury finishes and long-lasting protection.",
    icon: Paintbrush,
    color: "bg-blue-500/10",
  },
  {
    title: "Furniture Polishing",
    description: "Expert restoration and polishing for all types of wood, giving your furniture a brand new look.",
    icon: Sparkles,
    color: "bg-yellow-500/10",
  },
  {
    title: "Full Renovation",
    description: "Turnkey house renovation services from structural changes to final decorative touches.",
    icon: Home,
    color: "bg-purple-500/10",
  },
  {
    title: "Waterproofing",
    description: "Specialized roof and wall waterproofing to protect your property from seepage and dampness.",
    icon: Droplets,
    color: "bg-cyan-500/10",
  },
  {
    title: "Interior Design",
    description: "Modern interior finishing and design solutions tailored to your luxury lifestyle.",
    icon: Palette,
    color: "bg-pink-500/10",
  },
  {
    title: "Commercial Work",
    description: "Large scale painting and finishing for offices, showrooms, and commercial buildings.",
    icon: ShieldCheck,
    color: "bg-green-500/10",
  },
];

export default function Services() {
  return (
    <section className="py-24 bg-white dark:bg-bg-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-4"
          >
            Our <span className="text-gold">Exclusive</span> Services
          </motion.h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            We provide a wide range of professional services designed to meet the
            highest standards of luxury and durability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="p-8 rounded-2xl bg-gray-50 dark:bg-primary/5 border border-gray-100 dark:border-white/5 hover:border-gold/30 transition-all group"
            >
              <div className={`w-14 h-14 rounded-xl ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <service.icon size={28} className="text-gold" />
              </div>
              <h3 className="text-xl font-bold mb-4 group-hover:text-gold transition-colors">{service.title}</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
