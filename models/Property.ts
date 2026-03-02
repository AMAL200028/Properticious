import mongoose from 'mongoose';

const ReviewSchema = new mongoose.Schema({
  id: String,
  user: String,
  rating: Number,
  comment: String,
  date: String,
});

const PropertySchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  price: { type: Number, required: true },
  currency: { type: String, required: true },
  location: { type: String, required: true },
  beds: { type: Number, required: true },
  baths: { type: Number, required: true },
  sqft: { type: Number, required: true },
  type: { type: String, required: true, enum: ['Apartment', 'Villa', 'Penthouse', 'Townhouse', 'Office'] },
  status: { type: String, required: true, enum: ['For Sale', 'For Rent'] },
  imageUrl: { type: String, required: true },
  description: { type: String, required: true },
  amenities: [String],
  coordinates: {
    lat: Number,
    lng: Number,
  },
  agent: {
    name: String,
    image: String,
    phone: String,
  },
  verified: Boolean,
  reviews: [ReviewSchema],
});

export const PropertyModel = mongoose.model('Property', PropertySchema);
