
import React from 'react';
import { Wifi, Facebook, Twitter, Instagram, Send, Globe, Phone, Mail } from 'lucide-react';
import { CONTACT_INFO, ISP_NAME } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-white pt-24 pb-12 overflow-hidden relative">
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[120px]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 pb-20 border-b border-white/5">
          <div className="space-y-8">
            <div className="flex items-center">
              <img 
                src="logo.png" 
                alt={ISP_NAME} 
                className="h-12 w-auto object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const sibling = e.currentTarget.nextElementSibling as HTMLElement;
                  if (sibling) sibling.style.display = 'flex';
                }}
              />
              <div className="hidden items-center space-x-3" style={{ display: 'none' }}>
                <div className="bg-blue-600 p-2 rounded-lg">
                  <Wifi className="h-6 w-6 text-white" />
                </div>
                <span className="text-2xl font-black tracking-tighter">{ISP_NAME}</span>
              </div>
            </div>
            <p className="text-gray-500 leading-relaxed font-medium">
              Malakwal's premier broadband provider. Building the future of connectivity with heart and high-speed fiber technology.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Instagram].map((Icon, idx) => (
                <a key={idx} href="#" className="p-4 rounded-2xl bg-white/5 hover:bg-blue-600 transition-all transform hover:-translate-y-1">
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:pl-10">
            <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-8 text-blue-500">Navigation</h4>
            <ul className="space-y-5">
              {['Home', 'Packages', 'Speed Test', 'Coverage', 'Support'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '')}`} className="text-gray-400 hover:text-white transition-colors font-bold flex items-center group">
                    <span className="h-1.5 w-0 bg-blue-600 mr-0 group-hover:w-3 group-hover:mr-2 transition-all rounded-full"></span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-8 text-blue-500">Support</h4>
            <ul className="space-y-6">
              <li className="flex items-center space-x-4 group cursor-pointer">
                <div className="bg-white/5 p-3 rounded-xl group-hover:bg-blue-600/20 transition-colors">
                  <Phone className="h-5 w-5 text-blue-500" />
                </div>
                <span className="text-gray-400 font-bold group-hover:text-white transition-colors">{CONTACT_INFO.phone}</span>
              </li>
              <li className="flex items-center space-x-4 group cursor-pointer">
                <div className="bg-white/5 p-3 rounded-xl group-hover:bg-blue-600/20 transition-colors">
                  <Mail className="h-5 w-5 text-blue-500" />
                </div>
                <span className="text-gray-400 font-bold group-hover:text-white transition-colors">{CONTACT_INFO.email}</span>
              </li>
              <li className="flex items-center space-x-4 group cursor-pointer">
                <div className="bg-white/5 p-3 rounded-xl group-hover:bg-blue-600/20 transition-colors">
                  <Globe className="h-5 w-5 text-blue-500" />
                </div>
                <span className="text-gray-400 font-bold group-hover:text-white transition-colors">City & Tehsil Malakwal</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-8 text-blue-500">Stay Connected</h4>
            <p className="text-gray-500 mb-6 font-medium">Subscribe to receive exclusive offers and connectivity updates.</p>
            <div className="relative group">
              <input
                type="email"
                placeholder="Email Address"
                className="w-full bg-white/5 border border-white/10 px-6 py-5 rounded-[1.5rem] focus:outline-none focus:ring-2 focus:ring-blue-600 text-white font-bold transition-all"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-blue-600 px-6 rounded-[1rem] hover:bg-blue-700 transition-all font-black text-sm active:scale-95 shadow-lg shadow-blue-200">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-gray-600 text-[10px] font-black uppercase tracking-widest">
          <p>© {new Date().getFullYear()} {ISP_NAME}. All Rights Reserved.</p>
          <div className="flex space-x-10">
            <a href="#" className="hover:text-blue-500 transition-colors">Privacy</a>
            <a href="#" className="hover:text-blue-500 transition-colors">Terms</a>
            <a href="#" className="hover:text-blue-500 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
