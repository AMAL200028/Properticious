import React, { useState } from 'react';
import { X, Upload, Check } from 'lucide-react';
import { Property } from '../types';

interface AddListingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (property: Property) => void;
}

export const AddListingModal: React.FC<AddListingModalProps> = ({ isOpen, onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    location: '',
    beds: '',
    baths: '',
    area: '',
    type: 'Apartment',
    status: 'For Sale', // Default
    description: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newProperty: Property = {
      id: Date.now().toString(),
      title: formData.title,
      price: Number(formData.price),
      currency: 'AED',
      location: formData.location,
      beds: Number(formData.beds),
      baths: Number(formData.baths),
      area: Number(formData.area),
      type: formData.type as any,
      status: formData.status as any,
      imageUrl: `https://picsum.photos/800/600?random=${Date.now()}`, // Random image for demo
      description: formData.description,
      amenities: ['New Listing', 'Unfurnished'],
      coordinates: { lat: 25.2048, lng: 55.2708 }, // Default coordinates (Dubai)
      agent: {
        name: 'You',
        image: 'https://ui-avatars.com/api/?name=You&background=0ea5e9&color=fff',
        phone: '+971 50 000 0000'
      }
    };
    onAdd(newProperty);
    onClose();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50 sticky top-0 z-10">
          <h3 className="font-bold text-lg text-gray-900">List Your Property</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Property Title</label>
            <input name="title" required onChange={handleChange} className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none" placeholder="e.g. Spacious 2BHK in Downtown" />
          </div>

          <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">Purpose</label>
             <select name="status" onChange={handleChange} className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none bg-white">
               <option value="For Sale">Sell (For Sale)</option>
               <option value="For Rent">Rent Out (For Rent)</option>
             </select>
          </div>

          <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">Property Type</label>
             <select name="type" onChange={handleChange} className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none bg-white">
               <option value="Apartment">Apartment</option>
               <option value="Villa">Villa</option>
               <option value="Townhouse">Townhouse</option>
               <option value="Penthouse">Penthouse</option>
             </select>
          </div>

          <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">Price (AED)</label>
             <input name="price" type="number" required onChange={handleChange} className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none" placeholder="0.00" />
          </div>

          <div className="">
            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
            <input name="location" required onChange={handleChange} className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none" placeholder="e.g. Dubai Marina" />
          </div>

          <div className="grid grid-cols-3 gap-2 md:col-span-2">
            <div>
               <label className="block text-sm font-medium text-gray-700 mb-1">Beds</label>
               <input name="beds" type="number" required onChange={handleChange} className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none" />
            </div>
            <div>
               <label className="block text-sm font-medium text-gray-700 mb-1">Baths</label>
               <input name="baths" type="number" required onChange={handleChange} className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none" />
            </div>
            <div>
               <label className="block text-sm font-medium text-gray-700 mb-1">Area (sqft)</label>
               <input name="area" type="number" required onChange={handleChange} className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none" />
            </div>
          </div>

          <div className="md:col-span-2">
             <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
             <textarea name="description" rows={3} required onChange={handleChange} className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none" placeholder="Describe the property..." />
          </div>

          <div className="md:col-span-2 border-2 border-dashed border-gray-200 rounded-xl p-6 flex flex-col items-center justify-center text-gray-400 bg-gray-50">
             <Upload size={32} className="mb-2" />
             <p className="text-sm">Photos will be auto-generated for this demo.</p>
          </div>

          <div className="md:col-span-2 pt-4">
            <button type="submit" className="w-full bg-gray-900 text-white font-bold py-3 rounded-xl hover:bg-gray-800 transition-colors flex items-center justify-center gap-2">
              <Check size={20} /> Publish Listing
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};