
import React from 'react';
import { MapPin, Globe } from 'lucide-react';
import { COVERAGE_AREAS } from '../constants';

const Coverage: React.FC = () => {
  return (
    <section className="py-24 bg-slate-50 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-10">
            <div className="space-y-4">
              <h2 className="text-blue-600 font-black uppercase tracking-widest text-sm">Expanding Network</h2>
              <h3 className="text-4xl lg:text-6xl font-black text-gray-900 tracking-tighter leading-none">We've Got You Covered.</h3>
              <p className="text-xl text-gray-600 leading-relaxed font-medium">
                Our ultra-fast fiber network is constantly growing. Check if our high-speed service is available in your neighborhood.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {COVERAGE_AREAS.map((area, idx) => (
                <div key={idx} className="flex items-center space-x-2 bg-white px-5 py-4 rounded-2xl shadow-sm border border-gray-100 hover:border-blue-200 hover:shadow-md transition-all group cursor-default">
                  <MapPin className="h-4 w-4 text-blue-600 group-hover:scale-125 transition-transform" />
                  <span className="font-bold text-gray-700 text-sm">{area}</span>
                </div>
              ))}
            </div>

            <div className="bg-blue-600 rounded-3xl p-8 text-white shadow-xl shadow-blue-100 flex items-center justify-between group">
              <div>
                <h4 className="text-2xl font-black mb-1">Not on the list?</h4>
                <p className="text-blue-100 font-medium">We're expanding fast. Contact us for priority deployment.</p>
              </div>
              <div className="bg-white/20 p-4 rounded-2xl group-hover:rotate-12 transition-transform">
                <Globe className="h-10 w-10 text-white" />
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-10 bg-blue-100 rounded-full blur-[100px] opacity-50"></div>
            <div className="relative bg-white p-12 rounded-[4rem] shadow-2xl border border-gray-50 text-center">
              <div className="inline-block p-6 bg-blue-50 text-blue-600 rounded-[2.5rem] mb-8">
                <MapPin className="h-20 w-20 animate-bounce" />
              </div>
              <h4 className="text-3xl font-black text-gray-900 mb-4 italic tracking-tighter">Live Network Status</h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-gray-100">
                  <span className="font-bold text-gray-500">Core Network</span>
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-black uppercase">Online</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-gray-100">
                  <span className="font-bold text-gray-500">Local Exchange</span>
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-black uppercase">Optimal</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-gray-100">
                  <span className="font-bold text-gray-500">Tehsil Node</span>
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-black uppercase">Active</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Coverage;
