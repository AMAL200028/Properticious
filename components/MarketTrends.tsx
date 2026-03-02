import React from 'react';
import { TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface MarketTrendsProps {
  location?: string;
  currentPrice?: number;
  type?: string;
}

export const MarketTrends: React.FC<MarketTrendsProps> = ({ 
  location = 'Dubai', 
  currentPrice = 2500000, 
  type = 'Property' 
}) => {
  // Mock trend data generation
  const isUp = Math.random() > 0.4; // Randomize slightly for demo
  const percentChange = (Math.random() * 5 + 1).toFixed(1);
  
  // Generate a simple path for the chart
  const points = [20, 40, 35, 55, 45, 70, 65, 80, 75, 90, 110, isUp ? 120 : 90];
  const pathData = `M 0,${120 - points[0]} ` + points.map((p, i) => `L ${i * 27},${120 - (p * 0.8)}`).join(' ');

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mt-6">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="font-bold text-lg text-gray-900 flex items-center gap-2">
            <TrendingUp size={20} className="text-brand-600" />
            Market Trends
          </h3>
          <p className="text-sm text-gray-500 mt-1">Price history for {type}s in {location}</p>
        </div>
        <div className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${isUp ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
          {isUp ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
          {percentChange}% vs last year
        </div>
      </div>

      <div className="relative h-48 w-full bg-gradient-to-b from-brand-50/30 to-transparent rounded-xl border-b border-l border-gray-100 p-4 overflow-hidden">
         <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 300 120">
             <path 
               d={pathData} 
               fill="none" 
               stroke={isUp ? "#10b981" : "#ef4444"} 
               strokeWidth="3" 
               vectorEffect="non-scaling-stroke"
               className="drop-shadow-sm"
               strokeLinecap="round"
               strokeLinejoin="round"
             />
             <path 
               d={`${pathData} L 300,150 L 0,150 Z`} 
               fill={isUp ? "rgba(16, 185, 129, 0.05)" : "rgba(239, 68, 68, 0.05)"} 
               stroke="none" 
             />
         </svg>
         
         {/* X Axis Labels */}
         <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-gray-400 transform translate-y-6 pt-2">
            <span>Jan</span>
            <span>Apr</span>
            <span>Jul</span>
            <span>Oct</span>
            <span>Dec</span>
         </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4 mt-8">
        <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
           <p className="text-xs text-gray-500 mb-1">Avg. Price / sqft</p>
           <p className="font-bold text-gray-900">AED {Math.round(currentPrice / 1000 * (0.8 + Math.random()*0.4)).toLocaleString()}</p>
        </div>
        <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
           <p className="text-xs text-gray-500 mb-1">Est. Rental Yield</p>
           <p className="font-bold text-gray-900">{(Math.random() * 3 + 4).toFixed(2)}%</p>
        </div>
      </div>
    </div>
  );
};