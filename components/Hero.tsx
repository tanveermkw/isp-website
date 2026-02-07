
import React from 'react';
import { ChevronRight, Globe, ShieldCheck, Zap, Activity, Cpu, Radio } from 'lucide-react';
import { ISP_NAME } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-44 pb-24 lg:pt-72 lg:pb-48 overflow-hidden bg-[#020617]">
      {/* Immersive Background Elements */}
      <div className="absolute inset-0 z-0">
        {/* Deep Gradient Base */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-slate-950 to-indigo-950"></div>
        
        {/* Animated Tech Orbs */}
        <div className="absolute top-[10%] right-[5%] w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[100px]"></div>
        
        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 opacity-[0.15]" style={{ backgroundImage: 'radial-gradient(#2563eb 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        
        {/* Moving Fiber Light Lines (Decorative) */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-30 pointer-events-none">
            <div className="absolute top-1/4 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-400 to-transparent animate-scan-slow"></div>
            <div className="absolute top-2/3 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-indigo-400 to-transparent animate-scan-fast"></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left space-y-12">
            <div className="inline-flex items-center space-x-3 bg-white/5 border border-white/10 text-blue-400 px-6 py-3 rounded-full font-black text-xs uppercase tracking-[0.2em] shadow-2xl backdrop-blur-md animate-fade-in-up">
              <Radio className="h-4 w-4 animate-pulse" />
              <span>Next-Gen Fiber Infrastructure</span>
            </div>
            
            <div className="space-y-6">
              <h1 className="text-6xl lg:text-[7rem] font-black text-white leading-[0.85] tracking-tighter animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                Unleash <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 drop-shadow-[0_0_25px_rgba(59,130,246,0.5)]">
                  Speed.
                </span>
              </h1>
              <p className="text-xl lg:text-2xl text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                The fastest fiber optic network in <span className="text-white font-bold">Malakwal</span>. Zero buffering, extreme stability, and pure performance.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <a
                href="#packages"
                className="group relative w-full sm:w-auto overflow-hidden bg-blue-600 text-white px-12 py-6 rounded-2xl font-black text-xl transition-all shadow-[0_20px_50px_-10px_rgba(37,99,235,0.5)] hover:shadow-[0_25px_60px_-10px_rgba(37,99,235,0.7)] hover:-translate-y-1 active:scale-95"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                <div className="relative flex items-center justify-center space-x-3">
                  <span>Explore Plans</span>
                  <ChevronRight className="h-6 w-6 group-hover:translate-x-1 transition-transform" />
                </div>
              </a>
              
              <a
                href="#speedtest"
                className="w-full sm:w-auto px-12 py-6 rounded-2xl font-black text-xl text-white bg-white/5 border border-white/10 hover:bg-white/10 transition-all flex items-center justify-center space-x-3 backdrop-blur-sm"
              >
                <Activity className="h-6 w-6 text-blue-400" />
                <span>Speed Test</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-12 pt-12 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <div className="flex flex-col items-center lg:items-start">
                <div className="text-4xl font-black text-white">99.9%</div>
                <div className="text-xs font-bold text-blue-400 uppercase tracking-widest mt-1">Uptime SLA</div>
              </div>
              <div className="h-10 w-[1px] bg-white/10 hidden sm:block"></div>
              <div className="flex flex-col items-center lg:items-start">
                <div className="text-4xl font-black text-white">&lt;5ms</div>
                <div className="text-xs font-bold text-blue-400 uppercase tracking-widest mt-1">Avg Latency</div>
              </div>
              <div className="h-10 w-[1px] bg-white/10 hidden sm:block"></div>
              <div className="flex flex-col items-center lg:items-start">
                <div className="text-4xl font-black text-white">60+</div>
                <div className="text-xs font-bold text-blue-400 uppercase tracking-widest mt-1">Mbps Peak</div>
              </div>
            </div>
          </div>

          {/* Visual Side */}
          <div className="relative group perspective-1000 lg:block hidden">
            {/* Background Glow */}
            <div className="absolute -inset-10 bg-blue-500/20 rounded-full blur-[120px] animate-pulse"></div>
            
            {/* Main Image with Tilt Effect */}
            <div className="relative z-10 transition-transform duration-700 transform hover:rotate-y-12 hover:scale-[1.02]">
              <div className="relative rounded-[4rem] overflow-hidden border-[12px] border-white/5 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1000"
                  alt="Future of connectivity"
                  className="w-full h-[650px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              </div>

              {/* Glassmorphism Overlays */}
              <div className="absolute top-12 -left-12 bg-white/10 backdrop-blur-2xl p-6 rounded-[2.5rem] border border-white/20 shadow-2xl animate-float">
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-500 p-4 rounded-2xl shadow-lg shadow-blue-500/40">
                    <Cpu className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <div className="text-[10px] font-black text-blue-300 uppercase tracking-widest">Processing</div>
                    <div className="text-2xl font-black text-white">Edge Node A1</div>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-16 -right-12 bg-white/10 backdrop-blur-2xl p-8 rounded-[3rem] border border-white/20 shadow-2xl animate-float-delayed">
                <div className="flex flex-col items-center space-y-3">
                  <div className="h-16 w-16 bg-gradient-to-tr from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white shadow-xl">
                    <ShieldCheck className="h-8 w-8" />
                  </div>
                  <div className="text-center">
                    <div className="text-[10px] font-black text-green-300 uppercase tracking-widest">Network Shield</div>
                    <div className="text-xl font-black text-white">Verified Secure</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scan-slow {
          0% { transform: translateY(-100vh); }
          100% { transform: translateY(100vh); }
        }
        @keyframes scan-fast {
          0% { transform: translateY(-100vh); }
          100% { transform: translateY(100vh); }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0); }
          50% { transform: translateY(-20px) rotate(2deg); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0) rotate(0); }
          50% { transform: translateY(20px) rotate(-2deg); }
        }
        .animate-scan-slow { animation: scan-slow 8s linear infinite; }
        .animate-scan-fast { animation: scan-slow 5s linear infinite; }
        .animate-fade-in-up { animation: fade-in-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; opacity: 0; }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-float-delayed { animation: float-delayed 7s ease-in-out infinite; }
        .perspective-1000 { perspective: 1000px; }
      `}</style>
    </section>
  );
};

export default Hero;
