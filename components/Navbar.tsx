import React from 'react';
import { User, Plus, Search, Menu, X } from 'lucide-react';
import logo from '../assets/logo.png';

interface NavbarProps {
  currentUser: string | null;
  onLoginClick: () => void;
  onLogoutClick: () => void;
  onAddListingClick: () => void;
  onCategoryClick: (category: string) => void;
  onLogoClick: () => void;
}

export function Navbar({ 
  currentUser, 
  onLoginClick, 
  onLogoutClick, 
  onAddListingClick, 
  onCategoryClick,
  onLogoClick
}: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const NavLink = ({ label, onClick }: { label: string, onClick?: () => void }) => (
    <button 
      onClick={() => {
        onClick?.();
        onCategoryClick(label);
      }}
      className="text-gray-800 hover:text-amber-600 font-medium text-sm transition-colors"
    >
      {label}
    </button>
  );

  return (
    <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-amber-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={onLogoClick}>
            <img src={logo} alt="Properticious Logo" className="h-16 md:h-[88px] w-auto" />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1 bg-amber-50 px-2 py-1 rounded-full shadow-sm border border-amber-100">
            <div className="px-6 py-2 rounded-full hover:bg-white/50 transition-colors">
                <NavLink label="Buy" />
            </div>
            <div className="px-6 py-2 rounded-full hover:bg-white/50 transition-colors">
                <NavLink label="Rent" />
            </div>
            <div className="px-6 py-2 rounded-full hover:bg-white/50 transition-colors">
                <NavLink label="Sell" />
            </div>
            <div className="px-6 py-2 rounded-full hover:bg-white/50 transition-colors">
                <NavLink label="New Projects" />
            </div>
            <div className="px-6 py-2 rounded-full hover:bg-white/50 transition-colors">
                <NavLink label="Commercial" />
            </div>
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center space-x-6">
            {currentUser ? (
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-gray-700">Hi, {currentUser}</span>
                <button 
                  onClick={onLogoutClick}
                  className="text-gray-500 hover:text-red-500 text-sm"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button 
                onClick={onLoginClick}
                className="flex items-center gap-2 text-gray-800 hover:text-amber-600 font-medium text-sm"
              >
                <User size={18} />
                Log in
              </button>
            )}
            
            <button 
              onClick={onAddListingClick}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-full text-sm font-medium transition-colors shadow-sm"
            >
              Add Listing
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-amber-600 p-2"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-amber-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <button onClick={() => onCategoryClick('Buy')} className="block w-full text-left px-3 py-2 text-gray-700 hover:bg-amber-50 rounded-md">Buy</button>
            <button onClick={() => onCategoryClick('Rent')} className="block w-full text-left px-3 py-2 text-gray-700 hover:bg-amber-50 rounded-md">Rent</button>
            <button onClick={() => onCategoryClick('Sell')} className="block w-full text-left px-3 py-2 text-gray-700 hover:bg-amber-50 rounded-md">Sell</button>
            <button onClick={() => onCategoryClick('New Projects')} className="block w-full text-left px-3 py-2 text-gray-700 hover:bg-amber-50 rounded-md">New Projects</button>
            <div className="border-t border-amber-100 my-2"></div>
            {currentUser ? (
              <button onClick={onLogoutClick} className="block w-full text-left px-3 py-2 text-red-600 hover:bg-amber-50 rounded-md">Logout ({currentUser})</button>
            ) : (
              <button onClick={onLoginClick} className="block w-full text-left px-3 py-2 text-gray-700 hover:bg-amber-50 rounded-md">Log in</button>
            )}
            <button onClick={onAddListingClick} className="block w-full text-left px-3 py-2 text-emerald-600 font-medium hover:bg-amber-50 rounded-md">Add Listing</button>
          </div>
        </div>
      )}
    </nav>
  );
}
