
import React, { useState, useEffect } from 'react';
// Added ShieldCheck to the imports
import { Play, RotateCcw, Activity, Download, Upload, ShieldCheck } from 'lucide-react';
// Added ISP_NAME import from constants
import { ISP_NAME } from '../constants';

const SpeedTest: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'testing' | 'done'>('idle');
  const [download, setDownload] = useState(0);
  const [upload, setUpload] = useState(0);
  const [ping, setPing] = useState(0);
  const [progress, setProgress] = useState(0);

  const startTest = () => {
    setStatus('testing');
    setDownload(0);
    setUpload(0);
    setPing(0);
    setProgress(0);

    // Simulate Ping
    setTimeout(() => setPing(Math.floor(Math.random() * 15) + 5), 1000);

    // Simulate Download
    let dlInterval = setInterval(() => {
      setDownload(prev => {
        if (prev >= 58.4) {
          clearInterval(dlInterval);
          return 58.4;
        }
        return +(prev + (Math.random() * 8)).toFixed(1);
      });
      setProgress(prev => Math.min(prev + 2, 50));
    }, 150);

    // Simulate Upload
    setTimeout(() => {
      let ulInterval = setInterval(() => {
        setUpload(prev => {
          if (prev >= 32.1) {
            clearInterval(ulInterval);
            setStatus('done');
            return 32.1;
          }
          return +(prev + (Math.random() * 5)).toFixed(1);
        });
        setProgress(prev => Math.min(prev + 2, 100));
      }, 150);
    }, 4000);
  };

  return (
    <section id="speedtest" className="py-24 bg-blue-900 text-white overflow-hidden relative">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="mb-12 space-y-4">
          <h2 className="text-blue-400 font-black uppercase tracking-widest text-sm">Real-time Performance</h2>
          <h3 className="text-4xl lg:text-5xl font-black italic">Test Your Connection</h3>
          <p className="text-blue-100/60 max-w-2xl mx-auto text-lg">See the difference with Malakwal Broadband's ultra-low latency fiber network.</p>
        </div>

        <div className="max-w-3xl mx-auto bg-white/10 backdrop-blur-xl rounded-[3rem] p-10 border border-white/10 shadow-2xl">
          <div className="grid grid-cols-3 gap-8 mb-12">
            <div className="space-y-2">
              <div className="flex items-center justify-center space-x-2 text-blue-400">
                <Activity className="h-4 w-4" />
                <span className="text-xs font-black uppercase tracking-tighter">Ping</span>
              </div>
              <div className="text-4xl font-black">{ping || '--'}<span className="text-sm text-blue-300 ml-1">ms</span></div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-center space-x-2 text-green-400">
                <Download className="h-4 w-4" />
                <span className="text-xs font-black uppercase tracking-tighter">Download</span>
              </div>
              <div className="text-4xl font-black">{download || '--'}<span className="text-sm text-green-300 ml-1">Mbps</span></div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-center space-x-2 text-purple-400">
                <Upload className="h-4 w-4" />
                <span className="text-xs font-black uppercase tracking-tighter">Upload</span>
              </div>
              <div className="text-4xl font-black">{upload || '--'}<span className="text-sm text-purple-300 ml-1">Mbps</span></div>
            </div>
          </div>

          <div className="relative mb-12">
            <div className="h-4 bg-white/5 rounded-full overflow-hidden border border-white/10">
              <div 
                className="h-full bg-gradient-to-r from-blue-600 via-blue-400 to-indigo-500 transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            {status === 'testing' && (
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs font-bold animate-pulse text-blue-300">
                Measuring {progress < 50 ? 'Download' : 'Upload'} speed...
              </div>
            )}
          </div>

          {status === 'idle' && (
            <button 
              onClick={startTest}
              className="bg-blue-600 hover:bg-blue-500 text-white px-12 py-5 rounded-2xl font-black text-xl transition-all shadow-xl flex items-center justify-center space-x-3 mx-auto active:scale-95"
            >
              <Play className="h-6 w-6 fill-current" />
              <span>Start Speed Test</span>
            </button>
          )}

          {status === 'testing' && (
            <div className="py-5 text-xl font-black animate-pulse flex items-center justify-center space-x-4">
              <RotateCcw className="animate-spin h-6 w-6" />
              <span>Test in Progress...</span>
            </div>
          )}

          {status === 'done' && (
            <div className="space-y-6">
              <div className="text-green-400 font-bold flex items-center justify-center space-x-2">
                <ShieldCheck className="h-6 w-6" />
                <span>Excellent Connection Status!</span>
              </div>
              <button 
                onClick={startTest}
                className="bg-white/10 hover:bg-white/20 text-white px-10 py-4 rounded-xl font-bold transition-all flex items-center justify-center space-x-2 mx-auto border border-white/20"
              >
                <RotateCcw className="h-5 w-5" />
                <span>Retest Connection</span>
              </button>
            </div>
          )}
        </div>
        
        <p className="mt-12 text-blue-100/30 text-xs font-medium">
          Note: This test simulates a performance check on the {ISP_NAME} local network node.
        </p>
      </div>
    </section>
  );
};

export default SpeedTest;
