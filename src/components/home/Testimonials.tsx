"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Ahmed Raza",
    role: "Homeowner in Canal View",
    text: "Prime Coat Expert transformed our villa. Their attention to detail in wall painting and the finish on our furniture is truly world-class. Highly recommended!",
    rating: 5,
  },
  {
    name: "Sajid Mahmood",
    role: "Interior Designer",
    text: "As a designer, I need contractors who understand aesthetics. Prime Coat is the only team I trust for luxury finishing in Faisalabad.",
    rating: 5,
  },
  {
    name: "Dr. Fatima",
    role: "Commercial Client",
    text: "Professional, clean, and on time. They renovated our clinic with minimal disruption and the result is beautiful.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-gray-50 dark:bg-primary/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">What Our <span className="text-gold">Clients Say</span></h2>
          <p className="text-gray-500">Don&apos;t just take our word for it. Here is what our satisfied customers have to say.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-bg-dark p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-white/5 relative"
            >
              <Quote className="absolute top-6 right-8 text-gold/10" size={40} />
              <div className="flex space-x-1 mb-4">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-gold text-gold" />
                ))}
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-6 italic leading-relaxed">
                &quot;{item.text}&quot;
              </p>
              <div>
                <h4 className="font-bold">{item.name}</h4>
                <p className="text-xs text-gray-400">{item.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
