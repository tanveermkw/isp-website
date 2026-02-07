
import React from 'react';
import { PACKAGES } from '../constants';
import { Check, Send, Zap } from 'lucide-react';

const Packages: React.FC = () => {
  return (
    <section id="packages" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <h2 className="text-blue-600 font-black uppercase tracking-widest text-sm">Fiber Plans</h2>
          <h3 className="text-4xl lg:text-6xl font-black text-gray-900 tracking-tighter">Ready to Fly?</h3>
          <p className="text-gray-500 text-xl font-medium">Transparent pricing. No hidden fees. Just pure speed.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`group relative bg-white rounded-[3rem] p-10 transition-all duration-500 border-2 ${
                pkg.isPopular 
                ? 'border-blue-600 shadow-[0_30px_60px_-15px_rgba(37,99,235,0.15)] scale-105 z-10' 
                : 'border-slate-50 shadow-xl hover:border-blue-100'
              }`}
            >
              {pkg.isPopular && (
                <div className="absolute top-0 right-10 -translate-y-1/2 bg-blue-600 text-white text-[10px] font-black uppercase px-6 py-2 rounded-full tracking-[0.2em] shadow-xl shadow-blue-200">
                  Most Popular
                </div>
              )}

              <div className="space-y-8">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-3xl font-black text-gray-900 tracking-tighter leading-none">{pkg.speed}</h4>
                    <p className="text-blue-600 font-bold text-xs uppercase tracking-widest mt-2">Ultra Fiber</p>
                  </div>
                  <div className={`p-3 rounded-2xl ${pkg.isPopular ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400 group-hover:bg-blue-100 group-hover:text-blue-600'} transition-colors`}>
                    <Zap className="h-6 w-6" />
                  </div>
                </div>

                <div className="flex items-baseline space-x-1">
                  <span className="text-gray-400 font-bold text-xl uppercase tracking-tighter">Rs</span>
                  <span className="text-6xl font-black text-gray-900 tracking-tighter">{pkg.price}</span>
                  <span className="text-gray-400 font-bold text-sm">/mo</span>
                </div>

                <p className="text-gray-500 font-medium leading-relaxed min-h-[3rem]">{pkg.description}</p>

                <div className="space-y-5 pt-8 border-t border-slate-100">
                  {[
                    'Symmetrical Upload Speed',
                    'Zero Data Caps',
                    '24/7 VIP Support',
                    'Static IP Ready'
                  ].map((feat, i) => (
                    <div key={i} className="flex items-center space-x-3">
                      <div className="h-6 w-6 rounded-full bg-blue-50 flex items-center justify-center">
                        <Check className="h-3.5 w-3.5 text-blue-600 stroke-[4px]" />
                      </div>
                      <span className="text-gray-700 font-bold text-sm">{feat}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => {
                    const contactSection = document.getElementById('contact');
                    contactSection?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`w-full py-5 rounded-[1.5rem] font-black text-lg flex items-center justify-center space-x-3 transition-all transform hover:-translate-y-1 active:scale-95 ${
                    pkg.isPopular
                      ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-xl shadow-blue-100'
                      : 'bg-gray-900 text-white hover:bg-blue-600'
                  }`}
                >
                  <span>Select Plan</span>
                  <Send className="h-5 w-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Packages;
