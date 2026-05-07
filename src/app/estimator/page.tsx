import Estimator from "@/components/Estimator";

export default function EstimatorPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-white dark:bg-bg-dark">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Smart <span className="text-gold">Cost Estimator</span></h1>
          <p className="text-gray-500">
            Get an instant rough estimate for your painting or renovation project.
            Simply enter your room dimensions and select a service.
          </p>
        </div>

        <Estimator />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
           <div className="p-8 glass rounded-2xl border border-gold/10">
              <h4 className="font-bold text-xl mb-4 text-gold">Why Use Our Estimator?</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                 <li>• Quick transparent pricing insight</li>
                 <li>• Plan your renovation budget better</li>
                 <li>• Direct WhatsApp integration for fast response</li>
                 <li>• No hidden calculation methods</li>
              </ul>
           </div>
           <div className="p-8 glass rounded-2xl border border-gold/10">
              <h4 className="font-bold text-xl mb-4 text-gold">Next Steps</h4>
              <p className="text-sm text-gray-400 leading-relaxed mb-4">
                After getting your estimate, we recommend booking a free site inspection.
                Our experts will visit your location to provide a final, precise quotation.
              </p>
              <a href="tel:03284934292" className="text-gold font-bold hover:underline">Call for Inspection →</a>
           </div>
        </div>
      </div>
    </div>
  );
}
