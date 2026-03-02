import React, { useState } from 'react';
import { Search, MapPin } from 'lucide-react';
import heroBg from '../assets/home.jpg';

interface HeroProps {
  onSearch: (term: string, type: 'Buy' | 'Rent') => void;
  onAddListingClick: () => void;
}

export function Hero({ onSearch, onAddListingClick }: HeroProps) {
  const [activeTab, setActiveTab] = useState<'Buy' | 'Rent' | 'Sell'>('Buy');
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = () => {
    if (activeTab === 'Sell') {
      onAddListingClick();
    } else {
      onSearch(searchTerm, activeTab);
    }
  };

  return (
    <div className="relative bg-stone-900 overflow-hidden min-h-[600px] flex flex-col justify-center">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 opacity-100">
         {/* Using a placeholder that resembles the hand holding keys concept */}
         <img 
            src={heroBg} 
            alt="Real Estate Background" 
            className="w-full h-full object-cover object-center opacity-50 mix-blend-multiply"
         />
         <div className="absolute inset-0 bg-gradient-to-b from-stone-900/80 to-stone-900/40"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-10 pb-20">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white drop-shadow-md mb-4 leading-tight">
            Find Your Dream Home <br />
            <span className="text-white">Intelligently</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 font-medium max-w-2xl mx-auto drop-shadow-sm">
            Search properties in Dubai with AI-driven insights and market trends.
          </p>
        </div>

        {/* Search Box Container */}
        <div className="max-w-4xl mx-auto bg-white/30 backdrop-blur-md p-2 rounded-[2rem] shadow-xl border border-white/40">
          <div className="bg-white/40 rounded-[1.8rem] p-6">
            
            {/* Tabs */}
            <div className="flex space-x-8 mb-6 border-b border-gray-600/30 pb-2 w-fit mx-auto md:mx-0">
              {['Buy', 'Rent', 'Sell'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`text-lg font-serif font-medium px-4 py-1 transition-colors relative ${
                    activeTab === tab 
                      ? 'text-gray-900' 
                      : 'text-gray-700 hover:text-gray-900'
                  }`}
                >
                  {tab}
                  {activeTab === tab && (
                    <div className="absolute bottom-[-9px] left-0 right-0 h-0.5 bg-gray-900"></div>
                  )}
                </button>
              ))}
            </div>

            {/* Search Input Area */}
            <div className="flex flex-col md:flex-row gap-4 items-center">
              <div className="relative flex-grow w-full">
                <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-600" />
                </div>
                <input
                  type="text"
                  className="block w-full pl-14 pr-4 py-4 bg-white/90 border-none rounded-full text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-400/50 transition-all font-serif"
                  placeholder={activeTab === 'Sell' ? "Ready to sell? Click Search!" : `Enter a location to ${activeTab.toLowerCase()}...`}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                />
              </div>
              
              <button
                onClick={handleSearch}
                className="w-full md:w-auto bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 px-12 rounded-full transition-transform transform hover:scale-105 shadow-md text-lg"
              >
                Search
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
