
import React from 'react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <h2 className="text-blue-600 font-black uppercase tracking-widest text-sm">Customer Stories</h2>
          <h3 className="text-4xl lg:text-5xl font-black text-gray-900 leading-tight tracking-tighter">Loved by Thousands of <br /> Malakwal Locals</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item, idx) => (
            <div key={idx} className="bg-slate-50 p-10 rounded-[2.5rem] relative group hover:bg-white hover:shadow-2xl transition-all duration-500 border border-transparent hover:border-blue-50">
              <Quote className="absolute top-8 right-8 h-12 w-12 text-blue-100 group-hover:text-blue-200 transition-colors" />
              
              <div className="flex space-x-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`h-5 w-5 ${i < item.stars ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}`} 
                  />
                ))}
              </div>

              <p className="text-gray-600 text-lg italic mb-8 relative z-10">"{item.text}"</p>
              
              <div className="flex items-center space-x-4">
                <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-500 flex items-center justify-center text-white font-black text-xl shadow-lg">
                  {item.name[0]}
                </div>
                <div>
                  <h4 className="font-black text-gray-900 text-lg leading-tight">{item.name}</h4>
                  <p className="text-blue-600 font-bold text-xs uppercase tracking-widest">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
