import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PropertyCard } from './components/PropertyCard';
import { AIChatbot } from './components/AIChatbot';
import { MortgageCalculator } from './components/MortgageCalculator';
import { MarketTrends } from './components/MarketTrends';
import { LoginModal } from './components/LoginModal';
import { AddListingModal } from './components/AddListingModal';
import { PROPERTIES } from './services/mockData'; // Keep for initial state or fallback if needed, but we will fetch
import { PropertyReviews } from './components/PropertyReviews';
import { MortgageWidget } from './components/MortgageWidget';
import { Property, ViewState, Review } from './types';
import { ArrowLeft, Phone, Share2, Heart, CheckCircle, Info, Map as MapIcon, Home, Scale, X, Check, Video, Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react';
import logo from './assets/logo.png';

export default function App() {
  const [viewState, setViewState] = useState<ViewState>('HOME');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  
  // State for property list
  const [allProperties, setAllProperties] = useState<Property[]>([]);
  const [filteredProperties, setFilteredProperties] = useState<Property[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [compareList, setCompareList] = useState<Property[]>([]);

  // Fetch properties on mount
  React.useEffect(() => {
    async function fetchProperties() {
      try {
        const response = await fetch('/api/properties');
        if (!response.ok) throw new Error('Failed to fetch properties');
        const data = await response.json();
        setAllProperties(data);
        setFilteredProperties(data);
      } catch (error) {
        console.error('Error fetching properties:', error);
        // Fallback to mock data if API fails (e.g. during build/preview without server)
        setAllProperties(PROPERTIES);
        setFilteredProperties(PROPERTIES);
      } finally {
        setIsLoading(false);
      }
    }
    fetchProperties();
  }, []);

  // Auth & Modal States
  const [currentUser, setCurrentUser] = useState<string | null>(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isAddListingOpen, setIsAddListingOpen] = useState(false);

  const handlePropertyClick = (property: Property) => {
    setSelectedProperty(property);
    setViewState('DETAILS');
    window.scrollTo(0, 0);
  };

  const handleAddReview = (newReviewData: Omit<Review, 'id' | 'date'>) => {
    if (!selectedProperty) return;

    const newReview: Review = {
      ...newReviewData,
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0]
    };

    const updatedProperty = {
      ...selectedProperty,
      reviews: [...(selectedProperty.reviews || []), newReview]
    };

    setSelectedProperty(updatedProperty);

    // Update in main list as well
    setAllProperties(prev => prev.map(p => p.id === updatedProperty.id ? updatedProperty : p));
    setFilteredProperties(prev => prev.map(p => p.id === updatedProperty.id ? updatedProperty : p));
  };

  const handleBackToHome = () => {
    setSelectedProperty(null);
    setViewState('HOME');
  };

  const handleSearch = (term: string, type: 'Buy' | 'Rent') => {
    const filtered = allProperties.filter(p => {
      const matchesType = type === 'Buy' ? p.status === 'For Sale' : p.status === 'For Rent';
      const matchesTerm = p.location.toLowerCase().includes(term.toLowerCase()) || 
                          p.title.toLowerCase().includes(term.toLowerCase());
      return matchesType && matchesTerm;
    });
    setFilteredProperties(filtered);
    // Scroll to listings
    const listings = document.getElementById('listings-section');
    listings?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCategoryClick = (category: string) => {
    setViewState('HOME');
    window.scrollTo(0, 0);
    
    switch (category) {
      case 'Buy':
        setFilteredProperties(allProperties.filter(p => p.status === 'For Sale'));
        break;
      case 'Rent':
        setFilteredProperties(allProperties.filter(p => p.status === 'For Rent'));
        break;
      case 'Sell':
        setIsAddListingOpen(true);
        break;
      case 'New Projects':
        // Show verified properties as "New Projects" for demo
        setFilteredProperties(allProperties.filter(p => p.verified));
        break;
      case 'Commercial':
        // Filter for Office type
        setFilteredProperties(allProperties.filter(p => p.type === 'Office'));
        break;
      case 'Find Agent':
         setViewState('AGENTS');
         break;
      default:
        setFilteredProperties(allProperties);
    }
  };

  const handleLogoClick = () => {
    setViewState('HOME');
    setFilteredProperties(allProperties);
    window.scrollTo(0, 0);
  };

  const toggleCompare = (property: Property) => {
    setCompareList(prev => {
      const exists = prev.find(p => p.id === property.id);
      if (exists) {
        return prev.filter(p => p.id !== property.id);
      }
      if (prev.length >= 4) {
        alert("You can compare up to 4 properties.");
        return prev;
      }
      return [...prev, property];
    });
  };

  const clearCompare = () => setCompareList([]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-AE').format(price);
  };

  // Auth Handlers
  const handleLogin = (name: string) => {
    setCurrentUser(name);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  // Add Listing Handler
  const handleAddProperty = async (newProperty: Property) => {
    try {
      const response = await fetch('/api/properties', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newProperty),
      });

      if (!response.ok) throw new Error('Failed to add property');
      
      const savedProperty = await response.json();

      // Add to main list
      const updatedList = [savedProperty, ...allProperties];
      setAllProperties(updatedList);
      // Also update current view/filter so user sees it immediately
      setFilteredProperties([savedProperty, ...filteredProperties]);
      // Scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      console.error('Error adding property:', error);
      alert('Failed to add property. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-gray-900 pb-20">
      <Navbar 
        currentUser={currentUser}
        onLoginClick={() => setIsLoginOpen(true)}
        onLogoutClick={handleLogout}
        onAddListingClick={() => setIsAddListingOpen(true)}
        onCategoryClick={handleCategoryClick}
        onLogoClick={handleLogoClick}
      />

      <LoginModal 
        isOpen={isLoginOpen} 
        onClose={() => setIsLoginOpen(false)} 
        onLogin={handleLogin} 
      />

      <AddListingModal 
        isOpen={isAddListingOpen} 
        onClose={() => setIsAddListingOpen(false)} 
        onAdd={handleAddProperty} 
      />

      {viewState === 'HOME' && (
        <>
          <Hero 
            onSearch={handleSearch} 
            onAddListingClick={() => setIsAddListingOpen(true)}
          />
          
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" id="listings-section">
            <div className="flex justify-between items-end mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 font-serif">Featured Properties</h2>
                <p className="text-gray-500 mt-2">Hand-picked selection of luxury properties for you.</p>
              </div>
              <div className="hidden sm:flex gap-2">
                <select className="bg-white border border-gray-200 text-gray-700 text-sm rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-amber-400">
                  <option>Sort by: Recommended</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Loading State */}
            {isLoading ? (
              <div className="flex justify-center items-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
              </div>
            ) : filteredProperties.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProperties.map(property => (
                  <PropertyCard 
                    key={property.id} 
                    property={property} 
                    onClick={handlePropertyClick}
                    isSelectedForCompare={!!compareList.find(p => p.id === property.id)}
                    onToggleCompare={toggleCompare}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
                <Info size={48} className="mx-auto text-gray-300 mb-4" />
                <h3 className="text-xl font-medium text-gray-900">No properties found</h3>
                <p className="text-gray-500">Try adjusting your search filters or browse other categories.</p>
                <button 
                  onClick={handleLogoClick} 
                  className="mt-4 text-amber-600 font-semibold hover:underline"
                >
                  View All Properties
                </button>
              </div>
            )}

            {/* Mortgage Section */}
            <MortgageCalculator />

            {/* Market Trends Section */}
            <div className="mt-16">
               <MarketTrends />
            </div>

          </main>
        </>
      )}

      {viewState === 'DETAILS' && selectedProperty && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in zoom-in-95 duration-200">
          <button 
            onClick={handleBackToHome}
            className="flex items-center gap-2 text-gray-600 hover:text-amber-600 mb-6 font-medium transition-colors"
          >
            <ArrowLeft size={20} /> Back to Search
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Image Gallery */}
              <div className="h-[400px] md:h-[500px] rounded-3xl overflow-hidden shadow-lg relative group">
                <img 
                  src={selectedProperty.imageUrl} 
                  alt={selectedProperty.title} 
                  className="w-full h-full object-cover"
                />
                <button className="absolute top-6 right-6 bg-white p-2.5 rounded-full shadow-md hover:bg-gray-50 text-gray-400 hover:text-red-500 transition-colors">
                  <Heart size={22} />
                </button>
                
                {/* Verified Badge */}
                {selectedProperty.verified && (
                  <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm text-amber-600 text-sm font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-sm">
                     <CheckCircle size={14} fill="#d97706" className="text-white" />
                     Verified
                  </div>
                )}

                {/* 360 View Button */}
                <div className="absolute bottom-6 right-6">
                   <button className="bg-white/90 backdrop-blur-sm text-gray-900 px-4 py-2 rounded-xl font-bold flex items-center gap-2 shadow-lg hover:bg-white transition-colors">
                      <Video size={20} /> 360 View
                   </button>
                </div>

                <div className="absolute bottom-6 right-36 bg-black/70 text-white px-3 py-1.5 rounded-lg text-xs font-bold backdrop-blur-sm">
                  1/15 Photos
                </div>
              </div>

              {/* Property Info Card */}
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <div className="mb-6">
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 font-serif mb-2">{selectedProperty.title}</h1>
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                        <div className="flex items-center gap-2 text-gray-500 font-medium">
                            <MapIcon size={20} />
                            {selectedProperty.location}
                        </div>
                        <p className="text-3xl md:text-4xl font-bold text-blue-500 font-serif">
                            {selectedProperty.currency} {new Intl.NumberFormat('en-AE').format(selectedProperty.price)}
                        </p>
                    </div>
                </div>

                {/* Stats Row */}
                <div className="border-t border-b border-gray-100 py-6 mb-8">
                    <div className="grid grid-cols-3 gap-4 text-center divide-x divide-gray-100">
                        <div>
                            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">BEDROOMS</p>
                            <p className="text-3xl font-serif font-bold text-gray-900">{selectedProperty.beds}</p>
                        </div>
                        <div>
                            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">BATHROOMS</p>
                            <p className="text-3xl font-serif font-bold text-gray-900">{selectedProperty.baths}</p>
                        </div>
                        <div>
                            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">AREA (SQFT)</p>
                            <p className="text-3xl font-serif font-bold text-gray-900">{selectedProperty.sqft}</p>
                        </div>
                    </div>
                </div>

                <div className="mb-8">
                  <h3 className="font-bold text-lg mb-3 font-serif">Description</h3>
                  <p className="text-gray-600 leading-relaxed text-lg">{selectedProperty.description}</p>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-4 font-serif">Amenities</h3>
                  <div className="flex flex-wrap gap-3">
                    {selectedProperty.amenities.map((amenity, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-gray-700 bg-gray-100 px-4 py-2 rounded-full font-medium">
                        <CheckCircle size={16} className="text-amber-500" />
                        <span className="text-sm">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Market Trends Section */}
                <div className="mt-8 pt-8 border-t border-gray-100">
                    <MarketTrends 
                    location={selectedProperty.location} 
                    currentPrice={selectedProperty.price}
                    type={selectedProperty.type}
                    />
                </div>

                {/* Reviews Section */}
                <PropertyReviews 
                  reviews={selectedProperty.reviews || []} 
                  onAddReview={handleAddReview} 
                />
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Agent Card */}
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative">
                    <img src={selectedProperty.agent.image} alt="Agent" className="w-16 h-16 rounded-full object-cover border-2 border-amber-100" />
                    <div className="absolute -bottom-1 -right-1 bg-green-500 rounded-full p-1 border-2 border-white">
                        <Check size={10} className="text-white" />
                    </div>
                  </div>
                  <div>
                    <p className="font-bold text-lg text-gray-900 font-serif">{selectedProperty.agent.name}</p>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">Senior Property Consultant</p>
                    <div className="flex items-center gap-1 mt-1 text-green-600 text-xs font-bold bg-green-50 px-2 py-0.5 rounded-full w-fit">
                      <CheckCircle size={12} /> Super Agent
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-4">
                  <button className="flex items-center justify-center gap-2 bg-amber-600 text-white py-3 px-4 rounded-xl font-bold hover:bg-amber-700 transition-colors shadow-lg shadow-amber-500/20">
                    <Phone size={18} /> Call
                  </button>
                  <button className="flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 px-4 rounded-xl font-bold hover:bg-[#128C7E] transition-colors shadow-lg shadow-green-500/20">
                    WhatsApp
                  </button>
                </div>
                <button className="w-full flex items-center justify-center gap-2 border-2 border-gray-200 text-gray-700 py-3 px-4 rounded-xl font-bold hover:border-gray-300 hover:bg-gray-50 transition-colors">
                  <Share2 size={18} /> Share Property
                </button>
              </div>
              
              {/* Map Card */}
              <div className="bg-amber-50 rounded-3xl h-48 relative overflow-hidden flex items-center justify-center group cursor-pointer border border-amber-100">
                 <div className="text-center z-10">
                    <button className="bg-white text-gray-900 px-6 py-3 rounded-xl font-bold shadow-md flex items-center gap-2 hover:scale-105 transition-transform">
                        <MapIcon size={20} className="text-amber-500" />
                        View on Map
                    </button>
                 </div>
              </div>

              {/* Mortgage Calculator Widget */}
              <MortgageWidget 
                price={selectedProperty.price} 
                currency={selectedProperty.currency} 
              />
            </div>
          </div>
        </div>
      )}

      {viewState === 'COMPARE' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in zoom-in-95 duration-200">
           <button 
            onClick={handleBackToHome}
            className="flex items-center gap-2 text-gray-500 hover:text-amber-600 mb-6 font-medium transition-colors"
          >
            <ArrowLeft size={20} /> Back to Search
          </button>

          <h1 className="text-3xl font-bold mb-8 text-gray-900">Compare Properties</h1>
          
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="p-4 text-left min-w-[150px] font-medium text-gray-500">Feature</th>
                    {compareList.map(prop => (
                      <th key={prop.id} className="p-4 min-w-[250px] relative">
                        <button 
                          onClick={() => toggleCompare(prop)} 
                          className="absolute top-2 right-2 text-gray-400 hover:text-red-500 p-1"
                        >
                          <X size={16} />
                        </button>
                        <div className="h-40 rounded-xl overflow-hidden mb-3">
                          <img src={prop.imageUrl} alt={prop.title} className="w-full h-full object-cover" />
                        </div>
                        <h3 className="font-bold text-gray-900 line-clamp-2">{prop.title}</h3>
                        <p className="text-amber-600 font-bold mt-1 text-lg">
                          {prop.currency} {formatPrice(prop.price)}
                        </p>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <td className="p-4 font-medium text-gray-500">Location</td>
                    {compareList.map(prop => (
                      <td key={prop.id} className="p-4 text-gray-900 font-medium">{prop.location}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-gray-500">Type</td>
                    {compareList.map(prop => (
                      <td key={prop.id} className="p-4 text-gray-900">{prop.type}</td>
                    ))}
                  </tr>
                   <tr>
                    <td className="p-4 font-medium text-gray-500">Status</td>
                    {compareList.map(prop => (
                      <td key={prop.id} className="p-4 text-gray-900">
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${
                          prop.status === 'For Sale' ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600'
                        }`}>
                          {prop.status}
                        </span>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-gray-500">Beds</td>
                    {compareList.map(prop => (
                      <td key={prop.id} className="p-4 text-gray-900">{prop.beds} Bedrooms</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-gray-500">Baths</td>
                    {compareList.map(prop => (
                      <td key={prop.id} className="p-4 text-gray-900">{prop.baths} Bathrooms</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-gray-500">Area</td>
                    {compareList.map(prop => (
                      <td key={prop.id} className="p-4 text-gray-900">{prop.area} sqft</td>
                    ))}
                  </tr>
                   <tr>
                    <td className="p-4 font-medium text-gray-500 align-top">Amenities</td>
                    {compareList.map(prop => (
                      <td key={prop.id} className="p-4 text-gray-900">
                        <ul className="list-disc pl-4 text-sm text-gray-600 space-y-1">
                          {prop.amenities.map((a, i) => <li key={i}>{a}</li>)}
                        </ul>
                      </td>
                    ))}
                  </tr>
                   <tr>
                    <td className="p-4 font-medium text-gray-500 align-top">Agent</td>
                    {compareList.map(prop => (
                      <td key={prop.id} className="p-4 text-gray-900">
                        <div className="flex items-center gap-2">
                           <img src={prop.agent.image} className="w-8 h-8 rounded-full object-cover" />
                           <span className="text-sm font-medium">{prop.agent.name}</span>
                        </div>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4"></td>
                    {compareList.map(prop => (
                      <td key={prop.id} className="p-4">
                        <button 
                          onClick={() => handlePropertyClick(prop)}
                          className="w-full bg-amber-600 text-white py-2 rounded-lg font-medium hover:bg-amber-700 transition-colors"
                        >
                          View Details
                        </button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
            {compareList.length === 0 && (
              <div className="p-12 text-center text-gray-500">
                No properties selected for comparison. Go back and select some!
              </div>
            )}
          </div>
        </div>
      )}

      {viewState === 'AGENTS' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-in fade-in zoom-in-95 duration-200">
          <button 
            onClick={handleBackToHome}
            className="flex items-center gap-2 text-gray-600 hover:text-amber-600 mb-6 font-medium transition-colors"
          >
            <ArrowLeft size={20} /> Back to Search
          </button>

          <h1 className="text-3xl font-bold mb-8 text-gray-900 font-serif">Our Top Agents</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from(new Set(allProperties.map(p => p.agent.name))).map(agentName => {
              const agent = allProperties.find(p => p.agent.name === agentName)?.agent;
              if (!agent) return null;
              
              return (
                <div key={agentName} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-md transition-shadow">
                  <div className="relative mb-4">
                    <img src={agent.image} alt={agent.name} className="w-24 h-24 rounded-full object-cover border-4 border-amber-50" />
                    <div className="absolute bottom-0 right-0 bg-green-500 rounded-full p-1.5 border-2 border-white">
                      <Check size={12} className="text-white" />
                    </div>
                  </div>
                  <h3 className="font-bold text-xl text-gray-900 font-serif mb-1">{agent.name}</h3>
                  <p className="text-gray-500 text-sm uppercase tracking-wide mb-4">Senior Property Consultant</p>
                  
                  <div className="flex items-center gap-2 text-green-600 text-xs font-bold bg-green-50 px-3 py-1 rounded-full mb-6">
                    <CheckCircle size={14} /> Super Agent
                  </div>

                  <div className="w-full space-y-3">
                    <button className="w-full flex items-center justify-center gap-2 bg-amber-600 text-white py-2.5 rounded-xl font-bold hover:bg-amber-700 transition-colors">
                      <Phone size={18} /> {agent.phone}
                    </button>
                    <button className="w-full flex items-center justify-center gap-2 bg-[#25D366] text-white py-2.5 rounded-xl font-bold hover:bg-[#128C7E] transition-colors">
                      WhatsApp
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Floating Compare Bar */}
      {viewState === 'HOME' && compareList.length > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-gray-900 text-white px-6 py-4 rounded-full shadow-2xl flex items-center gap-6 animate-in slide-in-from-bottom-10 fade-in duration-300">
          <div className="flex items-center gap-3">
             <div className="flex -space-x-3">
              {compareList.map(p => (
                <img key={p.id} src={p.imageUrl} className="w-10 h-10 rounded-full border-2 border-gray-900 object-cover" alt="" />
              ))}
            </div>
            <span className="font-medium text-sm">{compareList.length} properties selected</span>
          </div>
          
          <div className="h-6 w-px bg-gray-700"></div>

          <div className="flex items-center gap-3">
             <button 
              onClick={clearCompare}
              className="text-gray-400 hover:text-white text-sm font-medium transition-colors"
            >
              Clear
            </button>
            <button 
              onClick={() => setViewState('COMPARE')}
              className="bg-amber-600 hover:bg-amber-500 text-white px-5 py-2 rounded-full font-bold text-sm transition-colors flex items-center gap-2"
            >
              Compare Now <Scale size={16} />
            </button>
          </div>
        </div>
      )}

      <AIChatbot 
        context={
          selectedProperty 
            ? `Viewing property: ${selectedProperty.title} in ${selectedProperty.location}. Price: ${selectedProperty.price} ${selectedProperty.currency}. Type: ${selectedProperty.type}. Agent: ${selectedProperty.agent.name}.` 
            : viewState === 'COMPARE' && compareList.length > 0
              ? `Comparing ${compareList.length} properties: ${compareList.map(p => p.title).join(', ')}.`
              : undefined
        } 
      />

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-20 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="mb-6 cursor-pointer" onClick={handleLogoClick}>
                 <img src={logo} alt="Properticious Logo" className="h-16 md:h-[88px] w-auto" />
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">
                The next generation property finder platform powered by Artificial Intelligence.
              </p>
              <div className="flex gap-4 mt-6">
                <button className="text-gray-400 hover:text-blue-600 transition-colors"><Facebook size={20} /></button>
                <button className="text-gray-400 hover:text-sky-500 transition-colors"><Twitter size={20} /></button>
                <button className="text-gray-400 hover:text-pink-600 transition-colors"><Instagram size={20} /></button>
                <button className="text-gray-400 hover:text-blue-700 transition-colors"><Linkedin size={20} /></button>
                <button className="text-gray-400 hover:text-red-600 transition-colors"><Youtube size={20} /></button>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><button onClick={() => handleCategoryClick('Buy')} className="hover:text-amber-600 text-left w-full">Buy Property</button></li>
                <li><button onClick={() => handleCategoryClick('Rent')} className="hover:text-amber-600 text-left w-full">Rent Property</button></li>
                <li><button onClick={() => handleCategoryClick('Commercial')} className="hover:text-amber-600 text-left w-full">Commercial</button></li>
                <li><button onClick={() => handleCategoryClick('New Projects')} className="hover:text-amber-600 text-left w-full">New Projects</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-4">About</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><button onClick={() => alert("About Us page coming soon!")} className="hover:text-amber-600 text-left w-full">About Us</button></li>
                <li><button onClick={() => alert("Careers page coming soon!")} className="hover:text-amber-600 text-left w-full">Careers</button></li>
                <li><button onClick={() => alert("Privacy Policy coming soon!")} className="hover:text-amber-600 text-left w-full">Privacy Policy</button></li>
                <li><button onClick={() => alert("Terms of Service coming soon!")} className="hover:text-amber-600 text-left w-full">Terms of Service</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Get the App</h4>
              <p className="text-gray-500 text-sm mb-4">Experience the best of Properticious on mobile.</p>
              <div className="flex gap-2">
                <button onClick={() => alert("App Store link coming soon!")} className="bg-black text-white px-4 py-2 rounded-lg text-xs font-medium flex items-center gap-1 hover:bg-gray-800 transition-colors">
                  App Store
                </button>
                <button onClick={() => alert("Google Play link coming soon!")} className="bg-black text-white px-4 py-2 rounded-lg text-xs font-medium flex items-center gap-1 hover:bg-gray-800 transition-colors">
                  Google Play
                </button>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-100 pt-8 text-center text-sm text-gray-400">
            &copy; 2026 Properticious. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}