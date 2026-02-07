
import React from 'react';
import { ISP_NAME } from '../constants';
import { Target, Users, TrendingUp } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative group">
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl shadow-blue-100">
              <img
                src="https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&q=80&w=800"
                alt="Technology infrastructure"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 via-transparent to-transparent"></div>
            </div>
            
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-blue-600/30 rounded-full blur-3xl animate-pulse"></div>
          </div>

          <div className="space-y-10">
            <div className="space-y-4">
              <h2 className="text-blue-600 font-black uppercase tracking-widest text-sm">About {ISP_NAME}</h2>
              <h3 className="text-4xl lg:text-6xl font-black text-gray-900 tracking-tighter leading-none italic">Connecting Lives. <br /> Empowering Futures.</h3>
              <p className="text-xl text-gray-600 leading-relaxed font-medium">
                {ISP_NAME} is not just an ISP; we are a dedicated technology partner for the people of Malakwal. We believe in providing world-class connectivity that bridges the digital divide.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex space-x-6 items-start">
                <div className="bg-blue-50 p-4 rounded-2xl text-blue-600 shadow-sm border border-blue-100">
                  <Target className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-xl font-black text-gray-900 mb-2">Our Mission</h4>
                  <p className="text-gray-600 font-medium">To deliver uninterrupted, high-speed internet access to every household and business in Malakwal.</p>
                </div>
              </div>

              <div className="flex space-x-6 items-start">
                <div className="bg-green-50 p-4 rounded-2xl text-green-600 shadow-sm border border-green-100">
                  <Users className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-xl font-black text-gray-900 mb-2">Community Driven</h4>
                  <p className="text-gray-600 font-medium">We are 100% local, employing residents and reinvesting in Malakwal's digital infrastructure.</p>
                </div>
              </div>

              <div className="flex space-x-6 items-start">
                <div className="bg-amber-50 p-4 rounded-2xl text-amber-600 shadow-sm border border-amber-100">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-xl font-black text-gray-900 mb-2">Constant Innovation</h4>
                  <p className="text-gray-600 font-medium">We are continuously upgrading our fiber nodes to bring 100Mbps+ speeds to the region soon.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
