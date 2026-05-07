"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Calculator, Info, MessageCircle, ArrowRight } from "lucide-react";
import { formatPrice } from "@/lib/utils";

const serviceRates = {
  "New House Paint": 50,
  "Repaint Existing House": 40,
  "Furniture Polish": 100, // Placeholder
  "Full Renovation": 500, // Placeholder
};

export default function Estimator() {
  const [width, setWidth] = useState<number>(0);
  const [length, setLength] = useState<number>(0);
  const [height, setHeight] = useState<number>(10);
  const [service, setService] = useState<keyof typeof serviceRates>("New House Paint");
  const [totalArea, setTotalArea] = useState(0);
  const [estimate, setEstimate] = useState(0);

  useEffect(() => {
    // Basic wall area calculation: perimeter * height
    // (width * 2 + length * 2) * height
    const area = (width * 2 + length * 2) * height;
    setTotalArea(area);
    setEstimate(area * serviceRates[service]);
  }, [width, length, height, service]);

  const handleWhatsApp = () => {
    const text = `Hi Prime Coat Expert, I used your online estimator.
Details:
- Dimensions: ${length}x${width}x${height} ft
- Service: ${service}
- Estimated Area: ${totalArea} sq ft
- Estimated Price: ${formatPrice(estimate)}
Can you provide an exact quote?`;
    window.open(`https://wa.me/923284934292?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <div className="bg-white dark:bg-primary/5 rounded-3xl p-8 border border-gray-100 dark:border-white/10 shadow-xl">
      <div className="flex items-center space-x-3 mb-8">
        <div className="p-3 bg-gold/10 rounded-xl">
          <Calculator className="text-gold" size={24} />
        </div>
        <h3 className="text-2xl font-bold">Cost <span className="text-gold">Estimator</span></h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-bold mb-2">Service Type</label>
            <select
              value={service}
              onChange={(e) => setService(e.target.value as any)}
              className="w-full bg-gray-50 dark:bg-bg-dark border border-gray-200 dark:border-white/10 p-3 rounded-xl focus:outline-none focus:border-gold"
            >
              {Object.keys(serviceRates).map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold mb-1 uppercase text-gray-400">Length (ft)</label>
              <input
                type="number"
                min="0"
                value={length}
                onChange={(e) => setLength(Number(e.target.value))}
                className="w-full bg-gray-50 dark:bg-bg-dark border border-gray-200 dark:border-white/10 p-3 rounded-xl focus:outline-none focus:border-gold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1 uppercase text-gray-400">Width (ft)</label>
              <input
                type="number"
                min="0"
                value={width}
                onChange={(e) => setWidth(Number(e.target.value))}
                className="w-full bg-gray-50 dark:bg-bg-dark border border-gray-200 dark:border-white/10 p-3 rounded-xl focus:outline-none focus:border-gold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1 uppercase text-gray-400">Height (ft)</label>
              <input
                type="number"
                min="0"
                value={height}
                onChange={(e) => setHeight(Number(e.target.value))}
                className="w-full bg-gray-50 dark:bg-bg-dark border border-gray-200 dark:border-white/10 p-3 rounded-xl focus:outline-none focus:border-gold"
              />
            </div>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/10 p-4 rounded-xl flex items-start space-x-3">
             <Info className="text-blue-500 shrink-0" size={18} />
             <p className="text-[11px] text-blue-600 dark:text-blue-400 leading-tight">
               Pricing: New Paint is PKR 50/sq ft, Repaint is PKR 40/sq ft.
               Furniture and full renovation costs are indicative and require inspection.
             </p>
          </div>
        </div>

        <div className="flex flex-col justify-center items-center text-center p-8 bg-gray-50 dark:bg-bg-dark rounded-2xl border-2 border-dashed border-gold/20">
          <div className="text-sm text-gray-400 uppercase font-bold mb-2">Estimated Investment</div>
          <motion.div
            key={estimate}
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-4xl md:text-5xl font-black text-primary dark:text-white mb-2"
          >
            {formatPrice(estimate)}
          </motion.div>
          <div className="text-sm text-gold font-medium mb-6">Total Area: {totalArea} sq ft</div>

          <button
            onClick={handleWhatsApp}
            className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-xl flex items-center justify-center space-x-2 transition-all mb-4"
          >
            <MessageCircle size={20} />
            <span>Send Estimate to WhatsApp</span>
          </button>

          <button className="w-full bg-primary text-white py-4 rounded-xl font-bold hover:bg-bg-dark transition-all flex items-center justify-center space-x-2">
            <span>Request Exact Quote</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-gray-100 dark:border-white/10 italic text-[10px] text-gray-400 text-center">
        Disclaimer: This is only a rough estimated price. Actual pricing may vary depending on site condition, materials, design complexity, and labor requirements. Please contact Prime Coat Expert for a precise quotation and site inspection.
      </div>
    </div>
  );
}
