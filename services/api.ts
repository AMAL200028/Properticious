import { Property, Review } from '../types';

const API_BASE_URL = '/api';

export const api = {
  // Get all properties
  getProperties: async (): Promise<Property[]> => {
    const response = await fetch(`${API_BASE_URL}/properties`);
    if (!response.ok) {
      throw new Error('Failed to fetch properties');
    }
    return response.json();
  },

  // Get a single property
  getProperty: async (id: string): Promise<Property> => {
    const response = await fetch(`${API_BASE_URL}/properties/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch property');
    }
    return response.json();
  },

  // Add a new property
  addProperty: async (property: Omit<Property, 'id' | 'verified' | 'agent'>): Promise<Property> => {
    const response = await fetch(`${API_BASE_URL}/properties`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(property),
    });
    if (!response.ok) {
      throw new Error('Failed to add property');
    }
    return response.json();
  },

  // Add a review
  addReview: async (propertyId: string, review: Omit<Review, 'id' | 'date'>): Promise<Review> => {
    const response = await fetch(`${API_BASE_URL}/properties/${propertyId}/reviews`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(review),
    });
    if (!response.ok) {
      throw new Error('Failed to add review');
    }
    return response.json();
  }
};
