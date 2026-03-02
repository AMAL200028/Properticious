import React, { useState } from 'react';
import { Property } from '../types';
import { MapPin, Bed, Bath, Square, Heart, CheckCircle, Scale, Share2, Facebook, Twitter, Linkedin, Mail, Link as LinkIcon } from 'lucide-react';

interface PropertyCardProps {
  property: Property;
  onClick: (property: Property) => void;
  isSelectedForCompare?: boolean;
  onToggleCompare?: (property: Property) => void;
}

export function PropertyCard({ property, onClick, isSelectedForCompare, onToggleCompare }: PropertyCardProps) {
  const [isShareOpen, setIsShareOpen] = useState(false);

  const handleShare = (platform: string) => {
    const url = `${window.location.origin}/property/${property.id}`;
    const text = `Check out this property: ${property.title}`;
    
    switch (platform) {
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'linkedin':
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'email':
        window.location.href = `mailto:?subject=${encodeURIComponent(text)}&body=${encodeURIComponent(url)}`;
        break;
      case 'copy':
        navigator.clipboard.writeText(url);
        alert('Link copied to clipboard!');
        break;
    }
    setIsShareOpen(false);
  };

  return (
    <div 
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 cursor-pointer flex flex-col h-full relative"
      onClick={() => onClick(property)}
      onMouseLeave={() => setIsShareOpen(false)}
    >
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden">
        <img 
          src={property.imageUrl} 
          alt={property.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        
        {/* Status Badge */}
        <div className="absolute top-4 left-4 flex gap-2 z-10">
          <span className="bg-amber-600/90 backdrop-blur-sm text-white text-xs font-medium px-3 py-1 rounded-full shadow-sm">
            {property.status}
          </span>
        </div>

        {/* Verified Badge */}
        {property.verified && (
          <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm text-amber-600 text-xs font-bold px-2 py-1 rounded-md flex items-center gap-1 shadow-sm z-10">
             <CheckCircle size={12} fill="#d97706" className="text-white" />
             Verified
          </div>
        )}

        {/* Action Buttons Container */}
        <div className="absolute top-4 right-4 flex flex-col gap-2 z-20">
            {/* Share Button */}
            <div className="relative">
                <button
                onClick={(e) => {
                    e.stopPropagation();
                    setIsShareOpen(!isShareOpen);
                }}
                className="p-2 rounded-full shadow-md bg-white/90 text-gray-600 hover:bg-white hover:text-amber-600 transition-colors"
                title="Share"
                >
                <Share2 size={18} />
                </button>

                {/* Share Dropdown */}
                {isShareOpen && (
                <div 
                    className="absolute top-10 right-0 bg-white rounded-xl shadow-xl border border-gray-100 p-2 flex flex-col gap-1 w-40 animate-in fade-in zoom-in-95 duration-200"
                    onClick={(e) => e.stopPropagation()}
                >
                    <button 
                    onClick={() => handleShare('facebook')}
                    className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg w-full text-left transition-colors"
                    >
                    <Facebook size={14} className="text-blue-600" /> Facebook
                    </button>
                    <button 
                    onClick={() => handleShare('twitter')}
                    className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg w-full text-left transition-colors"
                    >
                    <Twitter size={14} className="text-sky-500" /> Twitter
                    </button>
                    <button 
                    onClick={() => handleShare('linkedin')}
                    className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg w-full text-left transition-colors"
                    >
                    <Linkedin size={14} className="text-blue-700" /> LinkedIn
                    </button>
                    <button 
                    onClick={() => handleShare('email')}
                    className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg w-full text-left transition-colors"
                    >
                    <Mail size={14} className="text-gray-600" /> Email
                    </button>
                    <div className="h-px bg-gray-100 my-1"></div>
                    <button 
                    onClick={() => handleShare('copy')}
                    className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg w-full text-left transition-colors"
                    >
                    <LinkIcon size={14} className="text-gray-500" /> Copy Link
                    </button>
                </div>
                )}
            </div>

            {/* Compare Button */}
            <button
            onClick={(e) => {
                e.stopPropagation();
                onToggleCompare?.(property);
            }}
            className={`p-2 rounded-full shadow-md transition-colors ${
                isSelectedForCompare 
                ? 'bg-amber-600 text-white' 
                : 'bg-white/90 text-gray-600 hover:bg-white hover:text-amber-600'
            }`}
            title={isSelectedForCompare ? "Remove from compare" : "Add to compare"}
            >
            <Scale size={18} />
            </button>
            
            {/* Like Button (Placeholder) */}
             <button
            onClick={(e) => {
                e.stopPropagation();
                // Add like logic here
            }}
            className="p-2 rounded-full shadow-md bg-white/90 text-gray-600 hover:bg-white hover:text-red-500 transition-colors"
            title="Like"
            >
            <Heart size={18} />
            </button>
        </div>

      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-lg font-medium text-gray-900 mb-1 line-clamp-1">{property.title}</h3>
        <p className="text-amber-600 font-bold text-lg mb-2">
          AED {new Intl.NumberFormat('en-AE').format(property.price)}
        </p>
        
        <div className="flex items-center text-gray-500 text-sm mb-4">
          <MapPin size={14} className="mr-1" />
          <span className="line-clamp-1">{property.location}</span>
        </div>

        <div className="mt-auto pt-4 border-t border-gray-100 flex justify-between text-gray-600 text-sm">
          <div className="flex items-center gap-1">
            <Bed size={16} />
            <span>{property.beds} Beds</span>
          </div>
          <div className="flex items-center gap-1">
            <Bath size={16} />
            <span>{property.baths} Baths</span>
          </div>
          <div className="flex items-center gap-1">
            <Square size={16} />
            <span>{property.sqft} sqft</span>
          </div>
        </div>
      </div>
    </div>
  );
}
