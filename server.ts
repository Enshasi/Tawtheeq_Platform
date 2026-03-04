import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { createServer as createViteServer } from 'vite';
import { migrate } from './src/db/schema.ts';
import { seed } from './src/db/seed.ts';
import { PublicController, AdminController } from './src/controllers/apiControllers.ts';

async function startServer() {
  // Initialize DB
  migrate();
  seed();

  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(morgan('dev'));
  app.use(express.json());

  // API Routes - Public
  app.get('/api/v1/public/zones', PublicController.getZones);
  app.get('/api/v1/public/martyrs', PublicController.getMartyrs);
  app.get('/api/v1/public/events', PublicController.getEvents);
  app.get('/api/v1/public/stats', PublicController.getStats);
  app.get('/api/v1/public/donations/stats', PublicController.getDonationStats);
  app.post('/api/v1/public/donations', PublicController.createDonation);

  // API Routes - Admin (In a real app, add auth middleware here)
  app.post('/api/v1/admin/zones', AdminController.createZone);
  app.post('/api/v1/admin/martyrs', AdminController.createMartyr);
  app.post('/api/v1/admin/events', AdminController.createEvent);
  app.get('/api/v1/admin/donations', AdminController.getDonations);
  app.patch('/api/v1/admin/donations/:id/status', AdminController.updateDonationStatus);

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static('dist'));
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
