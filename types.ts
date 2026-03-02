export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Property {
  id: string;
  title: string;
  price: number;
  currency: string;
  location: string;
  beds: number;
  baths: number;
  sqft: number; // sqft
  type: 'Apartment' | 'Villa' | 'Penthouse' | 'Townhouse' | 'Office';
  status: 'For Sale' | 'For Rent';
  imageUrl: string;
  description: string;
  amenities: string[];
  coordinates: {
    lat: number;
    lng: number;
  };
  agent: {
    name: string;
    image: string;
    phone: string;
  };
  verified?: boolean;
  reviews?: Review[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isLoading?: boolean;
  groundingMetadata?: {
    mapLinks?: Array<{ title: string; uri: string }>;
  };
}

export type ViewState = 'HOME' | 'DETAILS' | 'SEARCH' | 'COMPARE' | 'AGENTS';
