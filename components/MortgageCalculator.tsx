import React from 'react';
import { ArrowRight, QrCode } from 'lucide-react';

export function MortgageCalculator() {
  return (
    <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-3xl overflow-hidden shadow-xl my-16">
      <div className="flex flex-col lg:flex-row">
        
        {/* Left Content */}
        <div className="p-8 md:p-12 lg:w-1/2 flex flex-col justify-center text-white">
          <h2 className="text-4xl md:text-5xl font-serif font-medium mb-6 leading-tight">
            Get your mortgage pre-approved in minutes.
          </h2>
          <p className="text-white/90 text-lg mb-8">
            Apply now and speak to a Mortgage Advisor. It's free, with no obligation. Check your mortgage eligibility:
          </p>
          
          <div className="space-y-4 mb-8">
            <div className="flex items-start gap-3">
              <div className="mt-1 text-indigo-200">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <p className="text-white/90">Property value from AED 500,000</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="mt-1 text-indigo-200">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <p className="text-white/90">Monthly income of AED 10,000+ (UAE residents) or AED 25,000+ (non-residents)</p>
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="p-8 md:p-12 lg:w-1/2 bg-brand-300/20 backdrop-blur-sm flex flex-col justify-center">
            <div className="bg-brand-100 p-8 rounded-2xl shadow-lg max-w-md mx-auto w-full">
                <div className="space-y-4">
                    <input 
                        type="text" 
                        placeholder="Name (optional)" 
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-400 focus:border-transparent outline-none"
                    />
                    <input 
                        type="email" 
                        placeholder="Email (optional)" 
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-400 focus:border-transparent outline-none"
                    />
                    <div className="flex gap-2">
                        <div className="w-24 px-3 py-3 rounded-lg border border-gray-300 bg-white flex items-center justify-center gap-1">
                            <img src="https://flagcdn.com/w40/ae.png" alt="UAE" className="w-6 h-4 object-cover" />
                            <span className="text-sm text-gray-600">+971</span>
                        </div>
                        <input 
                            type="tel" 
                            placeholder="Phone number" 
                            className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-400 focus:border-transparent outline-none"
                        />
                    </div>
                    
                    <button className="w-full bg-rose-500 hover:bg-rose-600 text-white font-bold py-3 rounded-lg transition-colors shadow-md mt-4">
                        Apply
                    </button>
                </div>
            </div>
        </div>
      </div>
      
      {/* App Download Section (Simulated) */}
      <div className="bg-slate-900 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-white">
              <h3 className="text-3xl font-serif mb-2">Track your home's worth.</h3>
              <h3 className="text-3xl font-serif mb-4">Plan your next move</h3>
              <p className="text-white/80 mb-2">Get instant valuations, trends & forecasts</p>
              <ul className="list-disc list-inside text-white/80">
                  <li>all in the app</li>
              </ul>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-lg">
              <QrCode size={120} className="text-gray-900" />
              <p className="text-center text-xs mt-2 text-gray-500">Scan to download</p>
          </div>
          <div className="hidden lg:block relative w-48 h-64">
               {/* Phone Mockup Placeholder */}
               <div className="absolute inset-0 bg-gray-900 rounded-[2rem] border-4 border-gray-800 shadow-2xl overflow-hidden">
                   <div className="w-full h-full bg-indigo-50 flex items-center justify-center">
                       <span className="text-indigo-600 font-bold">App Preview</span>
                   </div>
               </div>
          </div>
      </div>
    </div>
  );
}
