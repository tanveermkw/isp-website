
import React from 'react';
import * as Icons from 'lucide-react';
import { FEATURES } from '../constants';

const WhyUs: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-blue-600 font-bold uppercase tracking-wider text-sm">Why Choose Us</h2>
          <h3 className="text-4xl font-extrabold text-gray-900">Experience the Internet <br /> As It Should Be</h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {FEATURES.map((feature, idx) => {
            const IconComponent = (Icons as any)[feature.icon] || Icons.Wifi;
            return (
              <div key={idx} className="group p-8 rounded-3xl border border-gray-100 bg-slate-50 hover:bg-white hover:shadow-xl transition-all duration-300">
                <div className="mb-6 inline-block p-4 rounded-2xl bg-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 shadow-sm">
                  <IconComponent className="h-8 w-8" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h4>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
