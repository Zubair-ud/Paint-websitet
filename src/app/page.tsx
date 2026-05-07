"use client";

import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Testimonials from "@/components/home/Testimonials";
import FAQ from "@/components/home/FAQ";
import ComparisonSlider from "@/components/ui/ComparisonSlider";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <WhyChooseUs />
      <Testimonials />
      <FAQ />

      {/* Before/After Section */}
      <section className="py-24 bg-white dark:bg-bg-dark">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">See the <span className="text-gold">Transformation</span></h2>
            <p className="text-gray-500">Drag the slider to see how we bring life back to old walls and furniture.</p>
          </div>
          <ComparisonSlider
            beforeImage="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=2070&auto=format&fit=crop"
            afterImage="https://images.unsplash.com/photo-1595844730298-b9f0ff982237?q=80&w=2070&auto=format&fit=crop"
          />
        </div>
      </section>

      {/* Featured Projects CTA */}
      <section className="py-20 bg-gray-50 dark:bg-bg-dark/50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-6">Explore Our Recent Work</h2>
          <p className="text-gray-500 mb-10 max-w-2xl mx-auto">
            From modern apartments to luxury villas, see how we have transformed
            properties across Faisalabad with our expert finishing services.
          </p>
          <Link
            href="/projects"
            className="inline-flex items-center space-x-2 text-gold font-bold hover:underline group"
          >
            <span>View Full Portfolio</span>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-primary rounded-3xl p-12 text-center relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-gold/10 to-transparent -z-10" />
             <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to Transform Your Home?</h2>
             <p className="text-gray-400 mb-10 text-lg">
               Get a free site inspection and expert consultation for your renovation project.
             </p>
             <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                <Link href="/contact" className="bg-gold text-primary px-10 py-4 rounded-xl font-bold w-full sm:w-auto hover:bg-accent transition-colors">
                  Contact Us Now
                </Link>
                <a href="tel:03284934292" className="border border-white/20 text-white px-10 py-4 rounded-xl font-bold w-full sm:w-auto hover:bg-white/5 transition-colors">
                  Call 03284934292
                </a>
             </div>
          </div>
        </div>
      </section>
    </>
  );
}
