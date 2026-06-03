import dotenv from 'dotenv';
import mongoose from 'mongoose';
import User from '../models/User.js';
import Lead from '../models/Lead.js';
dotenv.config();
await mongoose.connect(process.env.MONGO_URI);
await User.deleteMany();
await Lead.deleteMany();
const user = await User.create({ name: 'Demo User', email: 'demo@example.com', password: 'password123', role: 'admin' });
const industries = ['IT', 'Finance', 'Healthcare', 'Education', 'Retail'];
const statuses = ['New', 'Contacted', 'Qualified', 'Proposal', 'Won', 'Lost'];
const sources = ['Website', 'Referral', 'LinkedIn', 'Email', 'Event'];
const countries = ['India', 'USA', 'UK', 'Canada', 'Australia'];
const leads = Array.from({ length: 120 }, (_, i) => ({
  leadName: `Lead ${i + 1}`, companyName: `Company ${i + 1}`, email: `lead${i + 1}@example.com`, phone: `9876500${String(i).padStart(3, '0')}`,
  industry: industries[i % industries.length], country: countries[i % countries.length], leadSource: sources[i % sources.length], status: statuses[i % statuses.length], owner: ['Jay', 'Riya', 'Aman'][i % 3], expectedRevenue: 10000 + i * 500, createdBy: user._id
}));
await Lead.insertMany(leads);
console.log('Seed complete: demo@example.com / password123');
await mongoose.disconnect();
