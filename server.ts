import express from 'express';
import { createServer as createViteServer } from 'vite';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { PROPERTIES } from './services/mockData';
import { PropertyModel } from './models/Property';

dotenv.config();

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI;

if (MONGODB_URI) {
  mongoose.connect(MONGODB_URI)
    .then(() => {
      console.log('Connected to MongoDB');
      seedDatabase();
    })
    .catch(err => console.error('MongoDB connection error:', err));
} else {
  console.log('MONGODB_URI not found. Using in-memory mock data.');
}

async function seedDatabase() {
  try {
    const count = await PropertyModel.countDocuments();
    if (count === 0) {
      console.log('Seeding database with mock data...');
      await PropertyModel.insertMany(PROPERTIES);
      console.log('Database seeded successfully.');
    }
  } catch (error) {
    console.error('Error seeding database:', error);
  }
}

// API Routes
app.get('/api/properties', async (req, res) => {
  if (mongoose.connection.readyState === 1) {
    try {
      const properties = await PropertyModel.find();
      res.json(properties);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch properties' });
    }
  } else {
    // Fallback to mock data if not connected
    res.json(PROPERTIES);
  }
});

app.post('/api/properties', async (req, res) => {
  if (mongoose.connection.readyState === 1) {
    try {
      const newProperty = new PropertyModel(req.body);
      await newProperty.save();
      res.status(201).json(newProperty);
    } catch (error) {
      res.status(500).json({ error: 'Failed to create property' });
    }
  } else {
    // Mock behavior
    const newProperty = { ...req.body, id: Date.now().toString() };
    PROPERTIES.unshift(newProperty); // Update in-memory mock data
    res.status(201).json(newProperty);
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', mongo: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' });
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    app.use(express.static('dist'));
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
