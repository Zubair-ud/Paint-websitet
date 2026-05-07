"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from "lucide-react";

export default function ContactPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! Your inquiry has been sent. We will contact you shortly.");
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-white dark:bg-bg-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Contact <span className="text-gold">Us</span></h1>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Ready to start your project? Reach out to us via the form below or
            through our direct contact channels.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <div className="glass p-8 rounded-3xl border border-gold/10">
               <h3 className="text-xl font-bold mb-6">Contact Information</h3>
               <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                     <div className="p-3 bg-gold/10 rounded-xl text-gold">
                        <Phone size={20} />
                     </div>
                     <div>
                        <div className="text-xs text-gray-400 font-bold uppercase">Call Us</div>
                        <a href="tel:03284934292" className="font-bold hover:text-gold transition-colors">03284934292</a>
                     </div>
                  </div>
                  <div className="flex items-start space-x-4">
                     <div className="p-3 bg-gold/10 rounded-xl text-gold">
                        <MessageCircle size={20} />
                     </div>
                     <div>
                        <div className="text-xs text-gray-400 font-bold uppercase">WhatsApp</div>
                        <a href="https://wa.me/923284934292" className="font-bold hover:text-gold transition-colors">+92 328 4934292</a>
                     </div>
                  </div>
                  <div className="flex items-start space-x-4">
                     <div className="p-3 bg-gold/10 rounded-xl text-gold">
                        <Mail size={20} />
                     </div>
                     <div>
                        <div className="text-xs text-gray-400 font-bold uppercase">Email Us</div>
                        <a href="mailto:info@primecoatexpert.com" className="font-bold hover:text-gold transition-colors">info@primecoatexpert.com</a>
                     </div>
                  </div>
                  <div className="flex items-start space-x-4">
                     <div className="p-3 bg-gold/10 rounded-xl text-gold">
                        <MapPin size={20} />
                     </div>
                     <div>
                        <div className="text-xs text-gray-400 font-bold uppercase">Our Location</div>
                        <div className="font-bold">Faisalabad, Punjab, Pakistan</div>
                     </div>
                  </div>
               </div>
            </div>

            <div className="glass p-8 rounded-3xl border border-gold/10">
               <h3 className="text-xl font-bold mb-6">Business Hours</h3>
               <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                     <span className="text-gray-400">Mon - Sat</span>
                     <span className="font-bold">9:00 AM - 7:00 PM</span>
                  </div>
                  <div className="flex justify-between text-sm">
                     <span className="text-gray-400">Sunday</span>
                     <span className="font-bold text-gold">Closed</span>
                  </div>
               </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-gray-50 dark:bg-primary/5 p-8 md:p-12 rounded-3xl border border-gray-100 dark:border-white/5">
              <h3 className="text-2xl font-bold mb-8">Send an Inquiry</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-bold mb-2">Full Name</label>
                  <input
                    required
                    type="text"
                    className="w-full bg-white dark:bg-bg-dark border border-gray-200 dark:border-white/10 p-4 rounded-xl focus:outline-none focus:border-gold"
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">Phone Number</label>
                  <input
                    required
                    type="tel"
                    className="w-full bg-white dark:bg-bg-dark border border-gray-200 dark:border-white/10 p-4 rounded-xl focus:outline-none focus:border-gold"
                    placeholder="Your Phone"
                  />
                </div>
              </div>
              <div className="mb-6">
                <label className="block text-sm font-bold mb-2">Service Required</label>
                <select className="w-full bg-white dark:bg-bg-dark border border-gray-200 dark:border-white/10 p-4 rounded-xl focus:outline-none focus:border-gold">
                  <option>Wall Paint</option>
                  <option>Furniture Polish</option>
                  <option>Full Renovation</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="mb-8">
                <label className="block text-sm font-bold mb-2">Message / Project Details</label>
                <textarea
                  rows={5}
                  className="w-full bg-white dark:bg-bg-dark border border-gray-200 dark:border-white/10 p-4 rounded-xl focus:outline-none focus:border-gold"
                  placeholder="Tell us about your project..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-gold text-primary font-bold py-5 rounded-xl flex items-center justify-center space-x-3 hover:bg-accent transition-all transform hover:scale-[1.01]"
              >
                <Send size={20} />
                <span>Submit Inquiry</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
