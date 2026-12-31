import express from 'express';
import cors from 'cors';
import 'dotenv/config';

import dns from 'node:dns/promises';
dns.setServers(['1.1.1.1', '8.8.8.8']);

import connectDB from './configs/db.js';
import connectCloudinary from './configs/cloudinary.js';
import User from './models/User.js';
import Category from './models/Category.js';
import { hashPassword } from './utils/hash.js';

import authRoutes from './routes/authRoutes.js';
import complaintRoutes from './routes/complaintRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import workerRoutes from './routes/workerRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';

const app = express();
const PORT = process.env.PORT || 5000;

connectCloudinary();
await connectDB();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.send('Server is live...'));

app.use('/api/auth', authRoutes);
app.use('/api/complaints', complaintRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/worker', workerRoutes);
app.use('/api/categories', categoryRoutes);

// Global error handler (catches multer/cloudinary/etc. errors)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: err.message || 'Server error' });
});

// Seed admin + default categories (idempotent)
const seedInitialData = async () => {
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@civic.com').toLowerCase();
  const existingAdmin = await User.findOne({ role: 'Admin' });

  if (!existingAdmin) {
    await User.create({
      name: process.env.ADMIN_NAME || 'System Admin',
      email: adminEmail,
      mobile: process.env.ADMIN_MOBILE || '9999999999',
      password: hashPassword(process.env.ADMIN_PASSWORD || 'Admin@123'),
      role: 'Admin',
    });
    console.log(`✅ Seeded initial admin: ${adminEmail}`);
  }

  const defaultCategories = [
    'road damage',
    'garbage',
    'water leakage',
    'streetlight damage',
    'drainage',
    'public property damage',
    'others',
  ];
  for (const name of defaultCategories) {
    await Category.updateOne({ name }, { $setOnInsert: { name } }, { upsert: true });
  }
};

await seedInitialData();

app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});