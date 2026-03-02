import { Property } from '../types';

const DEFAULT_AGENT = {
  name: 'Sarah Johnson',
  image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  phone: '+971 50 123 4567'
};

const AGENT_MICHAEL = {
  name: 'Michael Chen',
  image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  phone: '+971 55 987 6543'
};

const AGENT_EMMA = {
  name: 'Emma Davis',
  image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  phone: '+971 52 456 7890'
};

export const PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'Luxury Marina Penthouse',
    price: 5500000,
    currency: 'AED',
    location: 'Dubai Marina, Dubai',
    beds: 4,
    baths: 5,
    sqft: 3200,
    type: 'Penthouse',
    status: 'For Sale',
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    description: 'Breathtaking penthouse with panoramic views of the marina skyline. Features floor-to-ceiling windows, private pool, and smart home integration.',
    amenities: ['Private Pool', 'Smart Home', 'Concierge', 'Gym', 'Parking'],
    coordinates: { lat: 25.0805, lng: 55.1403 },
    verified: true,
    agent: DEFAULT_AGENT,
    reviews: [
      {
        id: 'r1',
        user: 'James Wilson',
        rating: 5,
        comment: 'Absolutely stunning views! The amenities are top-notch.',
        date: '2024-02-15'
      },
      {
        id: 'r2',
        user: 'Elena Rodriguez',
        rating: 4,
        comment: 'Great location, but the guest parking is a bit limited.',
        date: '2024-01-20'
      }
    ]
  },
  {
    id: '2',
    title: 'Modern Beachfront Villa',
    price: 12500000,
    currency: 'AED',
    location: 'Palm Jumeirah, Dubai',
    beds: 5,
    baths: 6,
    sqft: 5500,
    type: 'Villa',
    status: 'For Sale',
    imageUrl: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    description: 'Exclusive beachfront villa on the Palm. Direct beach access, landscaped gardens, and contemporary architecture.',
    amenities: ['Beach Access', 'Private Garden', 'Maids Room', 'BBQ Area'],
    coordinates: { lat: 25.1124, lng: 55.1390 },
    verified: true,
    agent: AGENT_MICHAEL
  },
  {
    id: '3',
    title: 'Downtown Luxury Apartment',
    price: 3200000,
    currency: 'AED',
    location: 'Downtown Dubai',
    beds: 2,
    baths: 3,
    sqft: 1450,
    type: 'Apartment',
    status: 'For Sale',
    imageUrl: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    description: 'High-floor apartment with Burj Khalifa views. Walking distance to Dubai Mall and Opera.',
    amenities: ['Burj View', 'Shared Pool', 'Security', 'Metro Access'],
    coordinates: { lat: 25.1972, lng: 55.2744 },
    verified: true,
    agent: AGENT_EMMA
  },
  {
    id: '4',
    title: 'Family Home in Hills',
    price: 450000,
    currency: 'AED',
    location: 'Dubai Hills Estate',
    beds: 3,
    baths: 4,
    sqft: 2800,
    type: 'Villa',
    status: 'For Rent',
    imageUrl: 'https://images.unsplash.com/photo-1600596542815-2a4d9fdd4070?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    description: 'Spacious family villa in a green community. Close to schools, parks, and the golf course.',
    amenities: ['Golf Course View', 'Park Access', 'Children Play Area'],
    coordinates: { lat: 25.1100, lng: 55.2500 },
    verified: true,
    agent: DEFAULT_AGENT
  },
  {
    id: '5',
    title: 'Waterfront Apartment',
    price: 180000,
    currency: 'AED',
    location: 'Dubai Creek Harbour',
    beds: 1,
    baths: 2,
    sqft: 950,
    type: 'Apartment',
    status: 'For Rent',
    imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    description: 'Modern apartment with creek views. Brand new finishing and excellent community facilities.',
    amenities: ['Water View', 'Gym', 'Pool', 'Retail'],
    coordinates: { lat: 25.2000, lng: 55.3500 },
    verified: false,
    agent: AGENT_MICHAEL
  },
  {
    id: '6',
    title: 'Luxury Marina Penthouse II',
    price: 5500000,
    currency: 'AED',
    location: 'Dubai Marina, Dubai',
    beds: 4,
    baths: 5,
    sqft: 3200,
    type: 'Penthouse',
    status: 'For Sale',
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    description: 'Another unit of the breathtaking penthouse with panoramic views of the marina skyline.',
    amenities: ['Private Pool', 'Smart Home', 'Concierge', 'Gym', 'Parking'],
    coordinates: { lat: 25.0805, lng: 55.1403 },
    verified: true,
    agent: AGENT_EMMA
  },
  {
    id: '7',
    title: 'Premium Office Space',
    price: 250000,
    currency: 'AED',
    location: 'Business Bay, Dubai',
    beds: 0,
    baths: 2,
    sqft: 1800,
    type: 'Office',
    status: 'For Rent',
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    description: 'Fully fitted office space in a prime tower. Includes meeting rooms, pantry, and stunning canal views.',
    amenities: ['Canal View', 'Meeting Rooms', 'Pantry', 'High Speed Internet'],
    coordinates: { lat: 25.1837, lng: 55.2666 },
    verified: true,
    agent: AGENT_MICHAEL
  }
];
