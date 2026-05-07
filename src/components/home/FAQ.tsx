"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "How long does a typical house painting project take?",
    a: "For a standard 10-marla house, interior painting usually takes 7-10 days depending on the level of prep work required and the number of coats."
  },
  {
    q: "Do you provide material or just labor?",
    a: "We offer both options. Most clients prefer our 'turnkey' service where we provide premium materials and expert labor for a hassle-free experience."
  },
  {
    q: "What brands of paint do you use?",
    a: "We primarily use premium brands like Jotun, Berger, and Master Paints to ensure the highest quality and durability for our clients."
  },
  {
    q: "Do you offer a warranty on your services?",
    a: "Yes, our luxury and premium packages come with a 2-year workmanship warranty and material warranties as per the manufacturer."
  },
  {
    q: "Is site inspection free in Faisalabad?",
    a: "Yes! We provide complimentary site inspections and detailed quotations for all projects within Faisalabad city limits."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 bg-white dark:bg-bg-dark">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Frequently Asked <span className="text-gold">Questions</span></h2>
          <p className="text-gray-500">Find answers to common questions about our renovation and painting services.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-gray-200 dark:border-white/10 rounded-xl overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left bg-gray-50 dark:bg-primary/5 hover:bg-gray-100 dark:hover:bg-primary/10 transition-colors"
              >
                <span className="font-bold">{faq.q}</span>
                {openIndex === i ? <Minus size={20} className="text-gold" /> : <Plus size={20} className="text-gold" />}
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-5 text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-white/10">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
