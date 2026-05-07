import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 pb-8 border-t border-gold/20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-gold">Prime Coat Expert</h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            Leading international-standard renovation and painting company in Faisalabad.
            We bring luxury finishing to your homes and offices with premium materials
            and expert craftsmanship.
          </p>
          <div className="flex space-x-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors font-bold text-sm">
              FACEBOOK
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li><Link href="/" className="hover:text-gold transition-colors">Home</Link></li>
            <li><Link href="/projects" className="hover:text-gold transition-colors">Our Portfolio</Link></li>
            <li><Link href="/estimator" className="hover:text-gold transition-colors">Cost Estimator</Link></li>
            <li><Link href="/contact" className="hover:text-gold transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-6">Services</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li>Wall Painting</li>
            <li>Furniture Polishing</li>
            <li>Full House Renovation</li>
            <li>Interior Designing</li>
            <li>Waterproofing</li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-6">Contact Info</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li className="flex items-start space-x-3">
              <MapPin size={18} className="text-gold shrink-0" />
              <span>Faisalabad, Punjab, Pakistan</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone size={18} className="text-gold shrink-0" />
              <a href="tel:03284934292" className="hover:text-gold transition-colors">03284934292</a>
            </li>
            <li className="flex items-center space-x-3">
              <Mail size={18} className="text-gold shrink-0" />
              <a href="mailto:info@primecoatexpert.com" className="hover:text-gold transition-colors">info@primecoatexpert.com</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/10 text-center text-xs text-gray-500">
        <p>&copy; {new Date().getFullYear()} Prime Coat Expert. All Rights Reserved. | Designed for Excellence.</p>
      </div>
    </footer>
  );
}
