import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema({
  leadName: { type: String, required: true, trim: true, index: true },
  companyName: { type: String, required: true, trim: true, index: true },
  email: { type: String, required: true, lowercase: true, trim: true, index: true },
  phone: { type: String, required: true, trim: true },
  industry: { type: String, required: true, trim: true, index: true },
  country: { type: String, required: true, trim: true, index: true },
  leadSource: { type: String, required: true, trim: true, index: true },
  status: { type: String, enum: ['New', 'Contacted', 'Qualified', 'Proposal', 'Won', 'Lost'], default: 'New', index: true },
  owner: { type: String, required: true, trim: true, index: true },
  expectedRevenue: { type: Number, default: 0, min: 0 },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

leadSchema.index({ leadName: 'text', companyName: 'text', email: 'text' });
leadSchema.index({ status: 1, industry: 1, leadSource: 1, owner: 1, country: 1, createdAt: -1 });

export default mongoose.model('Lead', leadSchema);
